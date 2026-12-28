// Points where exam guide v1.1 and the current docs use other words or behave differently (checked 2026-12-28).
const API = 'https://platform.claude.com/docs/en';
const CODE = 'https://code.claude.com/docs/en';

export const examNotes = {
  slashCommands: {
    topic: 'Slash commands and Skills',
    exam: 'The guide lists Skill and slash command as two separate extension mechanisms.',
    today: 'Custom commands were merged into skills. Files in .claude/commands/ still work, but a skill can also hold extra files. If both have the same name, the skill runs.',
    url: `${CODE}/skills`,
  },
  headless: {
    topic: 'Headless mode',
    exam: 'The guide says "headless and streaming modes".',
    today: 'The docs call it non-interactive mode: claude -p. Streaming output is --output-format stream-json.',
    url: `${CODE}/headless`,
  },
  sampling: {
    topic: 'Sampling settings',
    exam: 'The guide expects you to know sampling and non-determinism.',
    today: 'temperature, top_p and top_k return a 400 error on every model from API version 2026-10-21. With older versions, Claude 4.7 and later can reject them too. Control variation with the prompt, a schema and evals.',
    url: `${API}/api/versioning`,
  },
};
