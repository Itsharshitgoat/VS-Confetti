import * as vscode from 'vscode';
import * as os from 'os';
import * as path from 'path';

const CONFIGURATION_SECTION = 'vsConfetti';

const DEFAULT_SCRIPT_PATH = '~/scripts/confetti.sh';
const DEFAULT_COOLDOWN_MS = 2000;

export interface ConfettiConfig {
    readonly enabled: boolean;
    readonly scriptPath: string;
    readonly cooldownMs: number;
    readonly showNotification: boolean;
    readonly enableTerminalDetection: boolean;
    readonly ignoredCommands: ReadonlyArray<string>;
}

/**
 * Resolves ~ to the user's home directory
 */
function resolveHomePath(filePath: string): string {
    if (filePath.startsWith('~/') || filePath === '~') {
        return path.join(os.homedir(), filePath.slice(1));
    }
    return filePath;
}

/**
 * Reads the VS Code configuration and returns a typed, immutable config object.
 * Always creates a fresh object — never mutates.
 */
export function getConfig(): ConfettiConfig {
    const config = vscode.workspace.getConfiguration(CONFIGURATION_SECTION);

    const rawScriptPath = config.get<string>('scriptPath', DEFAULT_SCRIPT_PATH);

    return Object.freeze({
        enabled: config.get<boolean>('enabled', true),
        scriptPath: resolveHomePath(rawScriptPath),
        cooldownMs: config.get<number>('cooldownMs', DEFAULT_COOLDOWN_MS),
        showNotification: config.get<boolean>('showNotification', false),
        enableTerminalDetection: config.get<boolean>('enableTerminalDetection', true),
        ignoredCommands: Object.freeze(config.get<string[]>('ignoredCommands', [])),
    });
}
