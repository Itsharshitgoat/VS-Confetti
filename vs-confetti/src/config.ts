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
