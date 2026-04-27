#!/usr/bin/env bash
set -euo pipefail

echo "Running lint before commit..."
npm run lint
