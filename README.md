# NexusClaw Accessible Enterprise Ontology (`72` Objects x `26` Roles x `161` Templates)

[![CI](https://github.com/NexusClawHQ/nexusclaw-enterprise-ontology/actions/workflows/ci.yml/badge.svg)](https://github.com/NexusClawHQ/nexusclaw-enterprise-ontology/actions/workflows/ci.yml)
[![License: Apache-2.0](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](LICENSE)

**NexusClaw** is an **AI-Native Enterprise Organizational Operating System** built to remove the coordination bottlenecks where human-relay queues, IM chat context evaporation, multi-tier approval delays, silent cloud data warehouses, and staff-turnover amnesia limit end-to-end organizational speed. This standalone Apache-2.0 repository packages the **NexusClaw Accessible Enterprise Ontology** — **`72` structured Business Objects (Nouns)**, **`26` Role-Bound Digital Workforce Contracts (Verbs)**, and **`161` Industry Workflow Templates** — alongside a zero-dependency **HOTL (Human-on-the-Loop)** state-machine CLI/SDK in Node.js 24 (`node:sqlite`) and an independent Python 3 stdlib validator.

> **Applicability Boundary (Read First)**: If you lead a small team with **fewer than `25` staff**, operate a flat single-team workflow, or need a **`1-2` week proof-of-concept (POC)**, lightweight builders such as **Dify, Coze, or n8n** are faster to deploy and simpler to maintain. NexusClaw is built specifically for mid-market and growing enterprises (`>25` staff, typically `100` to `5,000+`) where ERP, CRM, MES, WMS, Cloud DW, and IM already exist, yet human teams remain trapped as manual swivel-chair relays between them.

> **Methodology and Evidence Discipline**: Architectural workflow loops in this ontology are grounded in desensitized enterprise topologies from a **Leading Custom Home Furnishing Enterprise** and a **Leading Medical Device Enterprise**, without disclosing real client identities or fabricating confidential client ROI claims. All baseline-versus-HOTL workflow hours inside `schemas/industry-templates-161.json` and referenced `FLG-21`/`FLG-22`/`FLG-23` metrics are explicitly labeled **synthetic reproducible estimates**.

---

## Core Architectural Thesis: Accessible Ontology and System of Action (SoA)

Standalone employee copilots create the **MIT/DORA Personal Copilot Coordination Paradox**: individual workers draft content faster, yet end-to-end quote, order, approval, and reporting cycles stall because unverified drafts pile into unchanged human queues and context vanishes inside chat threads. Global AI-native operating patterns (**Klarna**, **Ramp**, **Sierra**) and **Palantir's** System of Action (SoA) ontology point to the structural answer: moving from personal chat assistants to an **object-centric organizational operating loop**.

Instead of multi-million-dollar forward-deployed custom builds, NexusClaw packages an **Accessible Ontology** as a non-invasive overlay over existing ERP/CRM/DW/IM investments — filling the execution whitespace between collaboration platforms (**Feishu**, **DingTalk**) and Systems of Record (**Weaver**, **Kingdee**):

- **`72` Business Objects (`OBJ-01`..`OBJ-72`) = Nouns**: Versioned cross-department entities spanning `9` domains (`8` objects per domain, `312` directed links forming `1` fully connected enterprise graph).
- **`26` Role-Bound Digital Workforce Contracts (`DW-01`..`DW-26`) = Verbs**: Scoped autonomous workers executing routine transitions 24x7 within deterministic HOTL green-lane rules (`88.62%` average target green-lane autonomy).
- **`161` Industry Workflow Templates (`TPL-001`..`TPL-161`) = Playbooks**: Concrete end-to-end loops across `10` industry verticals achieving `72/72` object coverage and `26/26` role coverage.
- **Controllable Trust Foundation (`<= 15%` Supporting Enabler)**: Multi-region RBAC isolation, deterministic pre-write rollback tokens (`RBK-*`), SHA-256 lineage chains in `node:sqlite`, and hard-coded irreducible human-judgment gates exist to give CEOs and CIOs operational confidence to run HOTL autonomous workflows safely.

---

## Ontology Inventory Across `9` Enterprise Domains

Every domain defines exactly `8` Business Objects with `>= 4` lifecycle states, reciprocal role ownership, external SoR connectors, machine-evaluable green-lane policies, and `>= 2` structured exception triggers.

| Domain Key | Operational Scope | Object Range | Representative Business Objects | External SoRs Overlaid |
| :--- | :--- | :--- | :--- | :--- |
| `customer_lead` | Customer and Lead Capture | `OBJ-01`..`OBJ-08` | `StoreLead`, `FloorplanRequirement`, `RegionalDistributor`, `CustomerPreferenceGraph` | `CRM`, `IM`, `POS`, `CloudDW` |
| `design_solution` | Design, Engineering and Solution Architecture | `OBJ-09`..`OBJ-16` | `FloorplanFirstMatch`, `VrDesignProposal`, `CadBomSpec`, `EngineeringChangeNotice` | `CAD/VR`, `PLM`, `ERP`, `QMS` |
| `commercial_order` | Commercial Quoting and Order Lifecycle | `OBJ-17`..`OBJ-24` | `StandardSalesOrder`, `NonStandardDiscountRequest`, `ContractRedlineVersion`, `DealDeskApprovalTicket` | `ERP`, `CRM`, `CLM`, `CPQ` |
| `fulfillment_supply` | Fulfillment, Factory and Supply Chain | `OBJ-25`..`OBJ-32` | `FactoryWorkOrder`, `MaterialShortageAlert`, `ColdChainShipmentBatch`, `InstallationDispatchTask` | `ERP`, `MES`, `WMS`, `TMS`, `FSM` |
| `field_aftersales` | Field Service and After-Sales Resolution | `OBJ-33`..`OBJ-40` | `RemoteVideoTriageSession`, `InstallationAcceptanceRecord`, `WarrantyClaimObject`, `EquipmentFailureGraph` | `VideoSupport`, `FSM`, `ERP`, `CRM` |
| `finance_dealdesk` | Finance, Credit and Deal-Desk Operations | `OBJ-41`..`OBJ-48` | `CreditLimitEvaluation`, `InvoiceReconciliationRecord`, `MarginVarianceAlert`, `CommissionSettlementLedger` | `ERP`, `BillingEngine`, `FP&A`, `TaxEngine` |
| `regional_bi_action` | Regional BI and Commercial Intelligence | `OBJ-49`..`OBJ-56` | `RegionalSalesDiagnosis`, `StoreConversionAnomaly`, `FieldRepDailyActionBrief`, `ExecutiveVelocityScorecard` | `CloudDW`, `CRM`, `DMS`, `IM` |
| `org_rules_governance` | Organizational Rules, HOTL and Governance Spine | `OBJ-57`..`OBJ-64` | `HotlGreenLanePolicy`, `MultiRegionRbacScope`, `PreWriteRollbackSnapshot`, `IrreducibleHumanJudgmentGate` | `PolicyRegistry`, `IAM`, `ObjectLedger`, `HRIS` |
| `partner_channel_ops` | Partner, Dealer and Cross-Border Channel Ops | `OBJ-65`..`OBJ-72` | `DealerOnboardingDossier`, `StoreLaunchReadinessCheck`, `CrossBorderListingSync`, `ComplianceCertificateExpiry` | `DMS`, `PIM`, `EcommercePlatform`, `LMS` |

---

## Quick Start CLI Examples (Zero External Dependencies)

No `npm install` or `pip install` is required. Both runtimes use standard libraries exclusively (Node.js 22+/24 built-ins and Python 3 stdlib).

```bash
# 1. Validate 72 objects x 26 roles x 161 templates (0 dangling refs, connected graph, 0 CJK)
node ./bin/nexusclaw-ontology.mjs validate

# 2. View domain and vertical distribution statistics
node ./bin/nexusclaw-ontology.mjs stats

# 3. Inspect any Business Object, Digital Workforce Role, or Industry Template
node ./bin/nexusclaw-ontology.mjs inspect --object OBJ-01
node ./bin/nexusclaw-ontology.mjs inspect --role DW-04
node ./bin/nexusclaw-ontology.mjs inspect --template TPL-019

# 4. Simulate deterministic HOTL state transitions (with pre-write rollback tokens & node:sqlite SHA-256 lineage)
node ./bin/nexusclaw-ontology.mjs simulate-hotl --scenario custom-home
node ./bin/nexusclaw-ontology.mjs simulate-hotl --scenario medical-bi
node ./bin/nexusclaw-ontology.mjs simulate-hotl --scenario ecn-change

# 5. Export valid Mermaid flowchart for any of the 9 enterprise domains
node ./bin/nexusclaw-ontology.mjs export-mermaid --domain customer_lead

# 6. Save a domain or the entire object graph as Graphviz DOT
node ./bin/nexusclaw-ontology.mjs export-dot --domain customer_lead > customer.dot
node ./bin/nexusclaw-ontology.mjs export-dot --domain all > ontology.dot

# 7. Run full dual-runtime verification (Node.js 24 + Python 3.12 stdlib)
npm run all
```

`export-dot` emits business objects and their directed links, not role ownership.
A domain includes labels for any external targets, but only links originating
in that domain. Use `--domain all` for all 72 objects and 312 links.
Graphviz is optional: if installed, `dot -Tsvg ontology.dot -o ontology.svg`
renders the result.

### Programmatic Node.js ESM SDK Usage

```js
import { evaluateTransition } from './src/hotl-runner.mjs';

// 1. Within-policy HOTL green-lane write -> deterministic rollback token + SHA-256 lineage hash
const greenLane = evaluateTransition('OBJ-01', 'DW-01', 'capture_lead', {
  fromState: 'captured',
  toState: 'qualified',
  actorRegion: 'east_cn',
  targetRegion: 'east_cn',
  confidenceScore: 0.94
});
// => verdict: "HOTL_GREEN_LANE_EXECUTE", rollbackToken: "RBK-OBJ-01-..."

// 2. Policy threshold breach -> exception-only HITL escalation with structured executive dossier
const escalated = evaluateTransition('OBJ-18', 'DW-09', 'evaluate_discount_request', {
  fromState: 'submitted',
  toState: 'pending_exception_review',
  discountPct: 24
});
// => verdict: "EXCEPTION_HITL_ESCALATE", escalatedTo: "vp_commercial"

// 3. Cross-region RBAC boundary probe -> deterministic role denial
const denied = evaluateTransition('OBJ-49', 'DW-04', 'synthesize_regional_diagnosis', {
  actorRegion: 'east_cn',
  targetRegion: 'north_cn'
});
// => verdict: "DENY_ROLE_BOUNDARY", reasonCode: "cross_region_rbac_violation"
```

### Independent Python 3 Stdlib Validator

```bash
python3 python/ontology_validator.py --json
python3 -m unittest discover -s python -v
```

---

## Explicit Irreducible Human-Judgment Boundaries

Every role contract (`DW-01`..`DW-26`) and governance gate (`OBJ-64`) enforces five decision classes that digital employees prepare verified dossiers for, but **never** close autonomously:

1. **Strategic Pricing and Margin Exceptions** (`vp_commercial` / `chief_financial_officer`)
2. **Novel Legal, Regulatory and Liability Clauses** (`general_legal_counsel` / `vp_regulatory_compliance`)
3. **High-Emotion Customer De-Escalation** (`customer_director`)
4. **Cross-BU Resource and Allocation Trade-Offs** (`chief_operating_officer` / `chief_executive_officer`)
5. **Tacit Executive Relationship Trust** (`territory_sales_vp` / `executive_sponsor`)

---

## Repository Structure

```text
nexusclaw-enterprise-ontology/
├── package.json
├── README.md
├── LICENSE                                  # Apache-2.0
├── SECURITY.md / CONTRIBUTING.md / CODE_OF_CONDUCT.md / CHANGELOG.md
├── .github/workflows/ci.yml                 # ubuntu-latest + macos-latest (Node 24 + Python 3.12)
├── schemas/
│   ├── objects-72.json                      # 72 Business Objects across 9 domains (Pure-EN, 0 CJK)
│   ├── roles-26.json                        # 26 Role-Bound Digital Workforce Contracts (Pure-EN, 0 CJK)
│   └── industry-templates-161.json          # 161 Industry Workflow Templates across 10 verticals
├── src/
│   ├── ontology-validator.mjs               # Zero-dep schema, graph & referential integrity validator
│   └── hotl-runner.mjs                      # Deterministic HOTL state machine + SHA-256 lineage + node:sqlite
├── bin/
│   └── nexusclaw-ontology.mjs               # Zero-dep CLI (validate, stats, inspect, simulate-hotl, export-mermaid, export-dot)
├── python/
│   ├── ontology_validator.py                # Independent Python 3 stdlib validator & HOTL evaluator
│   └── test_ontology_validator.py           # 16 Python unittest verification cases
├── docs/
│   └── accessible-ontology-guide-en.md      # Deep Accessible Ontology architecture guide (Pure-EN)
└── test/
    └── ontology-engine.test.mjs             # 38 Node.js test & compliance assertions
```

## Ecosystem Links

- **Live Ontology Explorer & Portal**: [https://nexusclawhq.github.io/ontology/](https://nexusclawhq.github.io/ontology/)
- **Pure Org-OS Portal**: [https://nexusclawhq.github.io/](https://nexusclawhq.github.io/)
- **Unified Organizational Velocity Benchmarks (`FLG-21` / `FLG-22` / `FLG-23`)**: [https://github.com/NexusClawHQ/nexusclaw-org-flow-benchmark](https://github.com/NexusClawHQ/nexusclaw-org-flow-benchmark)
- **Official Product Site**: [https://nexusclaw.cn](https://nexusclaw.cn)

## License

Apache License 2.0 (`Apache-2.0`).
