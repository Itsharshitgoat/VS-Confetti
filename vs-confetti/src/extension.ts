import * as vscode from 'vscode';
import { getConfig } from './config';
import { createConfettiTrigger } from './confetti-trigger';
import { shouldTriggerConfetti } from './command-filter';

const OUTPUT_CHANNEL_NAME = 'VS Confetti';

/**
 * Called when the extension is activated.
 * Registers task completion and terminal shell execution listeners.
 */
export function activate(context: vscode.ExtensionContext): void {
    const outputChannel = vscode.window.createOutputChannel(OUTPUT_CHANNEL_NAME);
    outputChannel.appendLine('VS Confetti activated! 🎉');

    const confettiTrigger = createConfettiTrigger(outputChannel);

    // Listen for task process completion (tasks.json / build tasks)
    // Tasks are always considered intentional builds — no command filtering needed
    const taskListener = vscode.tasks.onDidEndTaskProcess((event) => {
        const taskName = event.execution.task.name;
        const exitCode = event.exitCode;

        outputChannel.appendLine(`Task '${taskName}' ended with exit code: ${exitCode}`);

        if (exitCode === 0) {
            const config = getConfig();
            confettiTrigger.trigger(config, `task: ${taskName}`);
        }
    });

    // Listen for terminal shell command completion (integrated terminal)
    // Requires VS Code 1.93+ with shell integration enabled
    // Filters out trivial commands — only build/compile/run/test triggers confetti
    const terminalListener = vscode.window.onDidEndTerminalShellExecution((event) => {
        const exitCode = event.exitCode;
        const config = getConfig();

        if (!config.enableTerminalDetection) {
            return;
        }

        if (exitCode !== 0) {
            return;
        }

        // Extract the command line from the shell execution event
        const commandLine = event.execution.commandLine?.value ?? '';

        if (!commandLine) {
            outputChannel.appendLine('Terminal command ended (no command line captured) — skipping');
            return;
        }

        // Filter: only trigger for real build/compile/run/test commands
        const filterResult = shouldTriggerConfetti(commandLine, config.ignoredCommands);

        if (!filterResult.allowed) {
            outputChannel.appendLine(`Skipped: "${commandLine}" (${filterResult.reason})`);
            return;
        }

        outputChannel.appendLine(`✅ Build command detected: "${commandLine}" (${filterResult.reason})`);
        confettiTrigger.trigger(config, `terminal: ${commandLine}`);
    });

    context.subscriptions.push(outputChannel, taskListener, terminalListener);

    outputChannel.appendLine('Listening for task completions and terminal build commands...');
    outputChannel.appendLine('Terminal filter: only build/compile/run/test commands trigger confetti');
}

/**
 * Called when the extension is deactivated.
 */
export function deactivate(): void {
    // Cleanup handled by context.subscriptions
}
