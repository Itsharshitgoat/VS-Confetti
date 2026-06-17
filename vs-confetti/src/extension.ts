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

    context.subscriptions.push(outputChannel, taskListener);
    outputChannel.appendLine('Listening for task completions...');
}

export function deactivate(): void {
    // Cleanup handled by context.subscriptions
}
