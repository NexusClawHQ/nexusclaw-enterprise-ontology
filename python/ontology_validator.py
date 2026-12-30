"""Independent Python 3 stdlib validator and HOTL transition evaluator
for the NexusClaw Accessible Enterprise Ontology (72 Objects x 26 Roles x 161 Templates).
Zero external dependencies.
"""

from __future__ import annotations

import argparse
from collections import deque
import hashlib
import json
from pathlib import Path
import re
import sys
from typing import Any

CJK_PATTERN = re.compile(r"[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]")

EXPECTED_DOMAINS = (
    "customer_lead",
    "design_solution",
    "commercial_order",
    "fulfillment_supply",
    "field_aftersales",
    "finance_dealdesk",
    "regional_bi_action",
    "org_rules_governance",
    "partner_channel_ops",
)

EXPECTED_VERTICALS = (
    "custom_home_furnishings",
    "medical_device_healthcare",
    "discrete_manufacturing",
    "chain_retail_franchise",
    "cross_border_ecommerce",
    "b2b_enterprise_saas",
    "coldchain_logistics",
    "biopharma_ivd_channel",
    "consumer_brand_distribution",
    "wealth_advisory_services",
)

DEFAULT_SCHEMA_DIR = Path(__file__).resolve().parent.parent / "schemas"


def load_ontology_schemas(schema_dir: Path | str = DEFAULT_SCHEMA_DIR) -> dict[str, Any]:
    base = Path(schema_dir)
    objects_raw = (base / "objects-72.json").read_text(encoding="utf-8")
    roles_raw = (base / "roles-26.json").read_text(encoding="utf-8")
    templates_raw = (base / "industry-templates-161.json").read_text(encoding="utf-8")

    return {
        "raw": {
            "objects": objects_raw,
            "roles": roles_raw,
            "templates": templates_raw,
        },
        "objects_doc": json.loads(objects_raw),
        "roles_doc": json.loads(roles_raw),
        "templates_doc": json.loads(templates_raw),
    }


def _bfs_reachable(adj: dict[str, set[str]], start: str) -> set[str]:
    if start not in adj:
        return set()
    visited = {start}
    queue = deque([start])
    while queue:
        node = queue.popleft()
        for neighbor in adj.get(node, ()):
            if neighbor not in visited:
                visited.add(neighbor)
                queue.append(neighbor)
    return visited


def validate_ontology(schema_dir: Path | str = DEFAULT_SCHEMA_DIR) -> dict[str, Any]:
    errors: list[str] = []
    loaded = load_ontology_schemas(schema_dir)
    raw = loaded["raw"]
    objects = loaded["objects_doc"].get("objects", [])
    roles = loaded["roles_doc"].get("roles", [])
    templates = loaded["templates_doc"].get("templates", [])

    # 1. Pure-EN 0-CJK hygiene check
    for label, text in raw.items():
        if CJK_PATTERN.search(text):
            errors.append(f"Schema '{label}' contains disallowed CJK characters.")

    # 2. Exact cardinality checks
    if len(objects) != 72:
        errors.append(f"Expected exactly 72 business objects, found {len(objects)}.")
    if len(roles) != 26:
        errors.append(f"Expected exactly 26 digital workforce roles, found {len(roles)}.")
    if len(templates) != 161:
        errors.append(f"Expected exactly 161 industry templates, found {len(templates)}.")

    role_by_id: dict[str, dict[str, Any]] = {}
    object_by_id: dict[str, dict[str, Any]] = {}
    domain_counts: dict[str, int] = {d: 0 for d in EXPECTED_DOMAINS}

    # 3. Role schema validation
    for idx, role in enumerate(roles):
        expected_id = f"DW-{idx + 1:02d}"
        rid = role.get("id")
        if rid != expected_id:
            errors.append(f"Role index {idx} has id '{rid}', expected '{expected_id}'.")
        if rid in role_by_id:
            errors.append(f"Duplicate role id '{rid}'.")
        role_by_id[rid] = role

        for field in ("code", "name", "primaryDomain", "mission", "humanEscalationRole", "irreducibleHumanBoundary"):
            val = role.get(field)
            if not isinstance(val, str) or len(val.strip()) < 3:
                errors.append(f"Role '{rid}' missing valid '{field}'.")

        if role.get("primaryDomain") not in EXPECTED_DOMAINS:
            errors.append(f"Role '{rid}' has unknown primaryDomain '{role.get('primaryDomain')}'.")
        if not isinstance(role.get("ownedObjects"), list) or len(role["ownedObjects"]) < 1:
            errors.append(f"Role '{rid}' must own at least 1 object.")
        if not isinstance(role.get("readableObjects"), list):
            errors.append(f"Role '{rid}' must define readableObjects list.")
        if not isinstance(role.get("verbs"), list) or len(role["verbs"]) < 2:
            errors.append(f"Role '{rid}' must define at least 2 operational verbs.")
        autonomy = role.get("greenLaneAutonomyPctTarget")
        if not isinstance(autonomy, (int, float)) or not (50 <= autonomy <= 98):
            errors.append(f"Role '{rid}' greenLaneAutonomyPctTarget out of range [50, 98].")
        if role.get("regionScopeMode") not in ("scoped_region", "enterprise_global"):
            errors.append(f"Role '{rid}' has invalid regionScopeMode '{role.get('regionScopeMode')}'.")

    # 4. Object schema validation
    for idx, obj in enumerate(objects):
        expected_id = f"OBJ-{idx + 1:02d}"
        oid = obj.get("id")
        if oid != expected_id:
            errors.append(f"Object index {idx} has id '{oid}', expected '{expected_id}'.")
        if oid in object_by_id:
            errors.append(f"Duplicate object id '{oid}'.")
        object_by_id[oid] = obj

        dom = obj.get("domain")
        if dom not in domain_counts:
            errors.append(f"Object '{oid}' has unknown domain '{dom}'.")
        else:
            domain_counts[dom] += 1

        for field in ("name", "description", "eliminatedHumanGlue"):
            val = obj.get(field)
            if not isinstance(val, str) or len(val.strip()) < 4:
                errors.append(f"Object '{oid}' missing valid '{field}'.")

        if not isinstance(obj.get("lifecycleStates"), list) or len(obj["lifecycleStates"]) < 4:
            errors.append(f"Object '{oid}' must have >= 4 lifecycleStates.")
        if not isinstance(obj.get("ownerRoles"), list) or len(obj["ownerRoles"]) < 1:
            errors.append(f"Object '{oid}' must have >= 1 ownerRoles.")
        if not isinstance(obj.get("linkedObjects"), list) or len(obj["linkedObjects"]) < 1:
            errors.append(f"Object '{oid}' must have >= 1 linkedObjects.")
        if not isinstance(obj.get("externalSoRConnectors"), list) or len(obj["externalSoRConnectors"]) < 1:
            errors.append(f"Object '{oid}' must declare >= 1 externalSoRConnectors.")

        gl_rule = obj.get("hotlGreenLaneRule")
        if not isinstance(gl_rule, dict) or not gl_rule.get("ruleId") or len(str(gl_rule.get("summary", ""))) < 10:
            errors.append(f"Object '{oid}' missing valid hotlGreenLaneRule.")

        triggers = obj.get("exceptionTriggers")
        if not isinstance(triggers, list) or len(triggers) < 2:
            errors.append(f"Object '{oid}' must declare >= 2 exceptionTriggers.")
        else:
            for trig in triggers:
                if not trig.get("code") or not trig.get("condition") or not trig.get("escalationRole"):
                    errors.append(f"Object '{oid}' has incomplete exceptionTrigger.")

    # 5. Domain balance check (8 objects per domain)
    for dom, cnt in domain_counts.items():
        if cnt != 8:
            errors.append(f"Domain '{dom}' has {cnt} objects, expected 8.")

    # 6. Referential integrity & bidirectional ownership + graph construction
    undirected_adj: dict[str, set[str]] = {oid: set() for oid in object_by_id}
    domain_adj: dict[str, set[str]] = {d: set() for d in EXPECTED_DOMAINS}
    directed_edges = 0

    for obj in objects:
        oid = obj["id"]
        for rid in obj.get("ownerRoles", []):
            if rid not in role_by_id:
                errors.append(f"Object '{oid}' references unknown ownerRole '{rid}'.")
            elif oid not in role_by_id[rid].get("ownedObjects", []):
                errors.append(f"Bidirectional ownership mismatch: '{oid}' -> '{rid}'.")

        for target_id in obj.get("linkedObjects", []):
            if target_id == oid:
                errors.append(f"Object '{oid}' has self-link.")
            elif target_id not in object_by_id:
                errors.append(f"Object '{oid}' references unknown linkedObject '{target_id}'.")
            else:
                directed_edges += 1
                undirected_adj[oid].add(target_id)
                undirected_adj[target_id].add(oid)
                target_dom = object_by_id[target_id]["domain"]
                if target_dom != obj["domain"]:
                    domain_adj[obj["domain"]].add(target_dom)
                    domain_adj[target_dom].add(obj["domain"])

    for role in roles:
        rid = role["id"]
        for oid in role.get("ownedObjects", []):
            if oid not in object_by_id:
                errors.append(f"Role '{rid}' owns unknown object '{oid}'.")
            elif rid not in object_by_id[oid].get("ownerRoles", []):
                errors.append(f"Bidirectional ownership mismatch: '{rid}' -> '{oid}'.")
        for oid in role.get("readableObjects", []):
            if oid not in object_by_id:
                errors.append(f"Role '{rid}' reads unknown object '{oid}'.")

    reachable_objects = _bfs_reachable(undirected_adj, "OBJ-01")
    if len(reachable_objects) != len(objects):
        missing = sorted(set(object_by_id.keys()) - reachable_objects)
        errors.append(f"Object graph disconnected; unreachable objects: {', '.join(missing)}.")

    reachable_domains = _bfs_reachable(domain_adj, EXPECTED_DOMAINS[0])
    if len(reachable_domains) != len(EXPECTED_DOMAINS):
        errors.append(f"Cross-domain graph connects only {len(reachable_domains)}/{len(EXPECTED_DOMAINS)} domains.")

    # 7. Validate 161 industry templates & coverage
    vertical_counts: dict[str, int] = {}
    covered_objects: set[str] = set()
    covered_roles: set[str] = set()
    seen_names: set[str] = set()

    for idx, tpl in enumerate(templates):
        expected_id = f"TPL-{idx + 1:03d}"
        tid = tpl.get("id")
        if tid != expected_id:
            errors.append(f"Template index {idx} has id '{tid}', expected '{expected_id}'.")
        tname = tpl.get("name", "")
        if tname in seen_names:
            errors.append(f"Duplicate template name '{tname}'.")
        seen_names.add(tname)

        vert = tpl.get("vertical")
        if vert not in EXPECTED_VERTICALS:
            errors.append(f"Template '{tid}' has unknown vertical '{vert}'.")
        else:
            vertical_counts[vert] = vertical_counts.get(vert, 0) + 1

        obj_ids = tpl.get("objectIds", [])
        if not isinstance(obj_ids, list) or len(obj_ids) < 2:
            errors.append(f"Template '{tid}' must reference >= 2 objects.")
        for oid in obj_ids:
            if oid not in object_by_id:
                errors.append(f"Template '{tid}' references unknown objectId '{oid}'.")
            else:
                covered_objects.add(oid)

        role_ids = tpl.get("roleIds", [])
        if not isinstance(role_ids, list) or len(role_ids) < 1:
            errors.append(f"Template '{tid}' must reference >= 1 role.")
        for rid in role_ids:
            if rid not in role_by_id:
                errors.append(f"Template '{tid}' references unknown roleId '{rid}'.")
            else:
                covered_roles.add(rid)

        base_h = tpl.get("baselineHumanRelayHours")
        hotl_h = tpl.get("targetHotlHours")
        if not isinstance(base_h, (int, float)) or base_h <= 0:
            errors.append(f"Template '{tid}' invalid baselineHumanRelayHours.")
        if not isinstance(hotl_h, (int, float)) or hotl_h <= 0:
            errors.append(f"Template '{tid}' invalid targetHotlHours.")
        if isinstance(base_h, (int, float)) and isinstance(hotl_h, (int, float)) and hotl_h >= base_h:
            errors.append(f"Template '{tid}' targetHotlHours must be < baselineHumanRelayHours.")

        if not isinstance(tpl.get("primaryHumanBottleneckEliminated"), str) or len(tpl["primaryHumanBottleneckEliminated"].strip()) < 10:
            errors.append(f"Template '{tid}' missing primaryHumanBottleneckEliminated.")
        if not isinstance(tpl.get("irreducibleHumanGate"), str) or len(tpl["irreducibleHumanGate"].strip()) < 10:
            errors.append(f"Template '{tid}' missing irreducibleHumanGate.")

    if len(vertical_counts) != len(EXPECTED_VERTICALS):
        errors.append(f"Expected 10 industry verticals, found {len(vertical_counts)}.")

    uncovered_objects = sorted(set(object_by_id.keys()) - covered_objects)
    uncovered_roles = sorted(set(role_by_id.keys()) - covered_roles)
    if uncovered_objects:
        errors.append(f"Uncovered objects in templates: {', '.join(uncovered_objects)}.")
    if uncovered_roles:
        errors.append(f"Uncovered roles in templates: {', '.join(uncovered_roles)}.")

    avg_autonomy = round(sum(r["greenLaneAutonomyPctTarget"] for r in roles) / len(roles), 2) if roles else 0.0
    mean_base = round(sum(t["baselineHumanRelayHours"] for t in templates) / len(templates), 2) if templates else 0.0
    mean_hotl = round(sum(t["targetHotlHours"] for t in templates) / len(templates), 2) if templates else 0.0

    return {
        "valid": len(errors) == 0,
        "errors": errors,
        "summary": {
            "objectsCount": len(objects),
            "rolesCount": len(roles),
            "templatesCount": len(templates),
            "domainsCount": len(domain_counts),
            "verticalsCount": len(vertical_counts),
            "directedObjectLinks": directed_edges,
            "connectedObjectCount": len(reachable_objects),
            "connectedDomainCount": len(reachable_domains),
            "templateObjectCoverage": f"{len(covered_objects)}/{len(objects)}",
            "templateRoleCoverage": f"{len(covered_roles)}/{len(roles)}",
            "avgRoleGreenLaneAutonomyPct": avg_autonomy,
            "syntheticMeanBaselineRelayHours": mean_base,
            "syntheticMeanTargetHotlHours": mean_hotl,
            "domainBreakdown": domain_counts,
            "verticalBreakdown": vertical_counts,
        },
    }


def evaluate_transition(
    object_id: str,
    role_id: str,
    action: str,
    payload: dict[str, Any] | None = None,
    schema_dir: Path | str = DEFAULT_SCHEMA_DIR,
) -> dict[str, Any]:
    """Deterministic Python HOTL state-machine evaluator mirroring Node.js hotl-runner.mjs."""
    payload = payload or {}
    loaded = load_ontology_schemas(schema_dir)
    objects = {o["id"]: o for o in loaded["objects_doc"]["objects"]}
    roles = {r["id"]: r for r in loaded["roles_doc"]["roles"]}

    obj = objects.get(object_id)
    role = roles.get(role_id)

    def digest(data: dict[str, Any]) -> str:
        canonical = json.dumps(data, sort_keys=True, separators=(",", ":"))
        return hashlib.sha256(canonical.encode("utf-8")).hexdigest()

    if obj is None:
        return {"verdict": "DENY_ROLE_BOUNDARY", "reasonCode": "unknown_business_object", "objectId": object_id, "roleId": role_id}
    if role is None:
        return {"verdict": "DENY_ROLE_BOUNDARY", "reasonCode": "unknown_digital_role", "objectId": object_id, "roleId": role_id}
    if role_id not in obj["ownerRoles"]:
        return {"verdict": "DENY_ROLE_BOUNDARY", "reasonCode": "role_object_unauthorized", "objectId": object_id, "roleId": role_id}
    if action not in role["verbs"]:
        return {"verdict": "DENY_ROLE_BOUNDARY", "reasonCode": "verb_not_permitted_for_role", "objectId": object_id, "roleId": role_id}

    thresholds = obj.get("hotlGreenLaneRule", {}).get("thresholds", {})
    enforces_region = role["regionScopeMode"] == "scoped_region" or bool(thresholds.get("requiresRegionMatch"))
    if enforces_region and payload.get("actorRegion") and payload.get("targetRegion") and payload["actorRegion"] != payload["targetRegion"]:
        return {"verdict": "DENY_ROLE_BOUNDARY", "reasonCode": "cross_region_rbac_violation", "objectId": object_id, "roleId": role_id}

    from_state = payload.get("fromState", obj["lifecycleStates"][0])
    to_state = payload.get("toState", obj["lifecycleStates"][1])
    if from_state not in obj["lifecycleStates"] or to_state not in obj["lifecycleStates"]:
        return {"verdict": "DENY_ROLE_BOUNDARY", "reasonCode": "invalid_lifecycle_state", "objectId": object_id, "roleId": role_id}

    # Check exception triggers and thresholds
    flags = payload.get("exceptionFlags") or []
    triggers = obj.get("exceptionTriggers", [])
    if flags:
        flag = flags[0]
        matched = next((t for t in triggers if t["code"] == flag), None)
        return {
            "verdict": "EXCEPTION_HITL_ESCALATE",
            "reasonCode": flag,
            "escalatedTo": matched["escalationRole"] if matched else role["humanEscalationRole"],
            "irreducibleHumanJudgment": bool(matched["irreducibleHumanJudgment"]) if matched else True,
            "lineageHash": digest({"verdict": "EXCEPTION_HITL_ESCALATE", "objectId": object_id, "roleId": role_id, "flag": flag}),
        }

    if "maxDiscountPct" in thresholds and isinstance(payload.get("discountPct"), (int, float)):
        if payload["discountPct"] > thresholds["maxDiscountPct"]:
            return {
                "verdict": "EXCEPTION_HITL_ESCALATE",
                "reasonCode": triggers[0]["code"],
                "escalatedTo": triggers[0]["escalationRole"],
                "irreducibleHumanJudgment": True,
                "lineageHash": digest({"verdict": "EXCEPTION_HITL_ESCALATE", "objectId": object_id, "discountPct": payload["discountPct"]}),
            }

    if "maxAutoAffectedOrders" in thresholds and isinstance(payload.get("affectedWorkOrders"), (int, float)):
        if payload["affectedWorkOrders"] > thresholds["maxAutoAffectedOrders"]:
            return {
                "verdict": "EXCEPTION_HITL_ESCALATE",
                "reasonCode": triggers[0]["code"],
                "escalatedTo": triggers[0]["escalationRole"],
                "irreducibleHumanJudgment": True,
                "lineageHash": digest({"verdict": "EXCEPTION_HITL_ESCALATE", "objectId": object_id, "affectedWorkOrders": payload["affectedWorkOrders"]}),
            }

    if "minConfidenceScore" in thresholds and isinstance(payload.get("confidenceScore"), (int, float)):
        if payload["confidenceScore"] < thresholds["minConfidenceScore"]:
            return {
                "verdict": "EXCEPTION_HITL_ESCALATE",
                "reasonCode": triggers[0]["code"],
                "escalatedTo": triggers[0]["escalationRole"],
                "irreducibleHumanJudgment": bool(triggers[0]["irreducibleHumanJudgment"]),
                "lineageHash": digest({"verdict": "EXCEPTION_HITL_ESCALATE", "objectId": object_id, "confidenceScore": payload["confidenceScore"]}),
            }

    rbk_token = f"RBK-{object_id}-{digest({'objectId': object_id, 'from': from_state, 'to': to_state, 'role': role_id})[:12].upper()}"
    return {
        "verdict": "HOTL_GREEN_LANE_EXECUTE",
        "reasonCode": "within_hotl_green_lane",
        "rollbackToken": rbk_token,
        "escalatedTo": None,
        "lineageHash": digest({"verdict": "HOTL_GREEN_LANE_EXECUTE", "objectId": object_id, "roleId": role_id, "action": action, "rollback": rbk_token}),
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Validate the NexusClaw 72x26x161 Accessible Enterprise Ontology.")
    parser.add_argument("--schema-dir", default=str(DEFAULT_SCHEMA_DIR), help="Path to schemas directory")
    parser.add_argument("--json", action="store_true", help="Emit JSON output")
    args = parser.parse_args(argv)

    report = validate_ontology(args.schema_dir)
    if args.json:
        print(json.dumps(report, indent=2))
    else:
        status = "PASS" if report["valid"] else "FAIL"
        s = report["summary"]
        print(f"[Python Ontology Validator] Status: {status}")
        print(f"  Objects:   {s['objectsCount']} across {s['domainsCount']} domains ({s['connectedObjectCount']}/{s['objectsCount']} connected)")
        print(f"  Roles:     {s['rolesCount']} contracts (avg autonomy target: {s['avgRoleGreenLaneAutonomyPct']}%)")
        print(f"  Templates: {s['templatesCount']} across {s['verticalsCount']} verticals (coverage objects={s['templateObjectCoverage']}, roles={s['templateRoleCoverage']})")
        print(f"  Errors:    {len(report['errors'])}")
        for err in report["errors"]:
            print(f"  - ERROR: {err}", file=sys.stderr)
    return 0 if report["valid"] else 1


if __name__ == "__main__":
    raise SystemExit(main())
