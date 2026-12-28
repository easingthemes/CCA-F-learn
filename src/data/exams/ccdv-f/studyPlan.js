// Progress is stored by item `id`: never change or reuse one, or saved ticks are lost.
export const studyPlan = {
  phases: [
    {
      id: 1,
      name: 'Phase 1: Know the exam (Day 1)',
      description: 'Read the official guide first. It lists 24 skills in 8 domains, and the questions are written from them. The guide has no task numbers, the ones here are from this app.',
      steps: [
        {
          name: 'Step 1.1: Guide and self-check',
          items: [
            { id: 'dev-guide-read', name: 'Read the official exam guide v1.1, mainly section 5 (skills)', link: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161303/Claude_Certified_Developer_-_Foundations_Exam_Guide_Updated_Dec_7.pdf' },
            { id: 'dev-guide-samples', name: 'Answer the 3 sample questions in the guide and read why the other options are wrong' },
            { id: 'dev-self-check', name: 'Rate yourself for each of the 24 skills: can do, unsure, new', watchFor: 'Start with "new" skills in D1, D2 and D6. These three domains are 52% of the exam.' },
          ],
        },
        {
          name: 'Step 1.2: Courses, if the basics are new',
          items: [
            { id: 'dev-course-api', name: 'Building with the Claude API: tool use, streaming, caching, RAG', link: 'https://anthropic.skilljar.com/claude-with-the-anthropic-api', priority: 'priority' },
            { id: 'dev-course-mcp', name: 'Introduction to MCP', link: 'https://anthropic.skilljar.com/introduction-to-model-context-protocol' },
            { id: 'dev-course-skills', name: 'Introduction to Agent Skills', link: 'https://anthropic.skilljar.com/introduction-to-agent-skills' },
            { id: 'dev-course-claude-code', name: 'Claude Code in Action', link: 'https://anthropic.skilljar.com/claude-code-in-action' },
          ],
        },
      ],
    },
    {
      id: 2,
      name: 'Phase 2: API, prompts and tools (Days 2-5)',
      description: 'The base for all other domains: 45% of the exam. A domain is ticked by itself when all its tasks are reviewed.',
      steps: [
        {
          name: 'Step 2.1: Study',
          items: [
            { id: 'dev-study-d2', name: 'D2: Applications and Integration (20%)', link: '/domains/d2', priority: 'priority' },
            { id: 'dev-study-d6', name: 'D6: Prompt and Context Engineering (15%)', link: '/domains/d6', priority: 'priority' },
            { id: 'dev-study-d8', name: 'D8: Tools and MCP (10%)', link: '/domains/d8' },
          ],
        },
        {
          name: 'Step 2.2: Build',
          items: [
            { id: 'dev-build-loop', name: 'Write a tool loop with the Messages API only, and handle every stop reason', link: '/domains/d2#task-2.1' },
            { id: 'dev-build-extract', name: 'Extract data with a schema, validate it, and send bad cases to a review list', link: '/domains/d6#task-6.3', watchFor: 'Set max_tokens very low once and see what your code does with the cut-off JSON.' },
            { id: 'dev-build-grounded', name: 'Answer questions from your own documents with citations and a "not found" case', link: '/domains/d6#task-6.4' },
            { id: 'dev-build-mcp', name: 'Build a small MCP server with one tool, one resource and one prompt, and connect it to Claude Code', link: '/domains/d8#task-8.2' },
          ],
        },
      ],
    },
    {
      id: 3,
      name: 'Phase 3: Agents, Claude Code and security (Days 6-8)',
      description: 'What the agent decides, what your code decides, and what must never happen: 33% of the exam.',
      steps: [
        {
          name: 'Step 3.1: Study',
          items: [
            { id: 'dev-study-d1', name: 'D1: Agents and Workflows (17%)', link: '/domains/d1', priority: 'priority' },
            { id: 'dev-study-d3', name: 'D3: Claude Code (8%)', link: '/domains/d3' },
            { id: 'dev-study-d7', name: 'D7: Security and Safety (8%)', link: '/domains/d7' },
          ],
        },
        {
          name: 'Step 3.2: Build',
          items: [
            { id: 'dev-build-agent', name: 'Build an agent with the Agent SDK, one subagent and a turn limit', link: '/domains/d1#task-1.2' },
            { id: 'dev-build-guard', name: 'Add a PreToolUse hook that blocks one action, and test it with the forbidden call', link: '/domains/d7#task-7.2' },
            { id: 'dev-build-attack', name: 'Hide an instruction in a file that your agent reads, and see what happens', link: '/domains/d7#task-7.1' },
            { id: 'dev-build-ci', name: 'Run claude -p in a CI job with JSON output, limits and only the needed tools', link: '/domains/d3#task-3.1' },
          ],
        },
      ],
    },
    {
      id: 4,
      name: 'Phase 4: Measure and optimize (Days 9-10)',
      description: 'Evals, debugging, model choice and cost: 22% of the exam. Use the app from phase 2 or 3 for it.',
      steps: [
        {
          name: 'Step 4.1: Study',
          items: [
            { id: 'dev-study-d4', name: 'D4: Eval, Testing, and Debugging (10%)', link: '/domains/d4' },
            { id: 'dev-study-d5', name: 'D5: Model Selection and Optimization (12%)', link: '/domains/d5' },
          ],
        },
        {
          name: 'Step 4.2: Build',
          items: [
            { id: 'dev-build-evals', name: 'Make 20 eval cases with labels, add an LLM judge, and compare it with your own labels', link: '/domains/d4#task-4.1' },
            { id: 'dev-build-cache', name: 'Add two cache breakpoints and read the cache numbers in usage', link: '/domains/d5#task-5.3', watchFor: 'Put the current time at the start of the system prompt once, and watch the cache reads go to 0.' },
            { id: 'dev-build-cost', name: 'Calculate the cost per day of your app, and what caching, batches and lower effort would save', link: '/domains/d5#task-5.3' },
            { id: 'dev-build-models', name: 'Run your evals on two models and two effort levels, and write down which one you choose and why', link: '/domains/d5#task-5.2' },
          ],
        },
      ],
    },
    {
      id: 5,
      name: 'Phase 5: Practice (Days 11-13)',
      description: 'Practice under exam conditions, then go back to the weak domains.',
      steps: [
        {
          name: 'Step 5.1: Questions',
          items: [
            { id: 'dev-practice-quiz', name: 'Finish all sections of the practice quiz', link: '/practice-quiz' },
            { id: 'dev-practice-mock', name: 'Do one mock exam: 70 questions, 120 minutes, no notes and no Claude', link: '/mock' },
            { id: 'dev-practice-weak', name: 'Study the two weakest domains again and drill their questions', link: '/mock' },
          ],
        },
        {
          name: 'Step 5.2: Last review',
          items: [
            { id: 'dev-review-patterns', name: 'Cheatsheet: patterns and anti-patterns', link: '/cheatsheets/patterns', priority: 'review' },
            { id: 'dev-review-configs', name: 'Cheatsheet: key configs and flags, with the exam notes', link: '/cheatsheets/configs', priority: 'review' },
          ],
        },
      ],
    },
    {
      id: 6,
      name: 'Phase 6: Exam day',
      description: 'Rules from the exam guide v1.1.',
      steps: [
        {
          name: 'Before and during the exam',
          items: [
            { id: 'dev-exam-id', name: 'The name in your exam profile is exactly the name on your photo ID. You can change it yourself only once' },
            { id: 'dev-exam-system', name: 'Online exam: do the system test, and clear the desk (no phone, notes, second monitor or headphones)' },
            { id: 'dev-exam-reschedule', name: 'Change or cancel in time: 1 hour before an online exam, 48 hours before a test center exam' },
            { id: 'dev-exam-time', name: '70 questions in 120 minutes: about 1 minute 40 seconds each. 10 questions do not count, but you cannot see which' },
            { id: 'dev-exam-select', name: 'Read how many responses to select. Each question says it. The questions in this app always have one right answer' },
            { id: 'dev-exam-retake', name: 'If you fail: wait 14, 30, then 90 days, at most 4 tries in 12 months, full fee each time' },
          ],
        },
      ],
    },
  ],
};
