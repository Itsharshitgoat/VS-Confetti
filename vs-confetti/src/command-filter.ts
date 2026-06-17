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

/**
 * Command prefixes that SHOULD trigger confetti (build/compile/run/test).
 * Used as a positive allowlist when a command doesn't match ignored lists.
 * If a command starts with any of these, it's considered a build command.
 */
const BUILD_COMMAND_PREFIXES: ReadonlyArray<string> = [
    // Compilation
    'gcc', 'g++', 'clang', 'clang++', 'cc',
    'javac', 'java',
    'rustc',
    'tsc', 'swc', 'esbuild',
    'go build', 'go run', 'go test',
    'dotnet build', 'dotnet run', 'dotnet test',
    'swift build', 'swift run', 'swift test',
    'zig build',

    // Build tools
    'make', 'cmake', 'ninja', 'msbuild', 'gradle', 'gradlew',
    'mvn', 'maven', 'ant',
    'bazel build', 'bazel test', 'bazel run',
    'buck build', 'buck test',

    // Rust (cargo build/run/test)
    'cargo build', 'cargo run', 'cargo test', 'cargo check',
    'cargo bench', 'cargo clippy',

    // Node/JS build & test
    'npm run', 'npm test', 'npm start',
    'npx tsc', 'npx jest', 'npx vitest', 'npx mocha',
    'npx vite build', 'npx next build',
    'yarn run', 'yarn test', 'yarn build', 'yarn start',
    'pnpm run', 'pnpm test', 'pnpm build', 'pnpm start',
    'bun run', 'bun test', 'bun build',
    'node', 'deno run', 'deno test', 'deno compile',

    // Python execution & test
    'python', 'python3', 'py',
    'pytest', 'unittest', 'nose2',
    'flask run', 'uvicorn', 'gunicorn',

    // Docker build
    'docker build', 'docker compose build',
    'docker compose up', 'docker-compose build',
    'docker-compose up',

    // Test runners
    'jest', 'vitest', 'mocha', 'ava', 'tap',
    'phpunit', 'rspec', 'minitest',

    // Linters & formatters (treat as builds)
    'eslint', 'prettier', 'black', 'flake8', 'pylint', 'mypy',
    'rubocop', 'stylelint',

    // Bundlers
    'webpack', 'vite', 'rollup', 'parcel', 'turbopack', 'rspack',

    // Scripts
    'bash', 'sh', 'zsh',

    // Other build/deploy
    'terraform apply', 'terraform plan',
    'kubectl apply', 'helm install', 'helm upgrade',
];

/**
 * Extracts the command name (first word) from a full command line string.
 */
function extractCommandName(commandLine: string): string {
    const trimmed = commandLine.trim();
    // Handle commands with leading env vars like `FOO=bar command`
    const withoutEnvVars = trimmed.replace(/^(\w+=\S+\s+)*/, '');
    const firstWord = withoutEnvVars.split(/\s+/)[0] ?? '';
    return firstWord.toLowerCase();
}

/**
 * Normalizes a command line for matching: lowercase, trimmed, collapsed whitespace.
 */
function normalizeCommandLine(commandLine: string): string {
    return commandLine.trim().toLowerCase().replace(/\s+/g, ' ');
}

/**
 * Determines if a terminal command should trigger confetti.
 *
 * Strategy:
 * 1. If the single-word command is in the IGNORED list → skip
 * 2. If the command matches an IGNORED multi-word pattern → skip
 * 3. If the command matches a BUILD prefix → trigger! 🎉
 * 4. Otherwise → skip (conservative: only celebrate known builds)
 */
export function shouldTriggerConfetti(
    commandLine: string,
    extraIgnored: ReadonlyArray<string> = [],
): { allowed: boolean; reason: string } {
    if (!commandLine || commandLine.trim().length === 0) {
        return { allowed: false, reason: 'empty command' };
    }

    const normalized = normalizeCommandLine(commandLine);
    const commandName = extractCommandName(commandLine);

    // Step 1: Check single-word ignored commands
    const allIgnored = [...IGNORED_COMMANDS, ...extraIgnored.map(c => c.toLowerCase())];
    if (allIgnored.includes(commandName)) {
        return { allowed: false, reason: `ignored command: ${commandName}` };
    }

    // Step 2: Check multi-word ignored patterns
    for (const pattern of IGNORED_COMMAND_PATTERNS) {
        if (normalized.startsWith(pattern.toLowerCase())) {
            return { allowed: false, reason: `ignored pattern: ${pattern}` };
        }
    }

    // Step 3: Check if it matches a build command prefix
    for (const prefix of BUILD_COMMAND_PREFIXES) {
        if (normalized.startsWith(prefix.toLowerCase())) {
            return { allowed: true, reason: `build command: ${prefix}` };
        }
    }

    // Step 4: Unknown command → don't trigger (conservative)
    return { allowed: false, reason: `not a recognized build command: ${commandName}` };
}
