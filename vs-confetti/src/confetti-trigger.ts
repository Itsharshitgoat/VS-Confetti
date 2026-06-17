import { exec } from 'child_process';
import * as fs from 'fs';
import * as vscode from 'vscode';
import { ConfettiConfig } from './config';

const OUTPUT_CHANNEL_NAME = 'VS Confetti';
const SUCCESS_MESSAGE = '🎉 Build succeeded! Confetti!';
const SCRIPT_NOT_FOUND_MESSAGE = 'VS Confetti: Script not found at';
const SCRIPT_NOT_EXECUTABLE_MESSAGE = 'VS Confetti: Script is not executable at';
const EXEC_ERROR_MESSAGE = 'VS Confetti: Error executing script';

export function createConfettiTrigger(outputChannel: vscode.OutputChannel) {
    let lastTriggerTime = 0;

    function isCooldownActive(cooldownMs: number): boolean {
        const now = Date.now();
        const elapsed = now - lastTriggerTime;
        return elapsed < cooldownMs;
    }

    /**
     * Validates that the script exists and is executable.
     */
    function validateScript(scriptPath: string): { valid: boolean; error?: string } {
        if (!fs.existsSync(scriptPath)) {
            return { valid: false, error: `${SCRIPT_NOT_FOUND_MESSAGE} ${scriptPath}` };
        }

        try {
            fs.accessSync(scriptPath, fs.constants.X_OK);
        } catch {
            return { valid: false, error: `${SCRIPT_NOT_EXECUTABLE_MESSAGE} ${scriptPath}` };
        }

        return { valid: true };
    }

    return Object.freeze({});
}

export type ConfettiTrigger = ReturnType<typeof createConfettiTrigger>;
