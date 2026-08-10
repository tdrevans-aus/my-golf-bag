#!/bin/zsh
set -euo pipefail

KEYCHAIN="$HOME/Library/Keychains/login.keychain-db"
DEVICE_UDID="00008020-000270312193802E"

echo "This unlocks your login keychain for codesign, then installs on Tim's iPad."
echo "Use your Mac login password (same one that unlocks Keychain Access)."
echo ""
read -s "PASS?Mac password: "
echo ""

security unlock-keychain -p "$PASS" "$KEYCHAIN"
security set-key-partition-list -S apple-tool:,apple:,codesign: -s -k "$PASS" "$KEYCHAIN"

export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && . "$NVM_DIR/nvm.sh"
eval "$(/Users/timevans/.local/bin/mise activate zsh)"

cd "$(dirname "$0")/.."
npx expo run:ios --device "$DEVICE_UDID"
