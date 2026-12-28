import { examNotes } from '../examNotes';

const CODE = 'https://code.claude.com/docs/en';

export const d3 = {
  id: 'd3',
  name: 'Claude Code',
  weight: 8,
  color: '#2d308d',
  taskStatements: [
    {
      id: '3.1',
      title: 'Claude Code Operation',
      summary: 'Use Claude Code on all surfaces: sessions, CLAUDE.md, settings, permission modes, scripts and built-in commands.',
      examNotes: [examNotes.headless],
      knowledge: [
        'The CLI, the desktop app and the IDE extensions read the same settings, CLAUDE.md and .mcp.json on your machine',
        'A web or mobile cloud session runs on another machine. It gets what is committed in the repository, not your user or local settings',
        'All CLAUDE.md files are added together, from broad to specific: managed, user, project, local. None overrides the other, so conflicts are not safe',
        'Files above the working directory load at start. Files in subdirectories load when Claude works with files there',
        'CLAUDE.md is guidance. Settings, permission rules and hooks are enforced',
        'Settings are different: one value wins. Order: managed, command line, local, project, user. Lists such as permissions.allow are merged',
        'Deny rules block in every permission mode, also in bypassPermissions',
        'claude -p and the SDK start in the default mode. Calls that need approval are denied when nobody can answer',
        '--continue opens the last session in this directory, --resume a chosen one, and --fork-session keeps the original unchanged',
        'Flags such as --mcp-config, --add-dir and --allowedTools are not restored when you resume. Pass them again',
        '/rewind restores the conversation, the files that Claude edited, or both. Files changed only by shell commands are not tracked, so it does not replace git',
      ],
      skills: [
        'Check what is loaded: /context all for memory files, /status for settings files, /permissions for rules, /doctor for problems',
        'Use /clear between unrelated tasks, and /compact with a focus text inside one long task',
        'In CI use claude -p with --output-format json, exact --allowedTools, --max-turns and --max-budget-usd',
        'Add --bare in CI when the run must not depend on local hooks, skills, MCP servers or CLAUDE.md. Hooks do not run then, and you need an API key instead of your login',
        'Use --json-schema with JSON output when a script reads the answer, and check is_error and that structured_output exists',
        'Read stream-json line by line. Find the message with type "result" for the final state',
      ],
      tables: [
        {
          title: 'Permission modes',
          columns: ['Mode', 'Runs without asking', 'Good for'],
          rows: [
            ['default (Manual)', 'Reads in the working directory', 'Sensitive work'],
            ['acceptEdits', 'Reads, file edits, simple file commands', 'Code you review after'],
            ['plan', 'Reads and commands to explore. File edits wait for your approval', 'Understanding before a change'],
            ['auto', 'Everything, a classifier checks the actions', 'Long tasks with fewer prompts'],
            ['dontAsk', 'Reads in the working directory and pre-approved tools, the rest is denied', 'Locked CI jobs'],
            ['bypassPermissions', 'Nearly everything', 'Only isolated containers or VMs'],
          ],
        },
        {
          title: 'Settings files, strongest first',
          columns: ['Level', 'File', 'In git?'],
          rows: [
            ['Managed', 'managed-settings.json, MDM or admin console', 'No, from the organization'],
            ['Command line', '--settings, for one session', 'No'],
            ['Local', '.claude/settings.local.json', 'No, only you'],
            ['Project', '.claude/settings.json', 'Yes, for the team'],
            ['User', '~/.claude/settings.json', 'No, all your projects'],
          ],
        },
      ],
      examples: [
        {
          label: 'CI job: read-only review with limits',
          code: `git diff origin/main | claude --bare -p "Review this diff for bugs" \\
  --permission-mode dontAsk \\
  --allowedTools "Read" \\
  --max-turns 10 --max-budget-usd 2 \\
  --output-format json`,
        },
      ],
      antiPatterns: [
        'Writing "never read .env" only in CLAUDE.md instead of a deny rule',
        'Using bypassPermissions on a developer laptop to avoid prompts',
        'Expecting a cloud session to know a rule from ~/.claude/CLAUDE.md',
        'Saving a team rule in settings.local.json',
      ],
      docs: [
        { title: 'Platforms', url: `${CODE}/platforms` },
        { title: 'Memory and CLAUDE.md', url: `${CODE}/memory` },
        { title: 'Settings', url: `${CODE}/settings` },
        { title: 'Permission modes', url: `${CODE}/permission-modes` },
        { title: 'Non-interactive mode', url: `${CODE}/headless` },
        { title: 'Sessions', url: `${CODE}/sessions` },
        { title: 'Commands', url: `${CODE}/commands` },
      ],
      myProjectRefs: [],
    },
    {
      id: '3.2',
      title: 'Claude Code Customization and Extension',
      summary: 'Choose the right extension for a repeated team workflow, write it, and package it for others.',
      examNotes: [examNotes.slashCommands],
      knowledge: [
        'Ask when it must load and who starts it: always (CLAUDE.md), for some files (Rules), on demand (Skill), on an event (hook), in its own context (subagent)',
        'Rules live in .claude/rules/. With paths in the frontmatter they load only for matching files. Without it they load at start',
        'A skill is .claude/skills/<name>/SKILL.md. Only its name and description are always in context, the full text loads when it is used',
        'disable-model-invocation: true means only you can start the skill. user-invocable: false hides it from you and leaves it to Claude',
        'allowed-tools in a skill pre-approves tools. disallowed-tools blocks them while the skill is active',
        'context: fork runs the skill in a subagent',
        'For hooks in settings files, exit code 2 blocks on events that can block. Exit code 1 is only a non-blocking error on most events',
        'A plugin packages skills, agents, hooks and MCP servers. The manifest is .claude-plugin/plugin.json, and only name is required',
        'Plugin skills get the plugin name as prefix, for example /my-plugin:review, so names do not clash',
        'A marketplace is a repository or directory with .claude-plugin/marketplace.json that lists plugins',
        'If the plugin manifest has a version, users stay on it until you change the version',
        'Same name in two places: a personal skill wins over the project skill, but a project subagent wins over the personal one',
      ],
      skills: [
        'Start with the smallest thing in the repo, and make a plugin when a second repo or team needs it',
        'Write the skill description with the use case first and words users really say. Claude decides from this text',
        'Keep SKILL.md short, and move long references and scripts to extra files in the skill folder',
        'Use a hook when it must happen every time, for example format after edit or block a command',
        'Test a plugin with --plugin-dir and check it with claude plugin validate before you publish',
        'Set a version range for plugin dependencies, and tag releases as <plugin>--v<version>, so that a new release does not break yours',
      ],
      tables: [
        {
          title: 'Which mechanism fits?',
          columns: ['Need', 'Use', 'Why'],
          rows: [
            ['"Use pnpm, not npm" in every session', 'CLAUDE.md', 'Short fact that is always needed'],
            ['API rules only for src/api', 'Rules file with paths', 'Loads only for these files'],
            ['Release checklist started by a person', 'Skill with disable-model-invocation: true', 'Manual start, full text only when used'],
            ['Formatter after each edit', 'PostToolUse hook', 'Always runs, needs no decision'],
            ['Block writes to a protected folder', 'PreToolUse hook or deny rule', 'Enforced before the action'],
            ['Search through many files', 'Subagent', 'Keeps the main context clean'],
            ['Read tickets from an external system', 'MCP server', 'Connection and login to a service'],
            ['The same setup in 12 repositories', 'Plugin in a team marketplace', 'One install, versioned updates'],
          ],
        },
      ],
      examples: [
        {
          label: '.claude/skills/release-notes/SKILL.md',
          code: `---
name: release-notes
description: Write release notes from merged pull requests. Use when the user asks for a changelog or release notes.
argument-hint: "[version]"
disable-model-invocation: true
allowed-tools: Bash(git log *)
---

1. Run git log from the last tag to HEAD.
2. Group the changes: Added, Changed, Fixed.
3. Write the notes for version $ARGUMENTS in CHANGELOG.md.`,
        },
      ],
      antiPatterns: [
        'A CLAUDE.md with 800 lines and every procedure of the team',
        'A skill that says "always run the linter", when a hook could guarantee it',
        'Copying the same .claude folder into every repository by hand',
        'A hook script that exits with 1 to block a command. It must exit with 2',
      ],
      docs: [
        { title: 'Extension overview', url: `${CODE}/features-overview` },
        { title: 'Skills', url: `${CODE}/skills` },
        { title: 'Hooks', url: `${CODE}/hooks` },
        { title: 'Subagents', url: `${CODE}/sub-agents` },
        { title: 'Create a plugin', url: `${CODE}/plugins/create` },
        { title: 'Create a marketplace', url: `${CODE}/plugins/create-marketplace` },
        { title: 'Plugin dependencies', url: `${CODE}/plugins/dependencies` },
      ],
      myProjectRefs: [
        'DX Plugins: 8 hooks across 4 types — SessionStart, PreToolUse, PostToolUse, Stop — with three profiles (minimal/standard/strict)',
      ],
    },
  ],
};
