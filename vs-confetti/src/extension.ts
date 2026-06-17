import * as vscode from 'vscode';
import { getConfig } from './config';
import { createConfettiTrigger } from './confetti-trigger';

const OUTPUT_CHANNEL_NAME = 'VS Confetti';

/**
 * Called when the extension is activated.
 */
export function activate(context: vscode.ExtensionContext): void {
    const outputChannel = vscode.window.createOutputChannel(OUTPUT_CHANNEL_NAME);
    outputChannel.appendLine('VS Confetti activated! 🎉');

    const confettiTrigger = createConfettiTrigger(outputChannel);

    context.subscriptions.push(outputChannel);
    outputChannel.appendLine('Extension loaded, setting up listeners...');
}

/**
 * Called when the extension is deactivated.
 */
export function deactivate(): void {
    // Cleanup handled by context.subscriptions
}
