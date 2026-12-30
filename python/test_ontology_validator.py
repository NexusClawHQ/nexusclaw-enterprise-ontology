"""Comprehensive Python 3 stdlib unittest suite for NexusClaw Enterprise Ontology."""

from __future__ import annotations

import json
from pathlib import Path
import re
import subprocess
import sys
import tempfile
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parent))
import ontology_validator as ov

CJK_RE = re.compile(r"[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]")


class TestOntologyValidator(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        cls.report = ov.validate_ontology()
        cls.loaded = ov.load_ontology_schemas()

    def test_01_full_validation_passes_with_zero_errors(self) -> None:
        self.assertTrue(self.report["valid"], f"Validation failed: {self.report['errors']}")
        self.assertEqual(len(self.report["errors"]), 0)

    def test_02_exact_72_objects_across_9_balanced_domains(self) -> None:
        s = self.report["summary"]
        self.assertEqual(s["objectsCount"], 72)
        self.assertEqual(s["domainsCount"], 9)
        for dom in ov.EXPECTED_DOMAINS:
            self.assertEqual(s["domainBreakdown"][dom], 8, f"Domain {dom} expected 8 objects")

    def test_03_exact_26_roles_with_realistic_autonomy_targets(self) -> None:
        roles = self.loaded["roles_doc"]["roles"]
        self.assertEqual(len(roles), 26)
        self.assertGreaterEqual(self.report["summary"]["avgRoleGreenLaneAutonomyPct"], 85.0)
        self.assertLessEqual(self.report["summary"]["avgRoleGreenLaneAutonomyPct"], 95.0)

    def test_04_exact_161_templates_across_10_verticals(self) -> None:
        s = self.report["summary"]
        self.assertEqual(s["templatesCount"], 161)
        self.assertEqual(s["verticalsCount"], 10)
        self.assertEqual(sum(s["verticalBreakdown"].values()), 161)

    def test_05_graph_is_single_connected_component(self) -> None:
        s = self.report["summary"]
        self.assertEqual(s["connectedObjectCount"], 72)
        self.assertEqual(s["connectedDomainCount"], 9)
        self.assertGreaterEqual(s["directedObjectLinks"], 200)

    def test_06_full_template_object_and_role_coverage(self) -> None:
        s = self.report["summary"]
        self.assertEqual(s["templateObjectCoverage"], "72/72")
        self.assertEqual(s["templateRoleCoverage"], "26/26")

    def test_07_every_object_has_required_hotl_and_exception_metadata(self) -> None:
        for obj in self.loaded["objects_doc"]["objects"]:
            self.assertGreaterEqual(len(obj["lifecycleStates"]), 4, obj["id"])
            self.assertGreaterEqual(len(obj["exceptionTriggers"]), 2, obj["id"])
            self.assertTrue(obj["hotlGreenLaneRule"]["ruleId"].startswith("GL-"), obj["id"])
            self.assertGreaterEqual(len(obj["externalSoRConnectors"]), 1, obj["id"])

    def test_08_reciprocal_ownership_between_objects_and_roles(self) -> None:
        obj_map = {o["id"]: o for o in self.loaded["objects_doc"]["objects"]}
        role_map = {r["id"]: r for r in self.loaded["roles_doc"]["roles"]}
        for obj in obj_map.values():
            for rid in obj["ownerRoles"]:
                self.assertIn(obj["id"], role_map[rid]["ownedObjects"])
        for role in role_map.values():
            for oid in role["ownedObjects"]:
                self.assertIn(role["id"], obj_map[oid]["ownerRoles"])

    def test_09_pure_en_schemas_and_python_files_contain_zero_cjk(self) -> None:
        root = Path(__file__).resolve().parent.parent
        files = [
            root / "schemas" / "objects-72.json",
            root / "schemas" / "roles-26.json",
            root / "schemas" / "industry-templates-161.json",
            root / "python" / "ontology_validator.py",
            root / "python" / "test_ontology_validator.py",
        ]
        for path in files:
            text = path.read_text(encoding="utf-8")
            self.assertIsNone(CJK_RE.search(text), f"Disallowed CJK found in {path.name}")

    def test_10_hotl_green_lane_execution_issues_rollback_token(self) -> None:
        res = ov.evaluate_transition(
            "OBJ-01",
            "DW-01",
            "capture_lead",
            {"fromState": "captured", "toState": "qualified", "actorRegion": "east_cn", "targetRegion": "east_cn", "confidenceScore": 0.92},
        )
        self.assertEqual(res["verdict"], "HOTL_GREEN_LANE_EXECUTE")
        self.assertTrue(res["rollbackToken"].startswith("RBK-OBJ-01-"))
        self.assertEqual(len(res["lineageHash"]), 64)

    def test_11_hotl_discount_exception_escalates_to_vp_commercial(self) -> None:
        res = ov.evaluate_transition(
            "OBJ-18",
            "DW-09",
            "evaluate_discount_request",
            {"fromState": "submitted", "toState": "pending_exception_review", "discountPct": 24},
        )
        self.assertEqual(res["verdict"], "EXCEPTION_HITL_ESCALATE")
        self.assertEqual(res["escalatedTo"], "vp_commercial")
        self.assertTrue(res["irreducibleHumanJudgment"])

    def test_12_hotl_ecn_blast_radius_escalates_to_vp_engineering(self) -> None:
        res = ov.evaluate_transition(
            "OBJ-15",
            "DW-08",
            "propagate_bom_revision",
            {"fromState": "impact_traced", "toState": "propagated", "affectedWorkOrders": 25},
        )
        self.assertEqual(res["verdict"], "EXCEPTION_HITL_ESCALATE")
        self.assertEqual(res["escalatedTo"], "vp_engineering")

    def test_13_hotl_denies_cross_region_rbac_probe(self) -> None:
        res = ov.evaluate_transition(
            "OBJ-49",
            "DW-04",
            "synthesize_regional_diagnosis",
            {"actorRegion": "east_cn", "targetRegion": "north_cn", "confidenceScore": 0.95},
        )
        self.assertEqual(res["verdict"], "DENY_ROLE_BOUNDARY")
        self.assertEqual(res["reasonCode"], "cross_region_rbac_violation")

    def test_14_hotl_denies_unauthorized_role_and_verb(self) -> None:
        res_role = ov.evaluate_transition("OBJ-25", "DW-11", "release_factory_work_order", {})
        self.assertEqual(res_role["verdict"], "DENY_ROLE_BOUNDARY")
        self.assertEqual(res_role["reasonCode"], "role_object_unauthorized")

        res_verb = ov.evaluate_transition("OBJ-25", "DW-12", "delete_entire_erp", {})
        self.assertEqual(res_verb["verdict"], "DENY_ROLE_BOUNDARY")
        self.assertEqual(res_verb["reasonCode"], "verb_not_permitted_for_role")

    def test_15_validator_catches_dangling_object_reference_in_temp_copy(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            tmp_dir = Path(tmp)
            objects_doc = json.loads(self.loaded["raw"]["objects"])
            objects_doc["objects"][0]["linkedObjects"].append("OBJ-99")
            (tmp_dir / "objects-72.json").write_text(json.dumps(objects_doc), encoding="utf-8")
            (tmp_dir / "roles-26.json").write_text(self.loaded["raw"]["roles"], encoding="utf-8")
            (tmp_dir / "industry-templates-161.json").write_text(self.loaded["raw"]["templates"], encoding="utf-8")

            bad_report = ov.validate_ontology(tmp_dir)
            self.assertFalse(bad_report["valid"])
            self.assertTrue(any("OBJ-99" in err for err in bad_report["errors"]))

    def test_16_cli_entrypoint_exits_zero_and_emits_valid_json(self) -> None:
        script = Path(__file__).resolve().parent / "ontology_validator.py"
        proc = subprocess.run(
            [sys.executable, str(script), "--json"],
            check=False,
            capture_output=True,
            text=True,
        )
        self.assertEqual(proc.returncode, 0, proc.stderr)
        payload = json.loads(proc.stdout)
        self.assertTrue(payload["valid"])
        self.assertEqual(payload["summary"]["objectsCount"], 72)
        self.assertEqual(payload["summary"]["rolesCount"], 26)
        self.assertEqual(payload["summary"]["templatesCount"], 161)


if __name__ == "__main__":
    unittest.main()
