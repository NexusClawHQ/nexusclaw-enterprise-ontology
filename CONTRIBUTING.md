# Contributing to nexusclaw-enterprise-ontology

Thank you for contributing to `nexusclaw-enterprise-ontology`, part of the **NexusClaw AI-Native Enterprise Organizational Operating System** open-source ecosystem (`https://github.com/NexusClawHQ`).

## Core Engineering Principles

1. **Zero External Runtime Dependencies:** Keep runtime and test dependencies strictly at zero (Node.js 22+/24 built-ins such as `node:sqlite`, `node:test`, `node:crypto`, and Python 3 stdlib only).
2. **100% Synthetic and Reproducible Fixtures:** Never commit real customer names, confidential enterprise telemetry, production database dumps, or personal data. Use desensitized archetypes (`Leading Custom Home Furnishing Enterprise`, `Leading Medical Device Enterprise`) and deterministic PRNG seeds.
3. **Honest Boundaries:** Always preserve explicit applicability boundaries (teams with `<25` staff or `1-2` week POCs are better served by Dify, Coze, or n8n) and irreducible human-judgment escalation gates.
4. **Strict Pure-EN Repository Hygiene:** Every code file, schema, SVG chart, CI workflow, and documentation file in this standalone repository must remain Pure-EN (0 CJK characters) and pass XML/JSON/compliance verification.

## Local Verification

Run the standalone verification suite before opening a pull request:

```bash
npm run all
python3 -m unittest discover -s python -v
```

## Licensing

All contributions are licensed under the **Apache License 2.0** (`Apache-2.0`). By submitting a pull request, you agree to license your contribution under Apache-2.0.
