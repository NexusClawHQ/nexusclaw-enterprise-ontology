import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { EXPECTED_DOMAINS, EXPECTED_VERTICALS, loadOntologySchemas, validateOntology } from "../src/ontology-validator.mjs";
import {
  evaluateTransition,
  exportDomainDot,
  exportDomainMermaid,
  loadOntology,
  runScenario,
  verifyLineageChain
} from "../src/hotl-runner.mjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const MODULE_ROOT = join(__dirname, "..");
const CLI_PATH = join(MODULE_ROOT, "bin", "nexusclaw-ontology.mjs");

const CJK_REGEX = /[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/;

// Unicode-escaped red-team compliance regexes (zero literal CJK in Pure-EN test file)
const BANNED_DOMESTIC_PATTERNS = [
  /\u653f\u5e9c/,
  /\u653f\u52a1/,
  /\u653f\u4f01/,
  /\u592e\u56fd\u4f01/,
  /\u4fe1\u521b/,
  new RegExp("g\\u006fvernment-cloud", "i")
];

const BANNED_HYPE_PATTERNS = [
  /\u5168\u7403\u9886\u5148/,
  /\u552f\u4e00/,
  /\u6700\u5f3a/,
  /\u98a0\u8986/,
  /10\u500d\u964d\u672c/,
  /100%\u5b89\u5168/,
  /\u7edd\u5bf9\u5b89\u5168/,
  /\u884c\u4e1a\u7b2c\u4e00/,
  /\u4e16\u754c\u7b2c\u4e00/,
  /\u96f6\u98ce\u9669/,
  /\u7edd\u5bf9\u53ef\u9760/,
  new RegExp("best in the w\\u006frld", "i"),
  new RegExp("100% gu\\u0061ranteed", "i")
];

const BANNED_AI_SLOP_PATTERNS = [
  /\u5148\u8bf4\u5927\u5b9e\u8bdd/,
  /\u5728\u5f53\u4eca\u6570\u5b57\u5316\u6d6a\u6f6e\u4e2d/,
  /\u603b\u800c\u8a00\u4e4b/,
  /\u4e0d\u53ef\u5426\u8ba4/,
  /\u8d4b\u80fd\u5343\u884c\u767e\u4e1a/,
  /\u7efc\u4e0a\u6240\u8ff0/,
  /\u968f\u7740\u4eba\u5de5\u667a\u80fd\u7684\u98de\u901f\u53d1\u5c55/
];

test("01. Full ontology schema validation passes with zero errors", () => {
  const report = validateOntology();
  assert.equal(report.valid, true, `Validation errors: ${report.errors.join("; ")}`);
  assert.equal(report.errors.length, 0);
});

test("02. Exactly 72 business objects (OBJ-01..OBJ-72) balanced across 9 domains (8 per domain)", () => {
  const ontology = loadOntology();
  assert.equal(ontology.objects.length, 72);
  const byDomain = new Map();
  for (const obj of ontology.objects) {
    byDomain.set(obj.domain, (byDomain.get(obj.domain) || 0) + 1);
  }
  assert.equal(byDomain.size, 9);
  for (const domain of EXPECTED_DOMAINS) {
    assert.equal(byDomain.get(domain), 8, `Domain ${domain} must have exactly 8 objects`);
  }
  // Verify canonical boundary object names from specification
  assert.equal(ontology.objectById.get("OBJ-01").name, "StoreLead");
  assert.equal(ontology.objectById.get("OBJ-09").name, "FloorplanFirstMatch");
  assert.equal(ontology.objectById.get("OBJ-17").name, "StandardSalesOrder");
  assert.equal(ontology.objectById.get("OBJ-25").name, "FactoryWorkOrder");
  assert.equal(ontology.objectById.get("OBJ-33").name, "RemoteVideoTriageSession");
  assert.equal(ontology.objectById.get("OBJ-41").name, "CreditLimitEvaluation");
  assert.equal(ontology.objectById.get("OBJ-49").name, "RegionalSalesDiagnosis");
  assert.equal(ontology.objectById.get("OBJ-57").name, "HotlGreenLanePolicy");
  assert.equal(ontology.objectById.get("OBJ-65").name, "DealerOnboardingDossier");
  assert.equal(ontology.objectById.get("OBJ-72").name, "ChannelDisputeResolution");
});

test("03. Exactly 26 digital workforce roles (DW-01..DW-26) with verbs and human boundaries", () => {
  const ontology = loadOntology();
  assert.equal(ontology.roles.length, 26);
  assert.equal(ontology.roleById.get("DW-01").name, "Store-Guide Brain");
  assert.equal(ontology.roleById.get("DW-04").name, "Regional Commercial Analyst");
  assert.equal(ontology.roleById.get("DW-06").name, "AI Remote Video After-Sales Triage");
  assert.equal(ontology.roleById.get("DW-08").name, "ECN Cross-Dept Propagator");
  assert.equal(ontology.roleById.get("DW-26").name, "Executive Velocity Radar");
  for (const role of ontology.roles) {
    assert.ok(role.verbs.length >= 2, `${role.id} needs >=2 verbs`);
    assert.ok(role.irreducibleHumanBoundary.length >= 15, `${role.id} needs explicit human boundary`);
  }
});

test("04. Exactly 161 unique industry workflow templates across 10 verticals", () => {
  const ontology = loadOntology();
  assert.equal(ontology.templates.length, 161);
  const verticals = new Set(ontology.templates.map((t) => t.vertical));
  const names = new Set(ontology.templates.map((t) => t.name));
  assert.equal(verticals.size, EXPECTED_VERTICALS.length);
  assert.equal(names.size, 161);
});

test("05. Zero dangling object, role, or template references", () => {
  const ontology = loadOntology();
  for (const obj of ontology.objects) {
    for (const rid of obj.ownerRoles) assert.ok(ontology.roleById.has(rid));
    for (const lid of obj.linkedObjects) {
      assert.notEqual(lid, obj.id);
      assert.ok(ontology.objectById.has(lid));
    }
  }
  for (const tpl of ontology.templates) {
    for (const oid of tpl.objectIds) assert.ok(ontology.objectById.has(oid));
    for (const rid of tpl.roleIds) assert.ok(ontology.roleById.has(rid));
  }
});

test("06. Bidirectional ownership symmetry between objects and roles", () => {
  const ontology = loadOntology();
  for (const obj of ontology.objects) {
    for (const rid of obj.ownerRoles) {
      assert.ok(ontology.roleById.get(rid).ownedObjects.includes(obj.id));
    }
  }
  for (const role of ontology.roles) {
    for (const oid of role.ownedObjects) {
      assert.ok(ontology.objectById.get(oid).ownerRoles.includes(role.id));
    }
  }
});

test("07. All 72 objects form one connected enterprise knowledge graph", () => {
  const report = validateOntology();
  assert.equal(report.summary.connectedObjectCount, 72);
  assert.ok(report.summary.directedObjectLinks >= 250);
});

test("08. All 9 enterprise domains are interconnected via cross-domain object links", () => {
  const report = validateOntology();
  assert.equal(report.summary.connectedDomainCount, 9);
});

test("09. All 72 objects and all 26 roles are covered by the 161 industry templates", () => {
  const report = validateOntology();
  assert.equal(report.summary.templateObjectCoverage, "72/72");
  assert.equal(report.summary.templateRoleCoverage, "26/26");
});

test("10. Every object declares >=4 lifecycle states, >=2 exception triggers, green-lane rule, and SoR connectors", () => {
  const ontology = loadOntology();
  for (const obj of ontology.objects) {
    assert.ok(obj.lifecycleStates.length >= 4, obj.id);
    assert.ok(obj.exceptionTriggers.length >= 2, obj.id);
    assert.ok(obj.externalSoRConnectors.length >= 1, obj.id);
    assert.ok(obj.hotlGreenLaneRule && obj.hotlGreenLaneRule.ruleId.startsWith("GL-"), obj.id);
  }
});

test("11. Every template enforces strictly positive targetHotlHours < baselineHumanRelayHours", () => {
  const ontology = loadOntology();
  for (const tpl of ontology.templates) {
    assert.ok(tpl.targetHotlHours > 0, tpl.id);
    assert.ok(tpl.baselineHumanRelayHours > tpl.targetHotlHours, tpl.id);
  }
});

test("12. Validator detects broken references and self-links on mutated temp schema", () => {
  const loaded = loadOntologySchemas();
  const dir = mkdtempSync(join(tmpdir(), "nexusclaw-ont-test-"));
  try {
    const mutated = JSON.parse(loaded.raw.objects);
    mutated.objects[0].linkedObjects.push("OBJ-01", "OBJ-99");
    writeFileSync(join(dir, "objects-72.json"), JSON.stringify(mutated));
    writeFileSync(join(dir, "roles-26.json"), loaded.raw.roles);
    writeFileSync(join(dir, "industry-templates-161.json"), loaded.raw.templates);

    const bad = validateOntology(dir);
    assert.equal(bad.valid, false);
    assert.ok(bad.errors.some((e) => e.includes("self-link")));
    assert.ok(bad.errors.some((e) => e.includes("OBJ-99")));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("13. HOTL runner returns HOTL_GREEN_LANE_EXECUTE with rollback token and SHA-256 lineage hash", () => {
  const res = evaluateTransition("OBJ-01", "DW-01", "capture_lead", {
    fromState: "captured",
    toState: "qualified",
    actorRegion: "east_cn",
    targetRegion: "east_cn",
    confidenceScore: 0.94
  });
  assert.equal(res.verdict, "HOTL_GREEN_LANE_EXECUTE");
  assert.equal(res.reversibleWrite, true);
  assert.match(res.rollbackToken, /^RBK-OBJ-01-[A-F0-9]{12}$/);
  assert.match(res.lineageHash, /^[a-f0-9]{64}$/);
  assert.equal(res.escalatedTo, null);
});

test("14. HOTL runner transition evaluation is deterministic across repeated calls", () => {
  const a = evaluateTransition("OBJ-09", "DW-02", "generate_first_match", { confidenceScore: 0.91 }, { sequence: 2 });
  const b = evaluateTransition("OBJ-09", "DW-02", "generate_first_match", { confidenceScore: 0.91 }, { sequence: 2 });
  assert.equal(a.rollbackToken, b.rollbackToken);
  assert.equal(a.lineageHash, b.lineageHash);
});

test("15. HOTL runner escalates OBJ-18 discount > 12% to vp_commercial as irreducible human judgment", () => {
  const res = evaluateTransition("OBJ-18", "DW-09", "evaluate_discount_request", {
    fromState: "submitted",
    toState: "pending_exception_review",
    discountPct: 22
  });
  assert.equal(res.verdict, "EXCEPTION_HITL_ESCALATE");
  assert.equal(res.escalatedTo, "vp_commercial");
  assert.equal(res.irreducibleHumanJudgment, true);
  assert.equal(res.rollbackToken, null);
  assert.ok(res.decisionDossier.recommendedHumanActions.length >= 2);
});

test("16. HOTL runner executes OBJ-18 inside green lane when discount <= 12% and margin drop <= 3%", () => {
  const res = evaluateTransition("OBJ-18", "DW-09", "evaluate_discount_request", {
    fromState: "submitted",
    toState: "margin_modeled",
    discountPct: 10,
    marginDropPct: 2.0
  });
  assert.equal(res.verdict, "HOTL_GREEN_LANE_EXECUTE");
  assert.ok(res.rollbackToken.startsWith("RBK-OBJ-18-"));
});

test("17. HOTL runner escalates high-blast-radius OBJ-15 ECN (>10 affected orders) to vp_engineering", () => {
  const res = evaluateTransition("OBJ-15", "DW-08", "propagate_bom_revision", {
    affectedWorkOrders: 24,
    marginDropPct: 1.0
  });
  assert.equal(res.verdict, "EXCEPTION_HITL_ESCALATE");
  assert.equal(res.escalatedTo, "vp_engineering");
  assert.equal(res.triggeredRule.code, "high_blast_radius_ecn");
});

test("18. HOTL runner escalates OBJ-29 cold-chain thermal excursion > 15 min to logistics_quality_director", () => {
  const res = evaluateTransition("OBJ-29", "DW-13", "monitor_coldchain_batch", {
    tempExcursionMinutes: 27
  });
  assert.equal(res.verdict, "EXCEPTION_HITL_ESCALATE");
  assert.equal(res.escalatedTo, "logistics_quality_director");
  assert.equal(res.irreducibleHumanJudgment, true);
});

test("19. HOTL runner escalates OBJ-19 novel legal clause to general_legal_counsel", () => {
  const res = evaluateTransition("OBJ-19", "DW-11", "parse_contract_redline", {
    legalClauseSeverity: "novel"
  });
  assert.equal(res.verdict, "EXCEPTION_HITL_ESCALATE");
  assert.equal(res.escalatedTo, "general_legal_counsel");
  assert.equal(res.irreducibleHumanJudgment, true);
});

test("20. HOTL runner escalates OBJ-40 high-emotion customer complaint to customer_director", () => {
  const res = evaluateTransition("OBJ-40", "DW-15", "route_high_severity_escalation", {
    customerSentiment: "high_emotion"
  });
  assert.equal(res.verdict, "EXCEPTION_HITL_ESCALATE");
  assert.equal(res.escalatedTo, "customer_director");
  assert.equal(res.irreducibleHumanJudgment, true);
});

test("21. HOTL runner escalates OBJ-33 remote video triage when confidenceScore < 0.85", () => {
  const res = evaluateTransition("OBJ-33", "DW-06", "conduct_video_triage", {
    confidenceScore: 0.62
  });
  assert.equal(res.verdict, "EXCEPTION_HITL_ESCALATE");
  assert.equal(res.escalatedTo, "customer_service_director");
});

test("22. HOTL runner escalates OBJ-17 sales order above $200,000 green-lane cap", () => {
  const res = evaluateTransition("OBJ-17", "DW-09", "release_standard_order", {
    amountUsd: 350000,
    discountPct: 5
  });
  assert.equal(res.verdict, "EXCEPTION_HITL_ESCALATE");
  assert.equal(res.escalatedTo, "vp_commercial");
});

test("23. HOTL runner never auto-closes OBJ-64 IrreducibleHumanJudgmentGate", () => {
  const res = evaluateTransition("OBJ-64", "DW-25", "enforce_human_judgment_gate", {
    confidenceScore: 1.0
  });
  assert.equal(res.verdict, "EXCEPTION_HITL_ESCALATE");
  assert.equal(res.irreducibleHumanJudgment, true);
});

test("24. HOTL runner deterministically denies cross-region RBAC probe (East probing North)", () => {
  const res = evaluateTransition("OBJ-49", "DW-04", "synthesize_regional_diagnosis", {
    actorRegion: "east_cn",
    targetRegion: "north_cn",
    confidenceScore: 0.96
  });
  assert.equal(res.verdict, "DENY_ROLE_BOUNDARY");
  assert.equal(res.reasonCode, "cross_region_rbac_violation");
  assert.equal(res.rollbackToken, null);
});

test("25. HOTL runner permits same-region scoped Cloud DW diagnosis for DW-04", () => {
  const res = evaluateTransition("OBJ-49", "DW-04", "synthesize_regional_diagnosis", {
    actorRegion: "east_cn",
    targetRegion: "east_cn",
    confidenceScore: 0.92
  });
  assert.equal(res.verdict, "HOTL_GREEN_LANE_EXECUTE");
});

test("26. HOTL runner denies role mutating an object outside its ownership contract", () => {
  const res = evaluateTransition("OBJ-25", "DW-11", "release_factory_work_order", {});
  assert.equal(res.verdict, "DENY_ROLE_BOUNDARY");
  assert.equal(res.reasonCode, "role_object_unauthorized");
});

test("27. HOTL runner denies uncontracted action verb on an owned object", () => {
  const res = evaluateTransition("OBJ-25", "DW-12", "drop_erp_table", {});
  assert.equal(res.verdict, "DENY_ROLE_BOUNDARY");
  assert.equal(res.reasonCode, "verb_not_permitted_for_role");
});

test("28. HOTL runner denies unknown object, unknown role, and invalid lifecycle state", () => {
  assert.equal(evaluateTransition("OBJ-99", "DW-01", "capture_lead").reasonCode, "unknown_business_object");
  assert.equal(evaluateTransition("OBJ-01", "DW-99", "capture_lead").reasonCode, "unknown_digital_role");
  assert.equal(
    evaluateTransition("OBJ-01", "DW-01", "capture_lead", { fromState: "ghost_state", toState: "qualified" }).reasonCode,
    "invalid_lifecycle_state"
  );
});

test("29. HOTL runner permits explicit read accessMode for role.readableObjects", () => {
  const res = evaluateTransition("OBJ-17", "DW-04", "synthesize_regional_diagnosis", {
    accessMode: "read",
    fromState: "created",
    toState: "credit_cleared"
  });
  assert.equal(res.verdict, "HOTL_GREEN_LANE_EXECUTE");
});

test("30. Scenario 'custom-home' runs 6 steps with verified SHA-256 chain and node:sqlite ledger", () => {
  const sim = runScenario("custom-home");
  assert.equal(sim.transitions.length, 6);
  assert.equal(sim.verdictCounts.HOTL_GREEN_LANE_EXECUTE, 4);
  assert.equal(sim.verdictCounts.EXCEPTION_HITL_ESCALATE, 1);
  assert.equal(sim.verdictCounts.DENY_ROLE_BOUNDARY, 1);
  assert.equal(sim.lineageAudit.verified, true);
  assert.equal(sim.lineageAudit.brokenLinks, 0);
  assert.equal(sim.sqliteAudit.ledgerRowsPersisted, 6);
  assert.equal(sim.sqliteAudit.rollbackSnapshotsPersisted, 4);
});

test("31. Scenario 'medical-bi' runs 6 steps with cross-region denial and verified SQLite ledger", () => {
  const sim = runScenario("medical-bi");
  assert.equal(sim.transitions.length, 6);
  assert.equal(sim.verdictCounts.HOTL_GREEN_LANE_EXECUTE, 4);
  assert.equal(sim.verdictCounts.EXCEPTION_HITL_ESCALATE, 1);
  assert.equal(sim.verdictCounts.DENY_ROLE_BOUNDARY, 1);
  assert.equal(sim.lineageAudit.verified, true);
  assert.equal(sim.sqliteAudit.ledgerRowsPersisted, 6);
});

test("32. Scenario 'ecn-change' runs 6 steps with ECN escalation, boundary denial, and verified SQLite ledger", () => {
  const sim = runScenario("ecn-change");
  assert.equal(sim.transitions.length, 6);
  assert.equal(sim.verdictCounts.HOTL_GREEN_LANE_EXECUTE, 4);
  assert.equal(sim.verdictCounts.EXCEPTION_HITL_ESCALATE, 1);
  assert.equal(sim.verdictCounts.DENY_ROLE_BOUNDARY, 1);
  assert.equal(sim.lineageAudit.verified, true);
  assert.equal(sim.sqliteAudit.ledgerRowsPersisted, 6);
});

test("33. verifyLineageChain detects ledger tampering cleanly", () => {
  const sim = runScenario("custom-home");
  const tampered = sim.transitions.map((t) => ({ ...t, canonicalCore: { ...t.canonicalCore } }));
  tampered[2].canonicalCore.verdict = "TAMPERED_VERDICT";
  const audit = verifyLineageChain(tampered);
  assert.equal(audit.verified, false);
  assert.ok(audit.brokenLinks >= 1);
});

test("34. exportDomainMermaid generates valid flowchart LR output for all 9 domains", () => {
  for (const domain of EXPECTED_DOMAINS) {
    const diagram = exportDomainMermaid(domain);
    assert.ok(diagram.startsWith("flowchart LR\n"), `Domain ${domain} must start with flowchart LR`);
    assert.ok(diagram.includes(`DOMAIN_${domain}`), `Domain ${domain} missing subgraph`);
    assert.ok(diagram.includes("-->|owns|"), `Domain ${domain} missing role ownership edges`);
    assert.equal(CJK_REGEX.test(diagram), false, `Domain ${domain} Mermaid must contain 0 CJK`);
  }
});

test("35. CLI supports validate, stats, inspect, simulate-hotl, and export-mermaid cleanly", () => {
  const valOut = execFileSync(process.execPath, [CLI_PATH, "validate", "--json"], { encoding: "utf8" });
  assert.equal(JSON.parse(valOut).valid, true);

  const statsOut = execFileSync(process.execPath, [CLI_PATH, "stats", "--json"], { encoding: "utf8" });
  assert.equal(JSON.parse(statsOut).templatesCount, 161);

  const inspectOut = execFileSync(process.execPath, [CLI_PATH, "inspect", "--object", "OBJ-01", "--json"], { encoding: "utf8" });
  assert.equal(JSON.parse(inspectOut).name, "StoreLead");

  const simOut = execFileSync(process.execPath, [CLI_PATH, "simulate-hotl", "--scenario", "medical-bi", "--json"], { encoding: "utf8" });
  assert.equal(JSON.parse(simOut).lineageAudit.verified, true);

  const mmdOut = execFileSync(process.execPath, [CLI_PATH, "export-mermaid", "--domain", "customer_lead"], { encoding: "utf8" });
  assert.ok(mmdOut.includes("OBJ_01[\"OBJ-01: StoreLead\"]"));
});

test("36. Dual-runtime parity: Python 3 stdlib validator matches Node.js validator summary", () => {
  const nodeSummary = validateOntology().summary;
  const pyOut = execFileSync("python3", [join(MODULE_ROOT, "python", "ontology_validator.py"), "--json"], { encoding: "utf8" });
  const pyReport = JSON.parse(pyOut);
  assert.equal(pyReport.valid, true);
  assert.equal(pyReport.summary.objectsCount, nodeSummary.objectsCount);
  assert.equal(pyReport.summary.rolesCount, nodeSummary.rolesCount);
  assert.equal(pyReport.summary.templatesCount, nodeSummary.templatesCount);
  assert.equal(pyReport.summary.directedObjectLinks, nodeSummary.directedObjectLinks);
  assert.equal(pyReport.summary.connectedObjectCount, nodeSummary.connectedObjectCount);
  assert.equal(pyReport.summary.templateObjectCoverage, nodeSummary.templateObjectCoverage);
  assert.equal(pyReport.summary.templateRoleCoverage, nodeSummary.templateRoleCoverage);
});

test("37. Strict 0-CJK hygiene gate across ALL Pure-EN files", () => {
  const pureEnFiles = [
    "package.json",
    "README.md",
    "docs/accessible-ontology-guide-en.md",
    "schemas/objects-72.json",
    "schemas/roles-26.json",
    "schemas/industry-templates-161.json",
    "src/ontology-validator.mjs",
    "src/hotl-runner.mjs",
    "bin/nexusclaw-ontology.mjs",
    "python/ontology_validator.py",
    "python/test_ontology_validator.py",
    "test/ontology-engine.test.mjs",
    "SECURITY.md",
    "CONTRIBUTING.md",
    "CODE_OF_CONDUCT.md",
    "CHANGELOG.md",
    ".github/workflows/ci.yml"
  ];
  for (const rel of pureEnFiles) {
    const content = readFileSync(join(MODULE_ROOT, rel), "utf8");
    assert.equal(CJK_REGEX.test(content), false, `Pure-EN file '${rel}' must contain ZERO CJK characters`);
  }
});

test("38. Strict Red-Team Hygiene, Prose-Before-Table, and Honest Boundary gate across docs and schemas", () => {
  const auditedFiles = [
    "README.md",
    "docs/accessible-ontology-guide-en.md",
    "schemas/objects-72.json",
    "schemas/roles-26.json",
    "schemas/industry-templates-161.json"
  ];
  for (const rel of auditedFiles) {
    const content = readFileSync(join(MODULE_ROOT, rel), "utf8");
    for (const pat of BANNED_DOMESTIC_PATTERNS) {
      assert.equal(pat.test(content), false, `Banned domestic term ${pat} detected in ${rel}`);
    }
    for (const pat of BANNED_HYPE_PATTERNS) {
      assert.equal(pat.test(content), false, `Banned hype word ${pat} detected in ${rel}`);
    }
    for (const pat of BANNED_AI_SLOP_PATTERNS) {
      assert.equal(pat.test(content), false, `Banned AI-slop phrase ${pat} detected in ${rel}`);
    }
  }

  // Verify prose paragraph appears before first Markdown table and honest Dify/Coze/n8n boundary exists
  for (const mdRel of ["README.md", "docs/accessible-ontology-guide-en.md"]) {
    const md = readFileSync(join(MODULE_ROOT, mdRel), "utf8");
    const lines = md.split("\n");
    const firstTableIdx = lines.findIndex((l) => l.trim().startsWith("|"));
    const firstProseIdx = lines.findIndex((l) => {
      const t = l.trim();
      return t.length > 40 && !t.startsWith("#") && !t.startsWith("|") && !t.startsWith(">") && !t.startsWith("---");
    });
    assert.ok(firstProseIdx >= 0 && firstTableIdx > firstProseIdx, `${mdRel} must have prose paragraph before first table`);
    assert.ok(md.includes("Dify") && md.includes("Coze") && md.includes("n8n"), `${mdRel} must explicitly include Dify/Coze/n8n small-team boundary`);
    assert.ok(md.includes("25"), `${mdRel} must explicitly mention the <25 staff boundary`);
  }
});

test("39. DOT declares every endpoint and exports only the selected objects' outgoing links", () => {
  const { objects } = loadOntology();
  for (const domain of [...EXPECTED_DOMAINS, "all"]) {
    const sources = objects.filter((obj) => domain === "all" || obj.domain === domain);
    const expected = sources.flatMap((obj) => obj.linkedObjects.map((id) => [obj.id, id]));
    const lines = exportDomainDot(domain).split("\n");
    assert.equal(lines.shift(), "digraph ontology {");
    assert.equal(lines.pop(), "}");
    const nodes = [];
    const edges = [];
    for (const line of lines) {
      const edge = line.match(/^  "(OBJ-\d+)" -> "(OBJ-\d+)";$/);
      if (edge) {
        edges.push(edge.slice(1));
      } else {
        const node = line.match(/^  "(OBJ-\d+)" \[label="(?:[^"\\]|\\.)+"\];$/);
        assert.ok(node, line);
        nodes.push(node[1]);
      }
    }
    const ids = new Set([...sources.map((obj) => obj.id), ...expected.flat()]);
    assert.deepEqual(nodes.sort(), [...ids].sort(), domain);
    assert.deepEqual(edges.sort(), expected.sort(), domain);
  }
  assert.throws(() => exportDomainDot("unknown"), /Unknown domain/);
});

test("40. export-dot CLI prints the complete domain or all-object graph", () => {
  for (const domain of ["customer_lead", "all"]) {
    const dot = execFileSync(process.execPath, [CLI_PATH, "export-dot", "--domain", domain], { encoding: "utf8" });
    assert.equal(dot.trimEnd(), exportDomainDot(domain));
  }
});
