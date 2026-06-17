/**
 * Command filter for VS Confetti.
 * Only allows confetti for real build/compile/run/test commands.
 * Ignores trivial navigation, file management, and scaffolding commands.
 */

/**
 * Commands that should NEVER trigger confetti.
 * These are trivial, non-build commands.
 */
const IGNORED_COMMANDS: ReadonlyArray<string> = [
    // Navigation & file browsing
    'cd', 'ls', 'll', 'la', 'dir', 'pwd', 'tree', 'find', 'which', 'whereis',
    'pushd', 'popd',

    // File management (not compilation)
    'mkdir', 'rmdir', 'rm', 'cp', 'mv', 'touch', 'ln',
    'chmod', 'chown', 'chgrp',

    // Text viewing (not execution)
    'cat', 'less', 'more', 'head', 'tail', 'wc', 'diff', 'bat',

    // Text manipulation (not builds)
    'echo', 'printf', 'grep', 'awk', 'sed', 'sort', 'uniq', 'cut', 'tr',
    'xargs',

    // System info
    'whoami', 'hostname', 'uname', 'date', 'cal', 'uptime', 'df', 'du',
    'top', 'htop', 'ps', 'kill', 'killall',

    // Environment & shell
    'export', 'unset', 'env', 'printenv', 'set', 'source', 'alias', 'unalias',
    'history', 'clear', 'reset', 'exit',

    // Package listing (not installing/building)
    'brew', 'apt', 'yum', 'pacman',

    // Git basic (non-build)
    'git',

    // Editors
    'vim', 'vi', 'nano', 'code', 'open', 'cursor',

    // Network info (not build)
    'ping', 'curl', 'wget', 'ssh', 'scp', 'rsync',

    // Misc
    'man', 'help', 'type', 'file', 'stat', 'lsof',
];
