import { createHash } from "node:crypto";
import { DatabaseSync } from "node:sqlite";
import { DEFAULT_SCHEMA_DIR, EXPECTED_DOMAINS, loadOntologySchemas } from "./ontology-validator.mjs";

const ontologyCache = new Map();

export function loadOntology(schemaDir = DEFAULT_SCHEMA_DIR) {
  if (ontologyCache.has(schemaDir)) {
    return ontologyCache.get(schemaDir);
  }
  const { objectsDoc, rolesDoc, templatesDoc } = loadOntologySchemas(schemaDir);
  const objectById = new Map(objectsDoc.objects.map((o) => [o.id, o]));
  const roleById = new Map(rolesDoc.roles.map((r) => [r.id, r]));
  const templateById = new Map(templatesDoc.templates.map((t) => [t.id, t]));
  const index = {
    schemaDir,
    domains: objectsDoc.domains,
    verticals: templatesDoc.verticals,
    objects: objectsDoc.objects,
    roles: rolesDoc.roles,
    templates: templatesDoc.templates,
    objectById,
    roleById,
    templateById
  };
  ontologyCache.set(schemaDir, index);
  return index;
}

function sha256Hex(value) {
  return createHash("sha256").update(value).digest("hex");
}

function canonicalStringify(obj) {
  if (obj === null || typeof obj !== "object") {
    return JSON.stringify(obj);
  }
  if (Array.isArray(obj)) {
    return `[${obj.map((item) => canonicalStringify(item)).join(",")}]`;
  }
  const keys = Object.keys(obj).sort();
  return `{${keys.map((k) => `${JSON.stringify(k)}:${canonicalStringify(obj[k])}`).join(",")}}`;
}

function computeLineageHash(prevLineageHash, envelope) {
  return sha256Hex(`${prevLineageHash}|${canonicalStringify(envelope)}`);
}

function findTriggerByKeywords(triggers, keywords) {
  for (const kw of keywords) {
    for (const trig of triggers) {
      if (trig.code.toLowerCase().includes(kw)) {
        return trig;
      }
    }
  }
  for (const kw of keywords) {
    for (const trig of triggers) {
      if (trig.condition.toLowerCase().includes(kw)) {
        return trig;
      }
    }
  }
  return triggers[0] || null;
}

function evaluateThresholdAndTriggers(obj, role, payload) {
  const triggers = obj.exceptionTriggers || [];
  const thresholds = (obj.hotlGreenLaneRule && obj.hotlGreenLaneRule.thresholds) || {};

  // 1. Explicit exceptionFlags matching object trigger codes
  if (Array.isArray(payload.exceptionFlags) && payload.exceptionFlags.length > 0) {
    for (const flag of payload.exceptionFlags) {
      const matched = triggers.find((t) => t.code === flag);
      if (matched) {
        return {
          code: matched.code,
          condition: matched.condition,
          thresholdDetail: `Explicit exception trigger '${flag}' matched on ${obj.id} (${obj.name}).`,
          escalationRole: matched.escalationRole,
          irreducibleHumanJudgment: Boolean(matched.irreducibleHumanJudgment)
        };
      }
      return {
        code: flag,
        condition: `Explicit operational exception flag '${flag}' asserted by workflow caller.`,
        thresholdDetail: `Caller raised exception flag '${flag}' outside autonomous green lane.`,
        escalationRole: role.humanEscalationRole,
        irreducibleHumanJudgment: Boolean(payload.irreducibleHumanJudgment)
      };
    }
  }

  // 2. Explicit irreducible human judgment flag or OBJ-64 hard gate
  if (payload.irreducibleHumanJudgment === true || obj.id === "OBJ-64") {
    const matched = triggers.find((t) => t.irreducibleHumanJudgment) || triggers[0];
    return {
      code: matched ? matched.code : "irreducible_human_judgment_mandatory",
      condition: matched ? matched.condition : "Protected irreducible human-judgment gate cannot auto-close.",
      thresholdDetail: "Object or payload is bound to a mandatory human-judgment boundary.",
      escalationRole: matched ? matched.escalationRole : role.humanEscalationRole,
      irreducibleHumanJudgment: true
    };
  }

  // 3. Semantic qualitative escalators (novel legal clause / high-emotion customer)
  if (payload.legalClauseSeverity === "novel") {
    const matched = findTriggerByKeywords(triggers, ["legal", "clause", "liability", "indemn", "penalty"]);
    return {
      code: matched ? matched.code : "novel_legal_clause_negotiation",
      condition: matched ? matched.condition : "Novel legal liability or clause negotiation requires human counsel.",
      thresholdDetail: "legalClauseSeverity='novel' breaches playbook auto-clearance.",
      escalationRole: matched ? matched.escalationRole : "general_legal_counsel",
      irreducibleHumanJudgment: true
    };
  }

  if (payload.customerSentiment === "high_emotion") {
    const matched = findTriggerByKeywords(triggers, ["emotion", "escalation", "vip", "complaint", "safety"]);
    return {
      code: matched ? matched.code : "high_emotion_customer_deescalation",
      condition: matched ? matched.condition : "High-emotion customer escalation requires human executive empathy.",
      thresholdDetail: "customerSentiment='high_emotion' triggers mandatory human takeover.",
      escalationRole: matched ? matched.escalationRole : "customer_director",
      irreducibleHumanJudgment: true
    };
  }

  // 4. Quantitative green-lane threshold checks
  if (typeof thresholds.maxDiscountPct === "number" && typeof payload.discountPct === "number") {
    if (payload.discountPct > thresholds.maxDiscountPct) {
      const matched = findTriggerByKeywords(triggers, ["discount", "pricing", "floor"]);
      return {
        code: matched ? matched.code : "discount_above_floor",
        condition: matched ? matched.condition : "Requested discount exceeds autonomous pricing corridor.",
        thresholdDetail: `discountPct=${payload.discountPct}% exceeds maxDiscountPct=${thresholds.maxDiscountPct}% (${obj.hotlGreenLaneRule.ruleId}).`,
        escalationRole: matched ? matched.escalationRole : role.humanEscalationRole,
        irreducibleHumanJudgment: matched ? Boolean(matched.irreducibleHumanJudgment) : true
      };
    }
  }

  if (typeof thresholds.maxAmountUsd === "number" && typeof payload.amountUsd === "number") {
    if (payload.amountUsd > thresholds.maxAmountUsd) {
      const matched = findTriggerByKeywords(triggers, ["cap", "value", "amount", "credit", "payment", "bid", "budget"]);
      return {
        code: matched ? matched.code : "amount_above_green_lane_cap",
        condition: matched ? matched.condition : "Transaction value exceeds delegated autonomous cap.",
        thresholdDetail: `amountUsd=$${payload.amountUsd} exceeds maxAmountUsd=$${thresholds.maxAmountUsd} (${obj.hotlGreenLaneRule.ruleId}).`,
        escalationRole: matched ? matched.escalationRole : role.humanEscalationRole,
        irreducibleHumanJudgment: matched ? Boolean(matched.irreducibleHumanJudgment) : true
      };
    }
  }

  if (typeof thresholds.maxAutoAffectedOrders === "number" && typeof payload.affectedWorkOrders === "number") {
    if (payload.affectedWorkOrders > thresholds.maxAutoAffectedOrders) {
      const matched = findTriggerByKeywords(triggers, ["blast", "order", "ecn"]);
      return {
        code: matched ? matched.code : "high_blast_radius_ecn",
        condition: matched ? matched.condition : "Affected order count exceeds automated propagation cap.",
        thresholdDetail: `affectedWorkOrders=${payload.affectedWorkOrders} exceeds maxAutoAffectedOrders=${thresholds.maxAutoAffectedOrders} (${obj.hotlGreenLaneRule.ruleId}).`,
        escalationRole: matched ? matched.escalationRole : role.humanEscalationRole,
        irreducibleHumanJudgment: matched ? Boolean(matched.irreducibleHumanJudgment) : true
      };
    }
  }

  if (typeof thresholds.maxMarginDropPct === "number" && typeof payload.marginDropPct === "number") {
    if (payload.marginDropPct > thresholds.maxMarginDropPct) {
      const matched = findTriggerByKeywords(triggers, ["margin", "fx", "erosion", "variance"]);
      return {
        code: matched ? matched.code : "margin_drop_above_cap",
        condition: matched ? matched.condition : "Gross margin compression breaches green-lane tolerance.",
        thresholdDetail: `marginDropPct=${payload.marginDropPct}% exceeds maxMarginDropPct=${thresholds.maxMarginDropPct}% (${obj.hotlGreenLaneRule.ruleId}).`,
        escalationRole: matched ? matched.escalationRole : role.humanEscalationRole,
        irreducibleHumanJudgment: matched ? Boolean(matched.irreducibleHumanJudgment) : true
      };
    }
  }

  if (typeof thresholds.maxLeadTimeDeltaDays === "number" && typeof payload.leadTimeDeltaDays === "number") {
    if (payload.leadTimeDeltaDays > thresholds.maxLeadTimeDeltaDays) {
      const matched = findTriggerByKeywords(triggers, ["delay", "bump", "overtime", "revision", "conflict"]);
      return {
        code: matched ? matched.code : "lead_time_delta_exceeded",
        condition: matched ? matched.condition : "Schedule shift breaches autonomous buffer window.",
        thresholdDetail: `leadTimeDeltaDays=${payload.leadTimeDeltaDays}d exceeds maxLeadTimeDeltaDays=${thresholds.maxLeadTimeDeltaDays}d (${obj.hotlGreenLaneRule.ruleId}).`,
        escalationRole: matched ? matched.escalationRole : role.humanEscalationRole,
        irreducibleHumanJudgment: matched ? Boolean(matched.irreducibleHumanJudgment) : true
      };
    }
  }

  if (typeof thresholds.maxTempExcursionMinutes === "number" && typeof payload.tempExcursionMinutes === "number") {
    if (payload.tempExcursionMinutes > thresholds.maxTempExcursionMinutes) {
      const matched = findTriggerByKeywords(triggers, ["excursion", "coldchain", "temperature"]);
      return {
        code: matched ? matched.code : "coldchain_excursion_critical",
        condition: matched ? matched.condition : "Cold-chain thermal excursion breaches validated threshold.",
        thresholdDetail: `tempExcursionMinutes=${payload.tempExcursionMinutes}m exceeds maxTempExcursionMinutes=${thresholds.maxTempExcursionMinutes}m (${obj.hotlGreenLaneRule.ruleId}).`,
        escalationRole: matched ? matched.escalationRole : role.humanEscalationRole,
        irreducibleHumanJudgment: true
      };
    }
  }

  if (typeof thresholds.minConfidenceScore === "number" && typeof payload.confidenceScore === "number") {
    if (payload.confidenceScore < thresholds.minConfidenceScore) {
      const matched = findTriggerByKeywords(triggers, ["fit", "scan", "unreadable", "confidence", "deviation", "defect"]);
      return {
        code: matched ? matched.code : "confidence_below_green_lane_floor",
        condition: matched ? matched.condition : "Model or sensor confidence falls below autonomous execution floor.",
        thresholdDetail: `confidenceScore=${payload.confidenceScore} below minConfidenceScore=${thresholds.minConfidenceScore} (${obj.hotlGreenLaneRule.ruleId}).`,
        escalationRole: matched ? matched.escalationRole : role.humanEscalationRole,
        irreducibleHumanJudgment: matched ? Boolean(matched.irreducibleHumanJudgment) : false
      };
    }
  }

  return null;
}

export function evaluateTransition(objectId, roleId, action, payload = {}, options = {}) {
  const ontology = loadOntology(options.schemaDir || DEFAULT_SCHEMA_DIR);
  const prevLineageHash = options.prevLineageHash || "GENESIS";
  const sequence = typeof options.sequence === "number" ? options.sequence : 1;
  const timestamp = options.timestamp || "2026-12-30T00:00:00Z";

  const obj = ontology.objectById.get(objectId);
  const role = ontology.roleById.get(roleId);

  const buildDenied = (reasonCode, reason) => {
    const core = {
      sequence,
      timestamp,
      verdict: "DENY_ROLE_BOUNDARY",
      reasonCode,
      objectId,
      roleId,
      action,
      payload
    };
    const lineageHash = computeLineageHash(prevLineageHash, core);
    return {
      verdict: "DENY_ROLE_BOUNDARY",
      reasonCode,
      reason,
      objectId,
      objectName: obj ? obj.name : null,
      roleId,
      roleName: role ? role.name : null,
      action,
      fromState: payload.fromState || null,
      toState: payload.toState || null,
      rollbackToken: null,
      rollbackSnapshot: null,
      triggeredRule: null,
      escalatedTo: null,
      irreducibleHumanJudgment: false,
      prevLineageHash,
      lineageHash,
      sequence,
      timestamp,
      canonicalCore: core
    };
  };

  if (!obj) {
    return buildDenied("unknown_business_object", `Business object '${objectId}' does not exist in the 72-object ontology.`);
  }
  if (!role) {
    return buildDenied("unknown_digital_role", `Digital workforce role '${roleId}' does not exist in the 26-role contract catalog.`);
  }

  // Check role ownership / read authorization
  const isOwner = obj.ownerRoles.includes(role.id);
  const isReader = role.readableObjects.includes(obj.id);
  const isReadMode = payload.accessMode === "read";

  if (!isOwner && !(isReadMode && isReader)) {
    return buildDenied(
      "role_object_unauthorized",
      `Role '${role.id}' (${role.name}) is not authorized to mutate '${obj.id}' (${obj.name}); authorized owners: ${obj.ownerRoles.join(", ")}.`
    );
  }

  // Check operational verb contract
  if (!role.verbs.includes(action)) {
    return buildDenied(
      "verb_not_permitted_for_role",
      `Action verb '${action}' is outside the contracted verbs for '${role.id}' (${role.name}): [${role.verbs.join(", ")}].`
    );
  }

  // Check multi-region RBAC isolation boundary
  const enforcesRegionScope =
    role.regionScopeMode === "scoped_region" ||
    Boolean(obj.hotlGreenLaneRule?.thresholds?.requiresRegionMatch);

  if (
    enforcesRegionScope &&
    payload.actorRegion &&
    payload.targetRegion &&
    payload.actorRegion !== payload.targetRegion
  ) {
    return buildDenied(
      "cross_region_rbac_violation",
      `Multi-region RBAC denied '${role.id}' (${role.name}) in region '${payload.actorRegion}' from accessing '${obj.id}' scoped to '${payload.targetRegion}'.`
    );
  }

  // Check lifecycle state validity if specified
  const fromState = payload.fromState || obj.lifecycleStates[0];
  const toState = payload.toState || obj.lifecycleStates[1];
  if (!obj.lifecycleStates.includes(fromState) || !obj.lifecycleStates.includes(toState)) {
    return buildDenied(
      "invalid_lifecycle_state",
      `Transition '${fromState}' -> '${toState}' contains state(s) outside '${obj.id}' lifecycle: [${obj.lifecycleStates.join(", ")}].`
    );
  }

  // Check HOTL green-lane thresholds & exception triggers
  const exceptionHit = evaluateThresholdAndTriggers(obj, role, payload);
  if (exceptionHit) {
    const core = {
      sequence,
      timestamp,
      verdict: "EXCEPTION_HITL_ESCALATE",
      objectId: obj.id,
      roleId: role.id,
      action,
      fromState,
      toState,
      triggeredCode: exceptionHit.code,
      escalatedTo: exceptionHit.escalationRole,
      payload
    };
    const lineageHash = computeLineageHash(prevLineageHash, core);
    return {
      verdict: "EXCEPTION_HITL_ESCALATE",
      reasonCode: exceptionHit.code,
      reason: exceptionHit.thresholdDetail,
      objectId: obj.id,
      objectName: obj.name,
      roleId: role.id,
      roleName: role.name,
      action,
      fromState,
      toState,
      rollbackToken: null,
      rollbackSnapshot: null,
      triggeredRule: {
        ruleId: obj.hotlGreenLaneRule.ruleId,
        code: exceptionHit.code,
        condition: exceptionHit.condition,
        thresholdDetail: exceptionHit.thresholdDetail
      },
      escalatedTo: exceptionHit.escalationRole,
      irreducibleHumanJudgment: exceptionHit.irreducibleHumanJudgment,
      irreducibleHumanBoundary: role.irreducibleHumanBoundary,
      decisionDossier: {
        headline: `${obj.name} (${obj.id}) escalated by ${role.name} (${role.id})`,
        summary: exceptionHit.thresholdDetail,
        linkedObjects: obj.linkedObjects,
        externalSoRConnectors: obj.externalSoRConnectors,
        recommendedHumanActions: [
          `Review structured object state ('${fromState}' -> '${toState}') without manual chat scavenging`,
          `Issue approve, counter-offer, or reject verdict under ${exceptionHit.escalationRole} authority`
        ]
      },
      prevLineageHash,
      lineageHash,
      sequence,
      timestamp,
      canonicalCore: core
    };
  }

  // HOTL Green-Lane Autonomous Execution
  const rollbackSnapshot = {
    objectId: obj.id,
    objectName: obj.name,
    roleId: role.id,
    action,
    previousState: fromState,
    targetState: toState,
    capturedAt: timestamp,
    sequence
  };
  const rollbackDigest = sha256Hex(canonicalStringify(rollbackSnapshot)).slice(0, 12).toUpperCase();
  const rollbackToken = `RBK-${obj.id}-${rollbackDigest}`;

  const core = {
    sequence,
    timestamp,
    verdict: "HOTL_GREEN_LANE_EXECUTE",
    objectId: obj.id,
    roleId: role.id,
    action,
    fromState,
    toState,
    rollbackToken,
    greenLanePolicyId: obj.hotlGreenLaneRule.ruleId,
    payload
  };
  const lineageHash = computeLineageHash(prevLineageHash, core);

  return {
    verdict: "HOTL_GREEN_LANE_EXECUTE",
    reasonCode: "within_hotl_green_lane",
    reason: obj.hotlGreenLaneRule.summary,
    objectId: obj.id,
    objectName: obj.name,
    roleId: role.id,
    roleName: role.name,
    action,
    fromState,
    toState,
    greenLanePolicyId: obj.hotlGreenLaneRule.ruleId,
    reversibleWrite: Boolean(obj.hotlGreenLaneRule.reversibleWrite),
    rollbackToken,
    rollbackSnapshot,
    eliminatedHumanGlue: obj.eliminatedHumanGlue,
    triggeredRule: null,
    escalatedTo: null,
    irreducibleHumanJudgment: false,
    prevLineageHash,
    lineageHash,
    sequence,
    timestamp,
    canonicalCore: core
  };
}

export function verifyLineageChain(transitions) {
  let expectedPrev = "GENESIS";
  let brokenLinks = 0;
  for (const item of transitions) {
    if (item.prevLineageHash !== expectedPrev) {
      brokenLinks += 1;
    }
    const recomputed = computeLineageHash(item.prevLineageHash, item.canonicalCore);
    if (recomputed !== item.lineageHash) {
      brokenLinks += 1;
    }
    expectedPrev = item.lineageHash;
  }
  return {
    verified: brokenLinks === 0,
    totalEntries: transitions.length,
    brokenLinks,
    headDigest: transitions.length > 0 ? transitions[transitions.length - 1].lineageHash : "GENESIS"
  };
}

export function recordTransitionsInSqlite(scenarioName, transitions) {
  const db = new DatabaseSync(":memory:");
  db.exec(`
    CREATE TABLE hotl_transition_ledger (
      seq INTEGER PRIMARY KEY,
      scenario TEXT NOT NULL,
      object_id TEXT NOT NULL,
      role_id TEXT NOT NULL,
      action TEXT NOT NULL,
      verdict TEXT NOT NULL,
      reason_code TEXT NOT NULL,
      escalated_to TEXT,
      rollback_token TEXT,
      prev_hash TEXT NOT NULL,
      lineage_hash TEXT NOT NULL
    );
    CREATE TABLE rollback_snapshots (
      rollback_token TEXT PRIMARY KEY,
      object_id TEXT NOT NULL,
      previous_state TEXT NOT NULL,
      target_state TEXT NOT NULL,
      captured_at TEXT NOT NULL
    );
  `);

  const insertLedger = db.prepare(`
    INSERT INTO hotl_transition_ledger
      (seq, scenario, object_id, role_id, action, verdict, reason_code, escalated_to, rollback_token, prev_hash, lineage_hash)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const insertRollback = db.prepare(`
    INSERT INTO rollback_snapshots
      (rollback_token, object_id, previous_state, target_state, captured_at)
    VALUES (?, ?, ?, ?, ?)
  `);

  for (const t of transitions) {
    insertLedger.run(
      t.sequence,
      scenarioName,
      t.objectId,
      t.roleId,
      t.action,
      t.verdict,
      t.reasonCode,
      t.escalatedTo,
      t.rollbackToken,
      t.prevLineageHash,
      t.lineageHash
    );
    if (t.rollbackToken && t.rollbackSnapshot) {
      insertRollback.run(
        t.rollbackToken,
        t.rollbackSnapshot.objectId,
        t.rollbackSnapshot.previousState,
        t.rollbackSnapshot.targetState,
        t.rollbackSnapshot.capturedAt
      );
    }
  }

  const ledgerCount = db.prepare("SELECT COUNT(*) AS cnt FROM hotl_transition_ledger").get().cnt;
  const rollbackCount = db.prepare("SELECT COUNT(*) AS cnt FROM rollback_snapshots").get().cnt;
  db.close();

  return {
    engine: "node:sqlite (DatabaseSync :memory:)",
    ledgerRowsPersisted: ledgerCount,
    rollbackSnapshotsPersisted: rollbackCount
  };
}

export const BUILTIN_SCENARIOS = {
  "custom-home": {
    id: "custom-home",
    title: "Leading Custom Home Furnishing Enterprise - Showroom to After-Sales HOTL Flow",
    sourceNote: "Desensitized production workflow topology (synthetic simulation payload).",
    steps: [
      {
        label: "Capture East Region showroom walk-in lead into structured StoreLead object",
        objectId: "OBJ-01",
        roleId: "DW-01",
        action: "capture_lead",
        payload: { fromState: "captured", toState: "qualified", actorRegion: "east_cn", targetRegion: "east_cn", confidenceScore: 0.93 }
      },
      {
        label: "Auto-match residential floorplan geometry without waiting on senior designer queue",
        objectId: "OBJ-09",
        roleId: "DW-02",
        action: "generate_first_match",
        payload: { fromState: "queued", toState: "matched", confidenceScore: 0.91 }
      },
      {
        label: "Compile approved VR design revision directly into production CAD BOM object",
        objectId: "OBJ-11",
        roleId: "DW-03",
        action: "compile_cad_bom",
        payload: { fromState: "generated", toState: "engineering_checked", confidenceScore: 0.96 }
      },
      {
        label: "Evaluate estate 24% discount request breaching 12% pricing corridor -> escalate to VP Commercial",
        objectId: "OBJ-18",
        roleId: "DW-09",
        action: "evaluate_discount_request",
        payload: { fromState: "submitted", toState: "pending_exception_review", discountPct: 24, marginDropPct: 6.5 }
      },
      {
        label: "Resolve cabinet hinge misalignment via AI Remote Video Triage -> avoid truck roll",
        objectId: "OBJ-33",
        roleId: "DW-06",
        action: "conduct_video_triage",
        payload: { fromState: "visual_captured", toState: "resolved_remotely", confidenceScore: 0.94 }
      },
      {
        label: "Block East Region Store-Guide Brain probing South Region showroom lead (multi-region RBAC)",
        objectId: "OBJ-01",
        roleId: "DW-01",
        action: "capture_lead",
        payload: { fromState: "captured", toState: "qualified", actorRegion: "east_cn", targetRegion: "south_cn", confidenceScore: 0.95 }
      }
    ]
  },
  "medical-bi": {
    id: "medical-bi",
    title: "Leading Medical Device Enterprise - Multi-Region Cloud DW Commercial Action Loop",
    sourceNote: "Desensitized production workflow topology (synthetic simulation payload).",
    steps: [
      {
        label: "Synthesize East Region hospital sales diagnosis directly from scoped Cloud DW slice",
        objectId: "OBJ-49",
        roleId: "DW-04",
        action: "synthesize_regional_diagnosis",
        payload: { fromState: "synthesized", toState: "published_to_region", actorRegion: "east_cn", targetRegion: "east_cn", confidenceScore: 0.92 }
      },
      {
        label: "Rank high-margin consumable mix opportunity within authorized East Region",
        objectId: "OBJ-52",
        roleId: "DW-04",
        action: "compute_mix_margin_signal",
        payload: { fromState: "analyzed", toState: "field_brief_linked", actorRegion: "east_cn", targetRegion: "east_cn", marginDropPct: 1.2 }
      },
      {
        label: "Push morning action-ready hospital visit brief to East Region territory reps",
        objectId: "OBJ-53",
        roleId: "DW-05",
        action: "publish_daily_action_brief",
        payload: { fromState: "compiled", toState: "delivered_to_rep", actorRegion: "east_cn", targetRegion: "east_cn" }
      },
      {
        label: "Deterministically block cross-region Cloud DW probe from East Region into North Region",
        objectId: "OBJ-49",
        roleId: "DW-04",
        action: "synthesize_regional_diagnosis",
        payload: { fromState: "synthesized", toState: "published_to_region", actorRegion: "east_cn", targetRegion: "north_cn", confidenceScore: 0.95 }
      },
      {
        label: "Escalate hospital clinical evaluation requesting non-standard regulatory liability clause",
        objectId: "OBJ-13",
        roleId: "DW-20",
        action: "assemble_clinical_demo_plan",
        payload: { fromState: "requested", toState: "compliance_checked", exceptionFlags: ["novel_regulatory_liability"] }
      },
      {
        label: "Initiate proactive 180-day medical registration certificate renewal workflow",
        objectId: "OBJ-69",
        roleId: "DW-23",
        action: "initiate_certificate_renewal",
        payload: { fromState: "valid", toState: "renewal_window_180d", confidenceScore: 0.99 }
      }
    ]
  },
  "ecn-change": {
    id: "ecn-change",
    title: "Discrete Manufacturing - Cross-Department Engineering Change Notice (ECN) Propagation",
    sourceNote: "Synthetic discrete-event enterprise reference topology.",
    steps: [
      {
        label: "Propagate minor equivalent fastener ECN affecting 4 work orders within 0.8% margin delta",
        objectId: "OBJ-15",
        roleId: "DW-08",
        action: "ingest_ecn_delta",
        payload: { fromState: "initiated", toState: "propagated", affectedWorkOrders: 4, marginDropPct: 0.8 }
      },
      {
        label: "Detect component shortage from ECN delta and allocate pre-approved alternate SKU buffer",
        objectId: "OBJ-26",
        roleId: "DW-10",
        action: "detect_material_shortage",
        payload: { fromState: "detected", toState: "mitigation_dispatched", amountUsd: 12000, leadTimeDeltaDays: 1 }
      },
      {
        label: "Resequence impacted factory work order within 2-day green-lane schedule buffer",
        objectId: "OBJ-25",
        roleId: "DW-12",
        action: "resequence_production_slot",
        payload: { fromState: "planned", toState: "material_kitted", leadTimeDeltaDays: 1 }
      },
      {
        label: "Escalate high-blast-radius ECN impacting 28 active work orders to VP Engineering",
        objectId: "OBJ-15",
        roleId: "DW-08",
        action: "propagate_bom_revision",
        payload: { fromState: "impact_traced", toState: "propagated", affectedWorkOrders: 28, marginDropPct: 1.5 }
      },
      {
        label: "Deny Contract Redline Router attempting unauthorized FactoryWorkOrder mutation",
        objectId: "OBJ-25",
        roleId: "DW-11",
        action: "release_factory_work_order",
        payload: { fromState: "planned", toState: "in_production" }
      },
      {
        label: "Log and attribute minor BOM cost variance inside 3% green-lane finance threshold",
        objectId: "OBJ-44",
        roleId: "DW-17",
        action: "flag_margin_variance",
        payload: { fromState: "triggered", toState: "drivers_attributed", marginDropPct: 1.1 }
      }
    ]
  }
};

export function runScenario(scenarioName, options = {}) {
  const scenario = BUILTIN_SCENARIOS[scenarioName];
  if (!scenario) {
    throw new Error(`Unknown scenario '${scenarioName}'. Available scenarios: ${Object.keys(BUILTIN_SCENARIOS).join(", ")}`);
  }

  let prevHash = "GENESIS";
  const transitions = [];
  scenario.steps.forEach((step, idx) => {
    const res = evaluateTransition(step.objectId, step.roleId, step.action, step.payload, {
      schemaDir: options.schemaDir || DEFAULT_SCHEMA_DIR,
      prevLineageHash: prevHash,
      sequence: idx + 1,
      timestamp: `2026-12-30T08:0${idx}:00Z`
    });
    transitions.push({ stepLabel: step.label, ...res });
    prevHash = res.lineageHash;
  });

  const lineageAudit = verifyLineageChain(transitions);
  const sqliteAudit = recordTransitionsInSqlite(scenarioName, transitions);
  const verdictCounts = {
    HOTL_GREEN_LANE_EXECUTE: transitions.filter((t) => t.verdict === "HOTL_GREEN_LANE_EXECUTE").length,
    EXCEPTION_HITL_ESCALATE: transitions.filter((t) => t.verdict === "EXCEPTION_HITL_ESCALATE").length,
    DENY_ROLE_BOUNDARY: transitions.filter((t) => t.verdict === "DENY_ROLE_BOUNDARY").length
  };

  return {
    scenario: scenario.id,
    title: scenario.title,
    sourceNote: scenario.sourceNote,
    verdictCounts,
    lineageAudit,
    sqliteAudit,
    transitions
  };
}

export function exportDomainMermaid(domainName, schemaDir = DEFAULT_SCHEMA_DIR) {
  if (!EXPECTED_DOMAINS.includes(domainName)) {
    throw new Error(`Unknown domain '${domainName}'. Available domains: ${EXPECTED_DOMAINS.join(", ")}`);
  }
  const ontology = loadOntology(schemaDir);
  const domainMeta = ontology.domains.find((d) => d.key === domainName);
  const domainObjects = ontology.objects.filter((o) => o.domain === domainName);
  const domainObjectIds = new Set(domainObjects.map((o) => o.id));
  const usedRoleIds = new Set();
  const externalObjectIds = new Set();

  for (const obj of domainObjects) {
    for (const rId of obj.ownerRoles) usedRoleIds.add(rId);
    for (const lId of obj.linkedObjects) {
      if (!domainObjectIds.has(lId)) externalObjectIds.add(lId);
    }
  }

  const lines = [];
  lines.push("flowchart LR");
  lines.push(`  subgraph DOMAIN_${domainName}["Domain: ${domainMeta ? domainMeta.label : domainName}"]`);
  for (const obj of domainObjects) {
    const idSafe = obj.id.replace("-", "_");
    lines.push(`    ${idSafe}["${obj.id}: ${obj.name}"]`);
  }
  lines.push("  end");

  lines.push(`  subgraph ROLES_${domainName}["Owner Digital Workforce Roles"]`);
  for (const rId of [...usedRoleIds].sort()) {
    const role = ontology.roleById.get(rId);
    const idSafe = rId.replace("-", "_");
    lines.push(`    ${idSafe}(["${rId}: ${role.name}"])`);
  }
  lines.push("  end");

  if (externalObjectIds.size > 0) {
    lines.push(`  subgraph CROSS_${domainName}["Linked Cross-Domain Objects"]`);
    for (const extId of [...externalObjectIds].sort()) {
      const extObj = ontology.objectById.get(extId);
      const idSafe = extId.replace("-", "_");
      lines.push(`    ${idSafe}["${extId}: ${extObj.name} (${extObj.domain})"]`);
    }
    lines.push("  end");
  }

  for (const obj of domainObjects) {
    const objSafe = obj.id.replace("-", "_");
    for (const rId of obj.ownerRoles) {
      lines.push(`  ${rId.replace("-", "_")} -->|owns| ${objSafe}`);
    }
    for (const lId of obj.linkedObjects) {
      lines.push(`  ${objSafe} --> ${lId.replace("-", "_")}`);
    }
  }

  return lines.join("\n");
}

// Include cross-domain targets explicitly so domain slices have no unnamed nodes.
export function exportDomainDot(domainName, schemaDir = DEFAULT_SCHEMA_DIR) {
  if (domainName !== "all" && !EXPECTED_DOMAINS.includes(domainName)) {
    throw new Error(`Unknown domain '${domainName}'. Available domains: ${EXPECTED_DOMAINS.join(", ")}, all`);
  }
  const { objects, objectById } = loadOntology(schemaDir);
  const sources = domainName === "all" ? objects : objects.filter((obj) => obj.domain === domainName);
  const ids = new Set(sources.map((obj) => obj.id));
  const edges = [];
  for (const obj of sources) {
    for (const target of obj.linkedObjects) {
      ids.add(target);
      edges.push(`  ${JSON.stringify(obj.id)} -> ${JSON.stringify(target)};`);
    }
  }

  const lines = ["digraph ontology {"];
  for (const id of ids) {
    const obj = objectById.get(id);
    const label = `${id}: ${obj.name} (${obj.domain})`;
    lines.push(`  ${JSON.stringify(id)} [label=${JSON.stringify(label)}];`);
  }
  return [...lines, ...edges, "}"].join("\n");
}
