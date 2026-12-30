#!/usr/bin/env node
import { EXPECTED_DOMAINS, validateOntology } from "../src/ontology-validator.mjs";
import { BUILTIN_SCENARIOS, exportDomainDot, exportDomainMermaid, loadOntology, runScenario } from "../src/hotl-runner.mjs";

function parseArgs(argv) {
  const args = argv.slice(2);
  const command = args[0] && !args[0].startsWith("-") ? args[0] : "help";
  const flags = {};
  for (let i = command === "help" ? 0 : 1; i < args.length; i += 1) {
    const token = args[i];
    if (token === "--json") {
      flags.json = true;
    } else if (token === "--help" || token === "-h") {
      flags.help = true;
    } else if (token.startsWith("--")) {
      const key = token.slice(2);
      const next = args[i + 1];
      if (next && !next.startsWith("--")) {
        flags[key] = next;
        i += 1;
      } else {
        flags[key] = true;
      }
    }
  }
  return { command, flags };
}

function printUsage() {
  console.log(`NexusClaw Accessible Enterprise Ontology CLI (Zero-Dependency Node.js)

Usage:
  nexusclaw-ontology validate [--json]
  nexusclaw-ontology stats [--json]
  nexusclaw-ontology inspect --object OBJ-01 [--json]
  nexusclaw-ontology inspect --role DW-01 [--json]
  nexusclaw-ontology inspect --template TPL-001 [--json]
  nexusclaw-ontology simulate-hotl --scenario <custom-home|medical-bi|ecn-change> [--json]
  nexusclaw-ontology export-mermaid --domain <domain_key>
  nexusclaw-ontology export-dot --domain <domain_key|all>

Available Domains:
  ${EXPECTED_DOMAINS.join(", ")}

Available HOTL Scenarios:
  ${Object.keys(BUILTIN_SCENARIOS).join(", ")}`);
}

function main() {
  const { command, flags } = parseArgs(process.argv);

  if (flags.help || command === "help") {
    printUsage();
    process.exit(0);
  }

  if (command === "validate") {
    const report = validateOntology();
    if (flags.json) {
      console.log(JSON.stringify(report, null, 2));
    } else {
      console.log(`[NexusClaw Ontology Validator] Status: ${report.valid ? "PASS" : "FAIL"}`);
      console.log(`  Objects:   ${report.summary.objectsCount} across ${report.summary.domainsCount} domains (${report.summary.connectedObjectCount}/${report.summary.objectsCount} connected, ${report.summary.directedObjectLinks} links)`);
      console.log(`  Roles:     ${report.summary.rolesCount} contracts (avg target HOTL green-lane autonomy: ${report.summary.avgRoleGreenLaneAutonomyPct}%)`);
      console.log(`  Templates: ${report.summary.templatesCount} across ${report.summary.verticalsCount} verticals (object coverage ${report.summary.templateObjectCoverage}, role coverage ${report.summary.templateRoleCoverage})`);
      console.log(`  Errors:    ${report.errors.length}`);
      if (report.errors.length > 0) {
        for (const err of report.errors) {
          console.error(`  - ERROR: ${err}`);
        }
      }
    }
    process.exit(report.valid ? 0 : 1);
  }

  if (command === "stats") {
    const report = validateOntology();
    if (flags.json) {
      console.log(JSON.stringify(report.summary, null, 2));
      process.exit(0);
    }
    const s = report.summary;
    console.log("NexusClaw Accessible Enterprise Ontology - Structural Statistics");
    console.log("================================================================");
    console.log(`Business Objects (Nouns):       ${s.objectsCount} (${s.domainsCount} domains x 8 objects)`);
    console.log(`Digital Workforce Roles (Verbs):${s.rolesCount} (avg green-lane target: ${s.avgRoleGreenLaneAutonomyPct}%)`);
    console.log(`Industry Templates (Playbooks): ${s.templatesCount} across ${s.verticalsCount} verticals`);
    console.log(`Object Graph Connectivity:      ${s.connectedObjectCount}/${s.objectsCount} objects, ${s.connectedDomainCount}/${s.domainsCount} domains, ${s.directedObjectLinks} directed edges`);
    console.log(`Template Referential Coverage:  Objects ${s.templateObjectCoverage} | Roles ${s.templateRoleCoverage}`);
    console.log(`Synthetic Mean Relay vs HOTL:   ${s.syntheticMeanBaselineRelayHours}h -> ${s.syntheticMeanTargetHotlHours}h (${s.syntheticMeanCompressionRatio}x synthetic compression)`);
    console.log("\nDomain Breakdown:");
    for (const [dom, cnt] of Object.entries(s.domainBreakdown)) {
      console.log(`  - ${dom.padEnd(24)} ${cnt} objects`);
    }
    console.log("\nIndustry Vertical Breakdown:");
    for (const [vert, cnt] of Object.entries(s.verticalBreakdown)) {
      console.log(`  - ${vert.padEnd(28)} ${cnt} templates`);
    }
    process.exit(0);
  }

  if (command === "inspect") {
    const ontology = loadOntology();
    if (flags.object) {
      const obj = ontology.objectById.get(flags.object);
      if (!obj) {
        console.error(`Error: Unknown business object '${flags.object}'. Use OBJ-01 through OBJ-72.`);
        process.exit(1);
      }
      const ownerDetails = obj.ownerRoles.map((rId) => {
        const role = ontology.roleById.get(rId);
        return `${rId} (${role.name})`;
      });
      const templateRefs = ontology.templates.filter((t) => t.objectIds.includes(obj.id)).map((t) => t.id);
      if (flags.json) {
        console.log(JSON.stringify({ ...obj, referencedByTemplates: templateRefs }, null, 2));
        process.exit(0);
      }
      console.log(`Business Object: ${obj.id} - ${obj.name}`);
      console.log(`Domain:          ${obj.domain}`);
      console.log(`Description:     ${obj.description}`);
      console.log(`Lifecycle:       ${obj.lifecycleStates.join(" -> ")}`);
      console.log(`Owner Roles:     ${ownerDetails.join(", ")}`);
      console.log(`Linked Objects:  ${obj.linkedObjects.join(", ")}`);
      console.log(`SoR Connectors:  ${obj.externalSoRConnectors.join(", ")}`);
      console.log(`Human Glue Cut:  ${obj.eliminatedHumanGlue}`);
      console.log(`Green-Lane Rule: [${obj.hotlGreenLaneRule.ruleId}] ${obj.hotlGreenLaneRule.summary}`);
      console.log(`Thresholds:      ${JSON.stringify(obj.hotlGreenLaneRule.thresholds || {})}`);
      console.log(`Exception Gates:`);
      for (const trig of obj.exceptionTriggers) {
        console.log(`  - ${trig.code} -> ${trig.escalationRole} (irreducibleHuman=${trig.irreducibleHumanJudgment}): ${trig.condition}`);
      }
      console.log(`Used In (${templateRefs.length}):    ${templateRefs.join(", ")}`);
      process.exit(0);
    }

    if (flags.role) {
      const role = ontology.roleById.get(flags.role);
      if (!role) {
        console.error(`Error: Unknown digital role '${flags.role}'. Use DW-01 through DW-26.`);
        process.exit(1);
      }
      if (flags.json) {
        console.log(JSON.stringify(role, null, 2));
        process.exit(0);
      }
      console.log(`Digital Role:    ${role.id} - ${role.name} (${role.code})`);
      console.log(`Primary Domain:  ${role.primaryDomain}`);
      console.log(`Region Scope:    ${role.regionScopeMode}`);
      console.log(`Autonomy Target: ${role.greenLaneAutonomyPctTarget}% HOTL Green-Lane`);
      console.log(`Mission:         ${role.mission}`);
      console.log(`Owned Objects:   ${role.ownedObjects.join(", ")}`);
      console.log(`Readable Objects:${role.readableObjects.join(", ")}`);
      console.log(`Allowed Verbs:   ${role.verbs.join(", ")}`);
      console.log(`Escalation Role: ${role.humanEscalationRole}`);
      console.log(`Human Boundary:  ${role.irreducibleHumanBoundary}`);
      process.exit(0);
    }

    if (flags.template) {
      const tpl = ontology.templateById.get(flags.template);
      if (!tpl) {
        console.error(`Error: Unknown template '${flags.template}'. Use TPL-001 through TPL-161.`);
        process.exit(1);
      }
      if (flags.json) {
        console.log(JSON.stringify(tpl, null, 2));
        process.exit(0);
      }
      console.log(`Template:        ${tpl.id} - ${tpl.name}`);
      console.log(`Vertical:        ${tpl.verticalLabel} (${tpl.vertical})`);
      console.log(`Objects:         ${tpl.objectIds.join(", ")}`);
      console.log(`Roles:           ${tpl.roleIds.join(", ")}`);
      console.log(`Synthetic Speed: ${tpl.baselineHumanRelayHours}h human relay -> ${tpl.targetHotlHours}h HOTL target`);
      console.log(`Bottleneck Cut:  ${tpl.primaryHumanBottleneckEliminated}`);
      console.log(`Human Gate:      ${tpl.irreducibleHumanGate}`);
      process.exit(0);
    }

    console.error("Error: inspect requires --object <OBJ-xx>, --role <DW-xx>, or --template <TPL-xxx>.");
    process.exit(1);
  }

  if (command === "simulate-hotl") {
    const scenarioName = flags.scenario || "custom-home";
    try {
      const result = runScenario(scenarioName);
      if (flags.json) {
        console.log(JSON.stringify(result, null, 2));
        process.exit(0);
      }
      console.log(`\n[HOTL Simulation] ${result.title}`);
      console.log(`Note: ${result.sourceNote}`);
      console.log(`Verdicts: GREEN_LANE=${result.verdictCounts.HOTL_GREEN_LANE_EXECUTE} | HITL_ESCALATE=${result.verdictCounts.EXCEPTION_HITL_ESCALATE} | DENY_BOUNDARY=${result.verdictCounts.DENY_ROLE_BOUNDARY}`);
      console.log(`Lineage Chain: verified=${result.lineageAudit.verified} (entries=${result.lineageAudit.totalEntries}, brokenLinks=${result.lineageAudit.brokenLinks}, head=${result.lineageAudit.headDigest.slice(0, 16)}...)`);
      console.log(`SQLite Ledger: ${result.sqliteAudit.engine} (rows=${result.sqliteAudit.ledgerRowsPersisted}, rollbacks=${result.sqliteAudit.rollbackSnapshotsPersisted})`);
      console.log("------------------------------------------------------------------------");
      for (const step of result.transitions) {
        const extra =
          step.verdict === "HOTL_GREEN_LANE_EXECUTE"
            ? `rollback=${step.rollbackToken}`
            : step.verdict === "EXCEPTION_HITL_ESCALATE"
              ? `escalatedTo=${step.escalatedTo} rule=${step.triggeredRule.code}`
              : `reason=${step.reasonCode}`;
        console.log(`  #${step.sequence} [${step.verdict}] ${step.roleId}->${step.objectId}.${step.action} | ${extra}`);
        console.log(`     ${step.stepLabel}`);
      }
      process.exit(0);
    } catch (err) {
      console.error(`Error: ${err.message}`);
      process.exit(1);
    }
  }

  if (command === "export-mermaid" || command === "export-dot") {
    const domain = flags.domain || "customer_lead";
    try {
      const render = command === "export-dot" ? exportDomainDot : exportDomainMermaid;
      console.log(render(domain));
      return;
    } catch (err) {
      console.error(`Error: ${err.message}`);
      process.exit(1);
    }
  }

  console.error(`Error: Unknown command '${command}'.`);
  printUsage();
  process.exit(1);
}

main();
