---
name: graphify
description: Use the Graphify code knowledge graph to orient in this Charn1k repository, trace code relationships, and refresh the index.
---
# Graphify (local code index)

Official project: https://github.com/Graphify-Labs/graphify
Pinned tested CLI: graphifyy[sql]==0.9.132 (Python 3.11.5–3.14).

## Setup
If the CLI is unavailable, install into an isolated environment with `uv tool install "graphifyy[sql]==0.9.132"` (or an isolated venv). From the repository root run `python3 tools/graphify_refresh.py`. Do not install global hooks or use Graphify Cloud.

## Work
Use `graphify query "question"`, `graphify explain "symbol"`, `graphify path "A" "B"`, or `graphify callers "symbol"` to find relevant source. The graph is advisory, may omit nodes, and does not replace checking current source and running tests. Verify the source manifest against the checked-out revision. In the web repo, `graphify-inline/index-inline-*.js` refers to inline scripts in index.html, with identical line numbering. For Android, some Kotlin constructs are only partly extracted; use the compiler and actual files as authority. Refresh after completing a code block with the helper. Generated graphify-out files stay local; do not commit, publish, or upload them to external services. AST-only mode; document/media semantic processing or hosted integrations require separate explicit authorization.
