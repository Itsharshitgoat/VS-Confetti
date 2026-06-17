#!/bin/bash
# VS Confetti — One-command setup script
# Installs the confetti script and VS Code extension

set -e

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
EXTENSION_DIR="${SCRIPT_DIR}/vs-confetti"
SCRIPTS_DIR="${HOME}/scripts"
VSCODE_EXT_DIR="${HOME}/.vscode/extensions/vs-confetti"

echo "🎉 VS Confetti — Setup"
echo "======================="
echo ""

# Step 1: Install confetti.sh to ~/scripts/
echo "📁 Step 1: Installing confetti.sh to ${SCRIPTS_DIR}..."
mkdir -p "${SCRIPTS_DIR}"
cp "${SCRIPT_DIR}/confetti.sh" "${SCRIPTS_DIR}/confetti.sh"
chmod +x "${SCRIPTS_DIR}/confetti.sh"
echo "   ✅ confetti.sh installed and made executable"
echo ""

# Step 2: Install npm dependencies
echo "📦 Step 2: Installing extension dependencies..."
cd "${EXTENSION_DIR}"
npm install
echo "   ✅ Dependencies installed"
echo ""

# Step 3: Compile TypeScript
echo "🔨 Step 3: Compiling TypeScript..."
npm run compile
echo "   ✅ Extension compiled"
echo ""

# Step 4: Install extension to VS Code
echo "🔗 Step 4: Installing extension to VS Code..."
if [ -L "${VSCODE_EXT_DIR}" ]; then
    echo "   Removing existing symlink..."
    rm "${VSCODE_EXT_DIR}"
elif [ -d "${VSCODE_EXT_DIR}" ]; then
    echo "   Removing existing extension directory..."
    rm -rf "${VSCODE_EXT_DIR}"
fi
ln -s "${EXTENSION_DIR}" "${VSCODE_EXT_DIR}"
echo "   ✅ Extension symlinked to ${VSCODE_EXT_DIR}"
echo ""

# Done!
echo "======================="
echo "🎉 Setup complete!"
echo ""
echo "Next steps:"
echo "  1. Reload VS Code (Cmd+Shift+P → 'Reload Window')"
echo "  2. Run any VS Code Task (Terminal → Run Task)"
echo "  3. If exit code is 0 → 🎉 Confetti!"
echo ""
echo "Settings (VS Code → Settings → 'VS Confetti'):"
echo "  • vsConfetti.enabled — Master on/off"
echo "  • vsConfetti.cooldownMs — Prevent rapid-fire confetti"
echo "  • vsConfetti.showNotification — Show success message"
echo "  • vsConfetti.enableTerminalDetection — Also detect terminal commands"
echo ""
