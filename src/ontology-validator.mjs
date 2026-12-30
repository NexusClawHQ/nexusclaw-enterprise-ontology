import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
export const DEFAULT_SCHEMA_DIR = join(__dirname, "..", "schemas");

const CJK_REGEX = /[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/;

export const EXPECTED_DOMAINS = [
  "customer_lead",
  "design_solution",
  "commercial_order",
  "fulfillment_supply",
  "field_aftersales",
  "finance_dealdesk",
  "regional_bi_action",
  "org_rules_governance",
  "partner_channel_ops"
];

export const EXPECTED_VERTICALS = [
  "custom_home_furnishings",
  "medical_device_healthcare",
  "discrete_manufacturing",
  "chain_retail_franchise",
  "cross_border_ecommerce",
  "b2b_enterprise_saas",
  "coldchain_logistics",
  "biopharma_ivd_channel",
  "consumer_brand_distribution",
  "wealth_advisory_services"
];

export function loadOntologySchemas(schemaDir = DEFAULT_SCHEMA_DIR) {
  const objectsPath = join(schemaDir, "objects-72.json");
  const rolesPath = join(schemaDir, "roles-26.json");
  const templatesPath = join(schemaDir, "industry-templates-161.json");

  const rawObjects = readFileSync(objectsPath, "utf8");
  const rawRoles = readFileSync(rolesPath, "utf8");
  const rawTemplates = readFileSync(templatesPath, "utf8");

  return {
    paths: { objectsPath, rolesPath, templatesPath },
    raw: { objects: rawObjects, roles: rawRoles, templates: rawTemplates },
    objectsDoc: JSON.parse(rawObjects),
    rolesDoc: JSON.parse(rawRoles),
    templatesDoc: JSON.parse(rawTemplates)
  };
}

function bfsReachable(adjMap, startNode) {
  const visited = new Set();
  if (!adjMap.has(startNode)) return visited;
  const queue = [startNode];
  visited.add(startNode);
  while (queue.length > 0) {
    const current = queue.shift();
    for (const neighbor of adjMap.get(current) || []) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor);
      }
    }
  }
  return visited;
}

export function validateOntology(schemaDir = DEFAULT_SCHEMA_DIR) {
  const errors = [];
  const warnings = [];
  const loaded = loadOntologySchemas(schemaDir);
  const { raw, objectsDoc, rolesDoc, templatesDoc } = loaded;

  // 1. Strict 0-CJK check on Pure-EN JSON schemas
  for (const [label, text] of Object.entries(raw)) {
    if (CJK_REGEX.test(text)) {
      errors.push(`Schema '${label}' contains disallowed CJK characters.`);
    }
  }

  const objects = Array.isArray(objectsDoc.objects) ? objectsDoc.objects : [];
  const roles = Array.isArray(rolesDoc.roles) ? rolesDoc.roles : [];
  const templates = Array.isArray(templatesDoc.templates) ? templatesDoc.templates : [];

  // 2. Exact cardinality checks
  if (objects.length !== 72) {
    errors.push(`Expected exactly 72 business objects, found ${objects.length}.`);
  }
  if (roles.length !== 26) {
    errors.push(`Expected exactly 26 digital workforce roles, found ${roles.length}.`);
  }
  if (templates.length !== 161) {
    errors.push(`Expected exactly 161 industry templates, found ${templates.length}.`);
  }

  const objectById = new Map();
  const roleById = new Map();
  const templateById = new Map();
  const domainCounts = new Map();

  // 3. Validate roles structure
  roles.forEach((role, idx) => {
    const expectedId = `DW-${String(idx + 1).padStart(2, "0")}`;
    if (role.id !== expectedId) {
      errors.push(`Role at index ${idx} has id '${role.id}', expected '${expectedId}'.`);
    }
    if (roleById.has(role.id)) {
      errors.push(`Duplicate role id '${role.id}'.`);
    }
    roleById.set(role.id, role);

    for (const field of ["code", "name", "primaryDomain", "mission", "humanEscalationRole", "irreducibleHumanBoundary"]) {
      if (typeof role[field] !== "string" || role[field].trim().length < 3) {
        errors.push(`Role '${role.id}' missing or invalid string field '${field}'.`);
      }
    }
    if (!EXPECTED_DOMAINS.includes(role.primaryDomain)) {
      errors.push(`Role '${role.id}' has unknown primaryDomain '${role.primaryDomain}'.`);
    }
    if (!Array.isArray(role.ownedObjects) || role.ownedObjects.length < 1) {
      errors.push(`Role '${role.id}' must own at least 1 business object.`);
    }
    if (!Array.isArray(role.readableObjects)) {
      errors.push(`Role '${role.id}' must declare readableObjects array.`);
    }
    if (!Array.isArray(role.verbs) || role.verbs.length < 2) {
      errors.push(`Role '${role.id}' must define at least 2 operational verbs.`);
    }
    if (
      typeof role.greenLaneAutonomyPctTarget !== "number" ||
      role.greenLaneAutonomyPctTarget < 50 ||
      role.greenLaneAutonomyPctTarget > 98
    ) {
      errors.push(`Role '${role.id}' greenLaneAutonomyPctTarget must be between 50 and 98.`);
    }
    if (!["scoped_region", "enterprise_global"].includes(role.regionScopeMode)) {
      errors.push(`Role '${role.id}' has invalid regionScopeMode '${role.regionScopeMode}'.`);
    }
  });

  // 4. Validate objects structure
  objects.forEach((obj, idx) => {
    const expectedId = `OBJ-${String(idx + 1).padStart(2, "0")}`;
    if (obj.id !== expectedId) {
      errors.push(`Object at index ${idx} has id '${obj.id}', expected '${expectedId}'.`);
    }
    if (objectById.has(obj.id)) {
      errors.push(`Duplicate object id '${obj.id}'.`);
    }
    objectById.set(obj.id, obj);

    if (!EXPECTED_DOMAINS.includes(obj.domain)) {
      errors.push(`Object '${obj.id}' has unknown domain '${obj.domain}'.`);
    } else {
      domainCounts.set(obj.domain, (domainCounts.get(obj.domain) || 0) + 1);
    }

    for (const field of ["name", "description", "eliminatedHumanGlue"]) {
      if (typeof obj[field] !== "string" || obj[field].trim().length < 4) {
        errors.push(`Object '${obj.id}' missing or invalid string field '${field}'.`);
      }
    }

    if (!Array.isArray(obj.lifecycleStates) || obj.lifecycleStates.length < 4) {
      errors.push(`Object '${obj.id}' must have at least 4 lifecycleStates.`);
    }
    if (!Array.isArray(obj.ownerRoles) || obj.ownerRoles.length < 1) {
      errors.push(`Object '${obj.id}' must have at least 1 ownerRole.`);
    }
    if (!Array.isArray(obj.linkedObjects) || obj.linkedObjects.length < 1) {
      errors.push(`Object '${obj.id}' must link to at least 1 other object.`);
    }
    if (!Array.isArray(obj.externalSoRConnectors) || obj.externalSoRConnectors.length < 1) {
      errors.push(`Object '${obj.id}' must list at least 1 externalSoRConnector.`);
    }
    if (
      !obj.hotlGreenLaneRule ||
      typeof obj.hotlGreenLaneRule.ruleId !== "string" ||
      typeof obj.hotlGreenLaneRule.summary !== "string" ||
      obj.hotlGreenLaneRule.summary.trim().length < 10
    ) {
      errors.push(`Object '${obj.id}' missing valid hotlGreenLaneRule.`);
    }
    if (!Array.isArray(obj.exceptionTriggers) || obj.exceptionTriggers.length < 2) {
      errors.push(`Object '${obj.id}' must declare at least 2 exceptionTriggers.`);
    } else {
      for (const trig of obj.exceptionTriggers) {
        if (!trig.code || !trig.condition || !trig.escalationRole) {
          errors.push(`Object '${obj.id}' has incomplete exceptionTrigger entry.`);
        }
      }
    }
  });

  // 5. Domain balance check (9 domains x 8 objects = 72)
  for (const domain of EXPECTED_DOMAINS) {
    const count = domainCounts.get(domain) || 0;
    if (count !== 8) {
      errors.push(`Domain '${domain}' has ${count} objects, expected exactly 8.`);
    }
  }

  // 6. Referential integrity & bidirectional ownership checks
  let directedEdges = 0;
  const undirectedAdj = new Map();
  const domainAdj = new Map();
  for (const obj of objects) {
    undirectedAdj.set(obj.id, new Set());
  }
  for (const dom of EXPECTED_DOMAINS) {
    domainAdj.set(dom, new Set());
  }

  for (const obj of objects) {
    for (const roleId of obj.ownerRoles || []) {
      if (!roleById.has(roleId)) {
        errors.push(`Object '${obj.id}' references unknown ownerRole '${roleId}'.`);
      } else {
        const role = roleById.get(roleId);
        if (!role.ownedObjects.includes(obj.id)) {
          errors.push(`Ownership mismatch: '${obj.id}' lists owner '${roleId}', but '${roleId}.ownedObjects' omits '${obj.id}'.`);
        }
      }
    }

    for (const targetId of obj.linkedObjects || []) {
      if (targetId === obj.id) {
        errors.push(`Object '${obj.id}' has a self-link in linkedObjects.`);
      } else if (!objectById.has(targetId)) {
        errors.push(`Object '${obj.id}' references unknown linkedObject '${targetId}'.`);
      } else {
        directedEdges += 1;
        undirectedAdj.get(obj.id).add(targetId);
        undirectedAdj.get(targetId).add(obj.id);
        const targetObj = objectById.get(targetId);
        if (targetObj.domain !== obj.domain) {
          domainAdj.get(obj.domain).add(targetObj.domain);
          domainAdj.get(targetObj.domain).add(obj.domain);
        }
      }
    }
  }

  for (const role of roles) {
    for (const objId of role.ownedObjects || []) {
      if (!objectById.has(objId)) {
        errors.push(`Role '${role.id}' ownedObjects references unknown object '${objId}'.`);
      } else if (!objectById.get(objId).ownerRoles.includes(role.id)) {
        errors.push(`Ownership mismatch: '${role.id}' owns '${objId}', but '${objId}.ownerRoles' omits '${role.id}'.`);
      }
    }
    for (const objId of role.readableObjects || []) {
      if (!objectById.has(objId)) {
        errors.push(`Role '${role.id}' readableObjects references unknown object '${objId}'.`);
      }
    }
  }

  // 7. Graph connectivity check
  const reachableObjects = bfsReachable(undirectedAdj, "OBJ-01");
  const isolatedObjects = objects.filter((o) => !reachableObjects.has(o.id)).map((o) => o.id);
  if (isolatedObjects.length > 0) {
    errors.push(`Object graph is disconnected; unreachable from OBJ-01: ${isolatedObjects.join(", ")}.`);
  }

  const reachableDomains = bfsReachable(domainAdj, EXPECTED_DOMAINS[0]);
  if (reachableDomains.size !== EXPECTED_DOMAINS.length) {
    errors.push(`Cross-domain graph only connects ${reachableDomains.size}/${EXPECTED_DOMAINS.length} domains.`);
  }

  // 8. Validate 161 industry templates & coverage
  const verticalCounts = new Map();
  const coveredObjects = new Set();
  const coveredRoles = new Set();
  const templateNames = new Set();

  templates.forEach((tpl, idx) => {
    const expectedId = `TPL-${String(idx + 1).padStart(3, "0")}`;
    if (tpl.id !== expectedId) {
      errors.push(`Template at index ${idx} has id '${tpl.id}', expected '${expectedId}'.`);
    }
    if (templateById.has(tpl.id)) {
      errors.push(`Duplicate template id '${tpl.id}'.`);
    }
    templateById.set(tpl.id, tpl);

    if (templateNames.has(tpl.name)) {
      errors.push(`Duplicate template name '${tpl.name}'.`);
    }
    templateNames.add(tpl.name);

    if (!EXPECTED_VERTICALS.includes(tpl.vertical)) {
      errors.push(`Template '${tpl.id}' has unknown vertical '${tpl.vertical}'.`);
    } else {
      verticalCounts.set(tpl.vertical, (verticalCounts.get(tpl.vertical) || 0) + 1);
    }

    if (!Array.isArray(tpl.objectIds) || tpl.objectIds.length < 2) {
      errors.push(`Template '${tpl.id}' must reference at least 2 objectIds.`);
    } else {
      for (const objId of tpl.objectIds) {
        if (!objectById.has(objId)) {
          errors.push(`Template '${tpl.id}' references unknown objectId '${objId}'.`);
        } else {
          coveredObjects.add(objId);
        }
      }
    }

    if (!Array.isArray(tpl.roleIds) || tpl.roleIds.length < 1) {
      errors.push(`Template '${tpl.id}' must reference at least 1 roleId.`);
    } else {
      for (const roleId of tpl.roleIds) {
        if (!roleById.has(roleId)) {
          errors.push(`Template '${tpl.id}' references unknown roleId '${roleId}'.`);
        } else {
          coveredRoles.add(roleId);
        }
      }
    }

    if (typeof tpl.baselineHumanRelayHours !== "number" || tpl.baselineHumanRelayHours <= 0) {
      errors.push(`Template '${tpl.id}' has invalid baselineHumanRelayHours.`);
    }
    if (typeof tpl.targetHotlHours !== "number" || tpl.targetHotlHours <= 0) {
      errors.push(`Template '${tpl.id}' has invalid targetHotlHours.`);
    }
    if (tpl.targetHotlHours >= tpl.baselineHumanRelayHours) {
      errors.push(`Template '${tpl.id}' targetHotlHours must be strictly less than baselineHumanRelayHours.`);
    }
    if (typeof tpl.primaryHumanBottleneckEliminated !== "string" || tpl.primaryHumanBottleneckEliminated.trim().length < 10) {
      errors.push(`Template '${tpl.id}' missing primaryHumanBottleneckEliminated.`);
    }
    if (typeof tpl.irreducibleHumanGate !== "string" || tpl.irreducibleHumanGate.trim().length < 10) {
      errors.push(`Template '${tpl.id}' missing irreducibleHumanGate.`);
    }
  });

  if (verticalCounts.size !== EXPECTED_VERTICALS.length) {
    errors.push(`Expected 10 industry verticals, found ${verticalCounts.size}.`);
  }

  const uncoveredObjects = objects.filter((o) => !coveredObjects.has(o.id)).map((o) => o.id);
  const uncoveredRoles = roles.filter((r) => !coveredRoles.has(r.id)).map((r) => r.id);
  if (uncoveredObjects.length > 0) {
    errors.push(`Objects not referenced by any template: ${uncoveredObjects.join(", ")}.`);
  }
  if (uncoveredRoles.length > 0) {
    errors.push(`Roles not referenced by any template: ${uncoveredRoles.join(", ")}.`);
  }

  // Compute summary metrics
  const avgAutonomyPct =
    roles.length > 0
      ? Number((roles.reduce((acc, r) => acc + r.greenLaneAutonomyPctTarget, 0) / roles.length).toFixed(2))
      : 0;
  const meanBaselineHours =
    templates.length > 0
      ? Number((templates.reduce((acc, t) => acc + t.baselineHumanRelayHours, 0) / templates.length).toFixed(2))
      : 0;
  const meanTargetHours =
    templates.length > 0
      ? Number((templates.reduce((acc, t) => acc + t.targetHotlHours, 0) / templates.length).toFixed(2))
      : 0;

  return {
    valid: errors.length === 0,
    errors,
    warnings,
    summary: {
      objectsCount: objects.length,
      rolesCount: roles.length,
      templatesCount: templates.length,
      domainsCount: domainCounts.size,
      verticalsCount: verticalCounts.size,
      directedObjectLinks: directedEdges,
      connectedObjectCount: reachableObjects.size,
      connectedDomainCount: reachableDomains.size,
      templateObjectCoverage: `${coveredObjects.size}/${objects.length}`,
      templateRoleCoverage: `${coveredRoles.size}/${roles.length}`,
      avgRoleGreenLaneAutonomyPct: avgAutonomyPct,
      syntheticMeanBaselineRelayHours: meanBaselineHours,
      syntheticMeanTargetHotlHours: meanTargetHours,
      syntheticMeanCompressionRatio: meanTargetHours > 0 ? Number((meanBaselineHours / meanTargetHours).toFixed(2)) : 0,
      domainBreakdown: Object.fromEntries(domainCounts),
      verticalBreakdown: Object.fromEntries(verticalCounts)
    }
  };
}
