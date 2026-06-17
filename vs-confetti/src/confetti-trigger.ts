import { exec } from 'child_process';
import * as fs from 'fs';
import * as vscode from 'vscode';
import { ConfettiConfig } from './config';

const OUTPUT_CHANNEL_NAME = 'VS Confetti';
const SUCCESS_MESSAGE = '🎉 Build succeeded! Confetti!';
const SCRIPT_NOT_FOUND_MESSAGE = 'VS Confetti: Script not found at';
const SCRIPT_NOT_EXECUTABLE_MESSAGE = 'VS Confetti: Script is not executable at';
const EXEC_ERROR_MESSAGE = 'VS Confetti: Error executing script';

/**
 * Creates and returns a confetti trigger controller.
 * Handles cooldown logic, script validation, and execution.
 * Immutable — returns a new object, never mutates state externally.
 */
export function createConfettiTrigger(outputChannel: vscode.OutputChannel) {
    let lastTriggerTime = 0;

    /**
     * Checks if the cooldown period has elapsed since last trigger.
     */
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

    /**
     * Executes the confetti shell script.
     */
    function executeScript(scriptPath: string): void {
        exec(`bash "${scriptPath}"`, (error, stdout, stderr) => {
            if (error) {
                outputChannel.appendLine(`${EXEC_ERROR_MESSAGE}: ${error.message}`);
                return;
            }
            if (stdout) {
                outputChannel.appendLine(`stdout: ${stdout}`);
            }
            if (stderr) {
                outputChannel.appendLine(`stderr: ${stderr}`);
            }
        });
    }

    /**
     * Main trigger function. Call this when a task/command succeeds.
     * Checks enabled state, cooldown, validates script, and executes.
     */
    function trigger(config: ConfettiConfig, source: string): void {
        if (!config.enabled) {
            outputChannel.appendLine('VS Confetti is disabled — skipping');
            return;
        }

        if (isCooldownActive(config.cooldownMs)) {
            outputChannel.appendLine('VS Confetti: cooldown active — skipping');
            return;
        }

        const validation = validateScript(config.scriptPath);
        if (!validation.valid) {
            outputChannel.appendLine(validation.error ?? 'Unknown validation error');
            vscode.window.showWarningMessage(validation.error ?? 'VS Confetti: script validation failed');
            return;
        }

        outputChannel.appendLine(`🎉 Triggering confetti! (source: ${source})`);
        lastTriggerTime = Date.now();
        executeScript(config.scriptPath);

        if (config.showNotification) {
            vscode.window.showInformationMessage(SUCCESS_MESSAGE);
        }
    }

    return Object.freeze({ trigger });
}

export type ConfettiTrigger = ReturnType<typeof createConfettiTrigger>;
