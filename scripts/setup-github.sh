#!/usr/bin/env bash
# Run once per repo: saves the deploy secrets and variables in GitHub with the gh CLI.
# Values come from the arguments and are never written to the repo.
#
#   bash scripts/setup-github.sh --host 203.0.113.10
#   bash scripts/setup-github.sh --host 203.0.113.10 --api-url https://api.example.com/api/v1
#
# Options: --host <ip or name> (required)   --user <ssh user> (default: deploy)
#          --key <private key file> (default: ~/.ssh/ci_deploy)
#          --port <ssh port>                --api-url <url> (web and admin only)
#          --repo <owner/name> (default: this repo)
set -euo pipefail
host="" user="deploy" key="$HOME/.ssh/ci_deploy" port="" api_url="" repo=""
while [ $# -gt 0 ]; do
  [ $# -ge 2 ] || { echo "Missing value for $1" >&2; exit 1; }
  case "$1" in
    --host) host="$2" ;;
    --user) user="$2" ;;
    --key) key="$2" ;;
    --port) port="$2" ;;
    --api-url) api_url="$2" ;;
    --repo) repo="$2" ;;
    *) echo "Unknown option: $1" >&2; exit 1 ;;
  esac
  shift 2
done
[ -n "$host" ] || { echo "--host is required" >&2; exit 1; }
[ -f "$key" ] || { echo "Key file not found: $key" >&2; exit 1; }
repo="${repo:-$(gh repo view --json nameWithOwner -q .nameWithOwner)}"

gh secret set VPS_HOST -R "$repo" --body "$host"
gh secret set VPS_USER -R "$repo" --body "$user"
gh secret set VPS_SSH_KEY -R "$repo" < "$key"
if [ -n "$port" ]; then gh secret set VPS_PORT -R "$repo" --body "$port"; fi
if [ -n "$api_url" ]; then gh variable set NEXT_PUBLIC_API_URL -R "$repo" --body "$api_url"; fi
echo "Done: $repo"
