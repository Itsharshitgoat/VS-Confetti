# VS Confetti 🎉

> Automatic visual celebration when your code builds successfully

A VS Code extension that triggers **Raycast confetti animation** whenever a build task or terminal command completes successfully.

## The Idea

```
Your code compiles successfully
        ↓
VS Code detects success (exit code 0)
        ↓
Shell script runs
        ↓
Raycast opens confetti
        ↓
🎉 Visual celebration!
```

## Features

- 🔨 **Task Detection** — Triggers on successful VS Code build tasks
- 💻 **Terminal Detection** — Triggers on successful terminal commands
- 🧠 **Smart Filtering** — Only build/compile/run/test commands trigger confetti
- ⏱️ **Cooldown** — Prevents confetti spam
- ⚙️ **Configurable** — Full settings panel in VS Code

## Requirements

- macOS
- [Raycast](https://raycast.com) installed
- VS Code 1.93+

## Quick Start

```bash
git clone https://github.com/Itsharshitgoat/VS-Confetti.git
cd VS-Confetti
bash setup.sh
```

Then reload VS Code (`Cmd+Shift+P` → `Reload Window`) and start building!

## License

MIT
