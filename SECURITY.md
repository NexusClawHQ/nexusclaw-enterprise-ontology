# Security Policy — nexusclaw-enterprise-ontology

NexusClaw's open-source Org-OS repositories use deterministic access checks, pre-write rollback tokens, and tamper-evident SHA-256 lineage ledgers as the controllable trust foundation enabling enterprises to run HOTL autonomous workflows safely.

## Supported Versions

| Component | Supported Version | Status |
| --- | --- | --- |
| `schemas/ (72 Objects x 26 Roles x 161 Templates)` | `1.0.x` | Supported |
| `src/hotl-runner.mjs & bin/nexusclaw-ontology.mjs` | `1.0.x` | Supported |
| `python/ontology_validator.py` | `1.0.x` | Supported |

## Reporting a Vulnerability

Please **do not** report security or trust-boundary vulnerabilities (such as cross-region RBAC escapes, lineage hash tampering bypasses, or rollback integrity defects) in public GitHub issues.

Report them confidentially via one of the following channels:

1. **GitHub Security Advisories:** Use this repository's private "Report a vulnerability" workflow.
2. **Email:** Send a report to `security@nexusclaw.cn` with subject prefix `[SECURITY][nexusclaw-enterprise-ontology]`.

### What to Include

- Affected file, schema, or simulation component and exact release tag or commit SHA.
- Minimal reproducible synthetic test vector demonstrating the bypass (never submit real customer PII or confidential operational records).
- Expected trust-boundary invariant versus observed behavior.
- Output of the local verification command (`npm run all`).

## Disclosure Timeline

- **Acknowledgment:** Within 2 business days.
- **Triage and Severity Classification:** Within 5 business days.
- **Patch and Regression Test:** Target 14 days for high-severity findings; confirmed defects receive permanent deterministic regression tests before public disclosure.
