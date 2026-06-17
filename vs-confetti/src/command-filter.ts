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

/**
 * Two-word command patterns that should be IGNORED.
 * These are project scaffolding / init commands, NOT builds.
 */
const IGNORED_COMMAND_PATTERNS: ReadonlyArray<string> = [
    // Project initialization / scaffolding
    'cargo init', 'cargo new',
    'npm init', 'npm create',
    'npx create',
    'yarn init', 'yarn create',
    'pnpm init', 'pnpm create',
    'bun init', 'bun create',
    'go mod init', 'go mod tidy',
    'dotnet new',
    'django-admin startproject', 'django-admin startapp',
    'rails new',
    'flutter create',
    'vue create',
    'ng new',

    // Package management (install/add, not build)
    'npm install', 'npm i', 'npm uninstall', 'npm remove',
    'npm link', 'npm ls', 'npm list', 'npm outdated', 'npm update',
    'npm ci', 'npm cache', 'npm config', 'npm set', 'npm get',
    'npm view', 'npm info', 'npm search', 'npm login', 'npm publish',
    'yarn add', 'yarn remove', 'yarn install', 'yarn upgrade',
    'pnpm add', 'pnpm remove', 'pnpm install',
    'pip install', 'pip uninstall', 'pip freeze', 'pip list',
    'pip3 install', 'pip3 uninstall',
    'cargo add', 'cargo remove',
    'go get', 'go install',

    // Git operations
    'git status', 'git log', 'git diff', 'git show',
    'git add', 'git commit', 'git push', 'git pull',
    'git fetch', 'git merge', 'git rebase', 'git checkout',
    'git branch', 'git switch', 'git stash', 'git tag',
    'git clone', 'git remote', 'git reset', 'git clean',
    'git config',

    // Docker non-build
    'docker ps', 'docker images', 'docker logs',
    'docker pull', 'docker push', 'docker stop', 'docker rm',
    'docker exec', 'docker inspect',
];
