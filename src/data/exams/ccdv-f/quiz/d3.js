export const d3 = {
  id: 'd3',
  title: 'Claude Code',
  shortTitle: 'Claude Code',
  context:
    'Work with sessions, settings and permission modes, and choose the right way to extend Claude Code.',
  color: '#2d308d',
  questions: [
    {
      id: 1,
      topic: 'Conflicting CLAUDE.md files',
      domain: 'd3',
      task: '3.1',
      text: 'A developer has "use tabs" in ~/.claude/CLAUDE.md. The CLAUDE.md of the project says "use two spaces". Claude Code sometimes uses one and sometimes the other. Why?',
      options: [
        { letter: 'A', text: 'Both files are loaded into the context together, and nothing enforces one of them' },
        { letter: 'B', text: 'The order is the same as in settings.json, where local values come first' },
        { letter: 'C', text: 'The project file replaces the user file, but only after a restart' },
        { letter: 'D', text: 'The user file wins, but Claude Code reads it only in new sessions' },
      ],
      correct: 'A',
      explanation:
        'CLAUDE.md files are added together, they do not override each other. The conflict must be removed, or a formatter must decide.',
      wrongExplanations: {
        B: 'For settings, one value wins by a fixed order. CLAUDE.md does not work like this.',
        C: 'No CLAUDE.md file replaces another one. All that apply are loaded.',
        D: 'Neither file wins by a rule. Both are only instructions for the model.',
      },
    },
    {
      id: 2,
      topic: 'Deny rule and permission mode',
      domain: 'd3',
      task: '3.1',
      relatedTasks: ['7.2'],
      text: 'The project settings contain the deny rule Read(./.env). A developer adds Read(./.env) to the allow list in settings.local.json and starts Claude Code with bypassPermissions. What happens when Claude tries to read .env with the Read tool?',
      options: [
        { letter: 'A', text: 'The call runs, because local settings are stronger than project settings' },
        { letter: 'B', text: 'The call is blocked, because a deny rule wins over allow rules in every mode' },
        { letter: 'C', text: 'The call runs, because bypassPermissions skips all permission rules' },
        { letter: 'D', text: 'Claude Code asks the developer, because the two rules are in conflict' },
      ],
      correct: 'B',
      explanation:
        'Rule lists from all files are merged. A deny rule from any of them blocks the call, also in bypassPermissions.',
      wrongExplanations: {
        A: 'This order is for single values. A deny rule is not removed by an allow rule from another file.',
        C: 'This mode skips the questions, not the deny rules.',
        D: 'There is no open conflict: deny is checked first and ends the decision.',
      },
    },
    {
      id: 3,
      topic: 'Rules in a cloud session',
      domain: 'd3',
      task: '3.1',
      relatedTasks: ['2.3'],
      text: 'On the laptop, Claude Code always writes commit messages in the format of the team. In a session on the web, for the same repository, it does not. The rule is in ~/.claude/CLAUDE.md. What is the right fix?',
      options: [
        { letter: 'A', text: 'Log in to the web with the same account, so that the user files are synchronized' },
        { letter: 'B', text: 'Run /compact in the web session, so that Claude reads the rule again' },
        { letter: 'C', text: 'Move the rule to the CLAUDE.md in the repository and commit it' },
        { letter: 'D', text: 'Put the rule in .claude/settings.local.json, because this file belongs to the project' },
      ],
      correct: 'C',
      explanation:
        'A cloud session runs on another machine and gets what is committed. The files in your home folder are not there.',
      wrongExplanations: {
        A: 'The account does not bring the home folder of the laptop into the cloud session.',
        B: 'The rule was never in this session. Compaction cannot bring it back.',
        D: 'This file is not in git, so the cloud session does not get it. It is also for settings, not for instructions.',
      },
    },
    {
      id: 4,
      topic: 'Headless run without approval',
      domain: 'd3',
      task: '3.1',
      relatedTasks: ['2.3'],
      text: 'A nightly job runs claude -p "Fix all lint errors". It ends without an error code, but no file has changed, and the output says that the edits were not permitted. What should you change?',
      options: [
        { letter: 'A', text: 'Add --continue, so that the job goes on after the question' },
        { letter: 'B', text: 'Start the job in plan mode, so that Claude prepares the edits first' },
        { letter: 'C', text: 'Add "You have permission to edit files" to the prompt' },
        { letter: 'D', text: 'Allow the edits and the lint command before the start with --allowedTools' },
      ],
      correct: 'D',
      explanation:
        'claude -p starts in the default mode, and nobody can approve there. Edits and the lint command must be allowed before.',
      wrongExplanations: {
        A: 'This opens the last session again. The next edit still needs an approval that nobody can give.',
        B: 'In plan mode file edits wait for an approval too. The job would end with a plan.',
        C: 'Text in the prompt does not change the permission rules.',
      },
    },
    {
      id: 5,
      topic: 'Exit code of a hook',
      domain: 'd3',
      task: '3.2',
      relatedTasks: ['7.2'],
      text: 'A PreToolUse hook script in the settings should stop pushes to main. It finds the command, prints "Not allowed" to stderr and ends with exit code 1. The push still happens. What is wrong?',
      options: [
        { letter: 'A', text: 'The text must go to stdout, because Claude Code ignores stderr' },
        { letter: 'B', text: 'A hook cannot block Bash commands. This needs a line in CLAUDE.md' },
        { letter: 'C', text: 'Exit code 1 does not block. The script must end with 2' },
        { letter: 'D', text: 'The hook has the wrong event. Pushes must be checked with PostToolUse' },
      ],
      correct: 'C',
      explanation:
        'For PreToolUse, exit code 2 blocks the call and gives the stderr text to Claude. Exit code 1 only reports a problem with the hook.',
      wrongExplanations: {
        A: 'With exit code 2 the stderr text is used. Changing the output does not make exit code 1 block.',
        B: 'PreToolUse hooks can block every tool. A line in CLAUDE.md would be weaker.',
        D: 'PostToolUse runs after the command, so the push would already be done.',
      },
    },
    {
      id: 6,
      topic: 'Rules for one folder',
      domain: 'd3',
      task: '3.2',
      text: 'A repository has 60 lines of conventions that matter only for files in src/payments/. Claude should follow them there without anybody asking for it, and they should not fill the context in other work. Which mechanism fits?',
      options: [
        { letter: 'A', text: 'A file in .claude/rules/ with paths for this folder' },
        { letter: 'B', text: 'A subagent that knows the conventions and is called for reviews' },
        { letter: 'C', text: 'A section in the CLAUDE.md at the root of the repository' },
        { letter: 'D', text: 'A skill with disable-model-invocation: true' },
      ],
      correct: 'A',
      explanation:
        'A rule with paths loads by itself when Claude works with matching files, and only then.',
      wrongExplanations: {
        B: 'The main agent would still write the code without knowing them.',
        C: 'It would be followed, but it is loaded in every session, also for work in other folders.',
        D: 'Then only a person can start it. Somebody would have to remember it each time.',
      },
    },
    {
      id: 7,
      topic: 'Share a setup',
      domain: 'd3',
      task: '3.2',
      relatedTasks: ['8.3'],
      text: 'Twelve repositories contain copies of the same two skills, one hook and one MCP configuration. Each fix must be made twelve times, and some copies are old. What is the best way to distribute this setup?',
      options: [
        { letter: 'A', text: 'A script that copies the .claude folder into each repository every night' },
        { letter: 'B', text: 'A plugin with a version, which the teams install from an own marketplace' },
        { letter: 'C', text: 'One long CLAUDE.md that describes the skills, the hook and the server' },
        { letter: 'D', text: 'An MCP server that returns the text of the skills and of the hook' },
      ],
      correct: 'B',
      explanation:
        'A plugin packages skills, hooks and MCP servers together. Teams install it once and get updates from one place.',
      wrongExplanations: {
        A: 'This still leaves twelve copies, overwrites local changes and gives no clear version.',
        C: 'A description is not a hook or an MCP connection. The parts would lose their function.',
        D: 'An MCP server gives tools and data. It cannot install a hook in Claude Code.',
      },
    },
  ],
};
