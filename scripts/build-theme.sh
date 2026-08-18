#!/usr/bin/env bash
set -euo pipefail

REPO_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
DIST_DIR="$REPO_DIR/dist"
OUTPUT_FILE="$DIST_DIR/arrayst-memory-journal.zip"

mkdir -p "$DIST_DIR"
cd "$REPO_DIR"
zip -q -r -FS "$OUTPUT_FILE" assets partials ./*.hbs package.json

echo "Built $OUTPUT_FILE"
