import * as vscode from 'vscode';
import { getConfig } from './config';
import { createConfettiTrigger } from './confetti-trigger';

const OUTPUT_CHANNEL_NAME = 'VS Confetti';

export function activate(context: vscode.ExtensionContext): void {
    const outputChannel = vscode.window.createOutputChannel(OUTPUT_CHANNEL_NAME);
    outputChannel.appendLine('VS Confetti activated! 🎉');

    const confettiTrigger = createConfettiTrigger(outputChannel);

    // Listen for task process completion (tasks.json / build tasks)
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
    const terminalListener = vscode.window.onDidEndTerminalShellExecution((event) => {
        const exitCode = event.exitCode;

        outputChannel.appendLine(`Terminal command ended with exit code: ${exitCode}`);

        if (exitCode === 0) {
            const config = getConfig();
            if (config.enableTerminalDetection) {
                confettiTrigger.trigger(config, 'terminal command');
            }
        }
    });

    context.subscriptions.push(outputChannel, taskListener, terminalListener);
    outputChannel.appendLine('Listening for task completions and terminal commands...');
}

export function deactivate(): void {
    // Cleanup handled by context.subscriptions
}
