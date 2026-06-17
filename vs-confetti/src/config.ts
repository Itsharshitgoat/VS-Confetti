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
