export const s2 = {
  id: 's2',
  title: 'Code Generation with Claude Code',
  shortTitle: 'Code Generation',
  context:
    'You are using Claude Code to accelerate software development. Your team relies on it for code generation, refactoring, debugging, and documentation. You need to configure it effectively with custom slash commands, CLAUDE.md settings, and choose between plan mode and direct execution appropriately.',
  color: '#2d308d',
  questions: [
    {
      id: 1,
      text: 'Your team wants to migrate a legacy Django application from a single shared database to a multi-tenant architecture with per-tenant schemas. This requires coordinated changes to the ORM layer, middleware, routing, and tenant provisioning logic spanning over 80 files. How should you begin this task with Claude Code?',
      options: [
        {
          letter: 'A',
          text: 'Use direct execution with a detailed prompt specifying every schema change, middleware update, and routing modification needed upfront.',
        },
        {
          letter: 'B',
          text: 'Start with direct execution on the ORM layer first, then iterate file-by-file through middleware and routing as patterns emerge.',
        },
        {
          letter: 'C',
          text: 'Use direct execution and switch to plan mode only if Claude produces incorrect changes or encounters conflicts between modules.',
        },
        {
          letter: 'D',
          text: 'Use plan mode to map out the existing data access patterns, identify cross-cutting dependencies, and propose a migration strategy before touching any files.',
        },
      ],
      correct: 'D',
      explanation:
        'Plan mode is the right choice for a complex architectural migration like moving to multi-tenancy. It allows Claude to safely explore the codebase, understand how data access patterns are interconnected across the ORM, middleware, and routing layers, and design a coherent strategy before making potentially breaking changes across 80+ files.',
    },
    {
      id: 2,
      text: 'Your monorepo contains a Go backend using strict error wrapping conventions, a Vue frontend with Composition API patterns, and a Python ML pipeline following NumPy-style docstrings. Integration tests live in a top-level /tests directory alongside both backend and frontend fixtures, and you want consistent test conventions regardless of which subdirectory a test originates from. What is the most maintainable way to ensure Claude applies the right conventions automatically?',
      options: [
        {
          letter: 'A',
          text: 'Write a comprehensive root CLAUDE.md with labeled sections for each language and trust Claude to select the appropriate section based on the file being edited',
        },
        {
          letter: 'B',
          text: 'Place a CLAUDE.md inside each subdirectory (backend/, frontend/, ml-pipeline/) containing that subdirectory\'s specific conventions',
        },
        {
          letter: 'C',
          text: 'Build skills in .claude/skills/ for each language that describe the relevant patterns and invoke them manually when switching contexts',
        },
        {
          letter: 'D',
          text: 'Use .claude/rules/ files with YAML frontmatter containing glob patterns (e.g., **/*.go, **/*.vue, tests/**/*) to activate the correct conventions based on file paths',
        },
      ],
      correct: 'D',
      explanation:
        'Rule files in `.claude/rules/` with YAML frontmatter and glob patterns (e.g., `**/*.go`, `**/*.vue`, `tests/**/*`) deterministically apply the correct conventions based on file paths. This handles cross-cutting concerns like the shared /tests directory elegantly without requiring per-directory files or manual intervention, making it the most maintainable option.',
    },
    {
      id: 3,
      text: 'Your team built a /security-audit skill that scans the repository for vulnerable dependencies, checks configuration files for exposed secrets, and validates authentication flows. Developers complain that after running the audit, Claude struggles to recall what they were working on before and sometimes hallucinates findings from the audit in unrelated follow-up responses. How do you fix this without reducing the audit\'s thoroughness?',
      options: [
        {
          letter: 'A',
          text: 'Instruct the skill to output only a pass/fail summary with no detailed findings unless explicitly requested',
        },
        {
          letter: 'B',
          text: 'Break the audit into three separate skills (dependencies, secrets, auth) so each produces less output individually',
        },
        {
          letter: 'C',
          text: 'Add context: fork to the skill\'s frontmatter so the audit runs in an isolated sub-agent that does not fill the main conversation\'s context',
        },
        {
          letter: 'D',
          text: 'Add max-tokens: 2000 to the frontmatter to cap the amount of output the skill can generate',
        },
      ],
      correct: 'C',
      explanation:
        'Adding `context: fork` to the skill\'s frontmatter runs the security audit in an isolated sub-agent context. The verbose scan output stays separate from the main conversation, preventing it from crowding out the developer\'s prior working context and stopping audit findings from leaking into unrelated responses.',
    },
    {
      id: 4,
      text: 'Your eight-person team wants to connect Claude Code to a private Jira MCP server so developers can look up tickets, update statuses, and log time directly from their editor. Each developer authenticates to Jira with an individual API token. You need every team member to have the same tooling out of the box without storing secrets in the repository. What is the best configuration strategy?',
      options: [
        {
          letter: 'A',
          text: 'Build a lightweight proxy service that reads Jira tokens from a shared vault and add the proxy as the MCP server in your project .mcp.json.',
        },
        {
          letter: 'B',
          text: 'Define the Jira server in the project .mcp.json with a dummy token value and tell developers to override it in their user-scope .mcp.json.',
        },
        {
          letter: 'C',
          text: 'Have each developer add the Jira server individually using claude mcp add --scope user so it appears in their personal configuration.',
        },
        {
          letter: 'D',
          text: 'Add the Jira server to the project .mcp.json using environment variable expansion (${JIRA_API_TOKEN}) for authentication and document the required variable in the project setup guide.',
        },
      ],
      correct: 'D',
      explanation:
        'A project-scoped `.mcp.json` with environment variable expansion (`${JIRA_API_TOKEN}`) gives every developer identical, version-controlled MCP configuration while letting each person supply their own credentials through a local environment variable. Documenting the variable in the setup guide ensures smooth onboarding without committing secrets.',
      wrongExplanations: {
        B: 'Placing a dummy token value in version control is a bad practice that can be mistaken for a real credential by automated scanners and relies on developers remembering to override it locally. This fragile two-step process is unnecessary when native environment variable expansion solves the problem cleanly.',
      },
      studyArea:
        'Code Generation with Claude Code — review MCP Server Integration concepts in the exam study guide.',
      studyAreaLink: '/domains/d2#task-2.4',
    },
    {
      id: 5,
      text: 'You asked Claude Code to write a data pipeline step that converts raw CSV rows into structured event objects. After two attempts, the output objects still have incorrect date parsing and the nested metadata fields are in the wrong shape. Your prompts have been written in natural language paragraphs, but Claude keeps interpreting the nesting and date format rules differently. What is the best way to resolve this on the next try?',
      options: [
        {
          letter: 'A',
          text: 'Rewrite the prompt with precise technical language specifying the exact nesting hierarchy, field names, and date format strings.',
        },
        {
          letter: 'B',
          text: 'Include 2-3 concrete before/after examples showing sample CSV rows and the exact event objects they should produce.',
        },
        {
          letter: 'C',
          text: 'Ask Claude to show you how it currently interprets the nesting and date requirements so you can pinpoint the misunderstanding.',
        },
        {
          letter: 'D',
          text: 'Define a TypeScript interface for the event object and have Claude validate its output against the type definition after each attempt.',
        },
      ],
      correct: 'B',
      explanation:
        'Concrete input-output examples remove the ambiguity that prose descriptions inherently carry. By showing Claude exactly what a CSV row should become as an event object, you eliminate misinterpretation of nesting and date formats in one step, which directly addresses the repeated failures caused by differing readings of natural language.',
      wrongExplanations: {
        D: 'A TypeScript interface can verify structural correctness after the fact, but it does not help Claude understand the transformation logic needed to produce the right output. The core problem is comprehension of the mapping rules, not validation of the result.',
      },
      studyArea:
        'Code Generation with Claude Code — review Iterative Refinement concepts in the exam study guide.',
      studyAreaLink: '/domains/d3#task-3.5',
    },
    {
      id: 6,
      text: 'Five developers have used Claude Code on a shared repository for months. They all see Claude consistently enforcing the team\'s "use structured logging with correlation IDs" rule. A sixth developer joins, clones the repo, and finds Claude does not follow this rule at all. Everyone has the same branch checked out. What is the most likely explanation and correct resolution?',
      options: [
        {
          letter: 'A',
          text: 'The original five developers have a stale cached version of the instructions that includes the rule, while the new developer loaded a version where it was removed. Have everyone restart Claude Code to refresh the cache.',
        },
        {
          letter: 'B',
          text: 'The structured-logging rule was placed in each original developer\'s user-level ~/.claude/CLAUDE.md rather than in the project\'s .claude/CLAUDE.md. Move it to the project-level file so it applies for all contributors.',
        },
        {
          letter: 'C',
          text: 'The new developer has a personal ~/.claude/CLAUDE.md that contains conflicting logging preferences which override the project configuration. Have them delete the conflicting section.',
        },
        {
          letter: 'D',
          text: 'Claude Code learns individual coding preferences over time through interaction history. The new developer simply needs to correct Claude a few times until it adapts to the team\'s logging convention.',
        },
      ],
      correct: 'B',
      explanation:
        'The most likely cause is that the logging guideline lives in each existing developer\'s user-level ~/.claude/CLAUDE.md, which is invisible to anyone else. Moving the rule to the project-level .claude/CLAUDE.md ensures every current and future team member receives the instruction automatically upon cloning the repo.',
    },
    {
      id: 7,
      text: 'Your project\'s CLAUDE.md has ballooned to over 350 lines. It contains naming conventions, error handling patterns, a release workflow checklist, a hotfix procedure, and instructions for running load tests. You want Claude to enforce naming and error handling conventions in every session, but only surface the release, hotfix, and load-test guidance when a developer is actually performing those tasks. What restructuring makes the most sense?',
      options: [
        {
          letter: 'A',
          text: 'Keep everything in CLAUDE.md but use @include directives to pull in separate files for each topic so editing is easier',
        },
        {
          letter: 'B',
          text: 'Move all content into individual skills organized by topic, leaving only a one-line project description in CLAUDE.md',
        },
        {
          letter: 'C',
          text: 'Keep naming and error handling conventions in CLAUDE.md, and create on-demand skills for release, hotfix, and load-test workflows with descriptive trigger keywords',
        },
        {
          letter: 'D',
          text: 'Move everything into .claude/rules/ files with glob patterns so rules load only when Claude is editing files that match those patterns',
        },
      ],
      correct: 'C',
      explanation:
        'CLAUDE.md content loads into every conversation, which is appropriate for universal standards like naming and error handling. Skills are invoked on-demand when Claude detects matching trigger keywords, making them ideal for infrequent task-specific workflows like releases, hotfixes, and load testing that would otherwise bloat the always-loaded context.',
    },
    {
      id: 8,
      text: 'The project repository contains a /deploy skill in .claude/skills/deploy/SKILL.md that the whole team uses. One developer prefers an alternative deployment flow that tags the release differently and runs extra smoke tests. They want their custom version without disrupting other team members. What is the correct recommendation?',
      options: [
        {
          letter: 'A',
          text: 'Create a personal skill at ~/.claude/skills/deploy/SKILL.md with the same /deploy name, so the developer can choose between both versions each time they run /deploy',
        },
        {
          letter: 'B',
          text: 'Add a conditional block in the project skill that checks an environment variable to decide which flow to run',
        },
        {
          letter: 'C',
          text: 'Create a personal skill in ~/.claude/skills/ under a distinct name such as /my-deploy',
        },
        {
          letter: 'D',
          text: 'Add a precedence: personal flag in the personal skill\'s frontmatter to override the project-level version',
        },
      ],
      correct: 'C',
      explanation:
        'A personal skill in `~/.claude/skills/` is not shared, so teammates are not affected, and a distinct name like `/my-deploy` keeps both the team\'s skill and the custom variant available. With the same name there is no choice at run time: precedence is enterprise > personal > project, so the personal `/deploy` would hide the team\'s version for this developer.',
    },
    {
      id: 9,
      text: 'Your team has a /spike skill that lets developers quickly prototype two or three competing approaches to a problem before choosing one. After running the skill, developers notice Claude continues to reference the discarded prototypes in later code generation, sometimes mixing patterns from the rejected approaches into production code. What configuration change best prevents this cross-contamination?',
      options: [
        {
          letter: 'A',
          text: 'Split the skill into /spike-start and /spike-finish, with the finish skill instructing Claude to discard the spike context.',
        },
        {
          letter: 'B',
          text: 'Prefix the skill with ! so it runs as an external bash subprocess instead of within the conversation.',
        },
        {
          letter: 'C',
          text: 'Move the skill from .claude/skills/ to ~/.claude/skills/ so each developer gets an isolated copy.',
        },
        {
          letter: 'D',
          text: 'Add context: fork to the skill\'s frontmatter so the prototyping runs in an isolated sub-agent and its output does not persist in the main conversation.',
        },
      ],
      correct: 'D',
      explanation:
        'The `context: fork` frontmatter option executes the skill in an isolated sub-agent context. All the prototyping discussion and abandoned approaches stay outside the main conversation history, preventing discarded patterns from influencing subsequent production code generation.',
    },
    {
      id: 10,
      text: 'You need to integrate a payment processor into your e-commerce platform. The existing codebase uses Stripe for subscriptions, but the new requirement is to add PayPal as an alternative. PayPal offers three integration paths: Express Checkout (redirect-based, simplest), Braintree SDK (drop-in UI, moderate complexity), and Commerce Platform (full API with dispute management, highest complexity). The product ticket says "add PayPal" with no further specification about which capabilities are needed or whether dispute handling matters. How should you proceed with Claude Code?',
      options: [
        {
          letter: 'A',
          text: 'Use direct execution to scaffold a PayPal module following the same patterns as the existing Stripe integration and pick the integration path later.',
        },
        {
          letter: 'B',
          text: 'Use direct execution with Express Checkout since it\'s the simplest and most similar to Stripe\'s redirect flow.',
        },
        {
          letter: 'C',
          text: 'Use direct execution with the Braintree SDK since its drop-in UI provides a good balance of simplicity and functionality.',
        },
        {
          letter: 'D',
          text: 'Enter plan mode to analyze each integration path\'s trade-offs against the existing Stripe architecture and present a recommendation before writing any code.',
        },
      ],
      correct: 'D',
      explanation:
        'When requirements are ambiguous and multiple valid implementation approaches exist with significantly different architectural consequences, plan mode is the correct choice. It lets Claude explore the trade-offs of each PayPal integration path, compare them against the existing Stripe architecture, and recommend an approach for team alignment before committing to code.',
    },
    {
      id: 11,
      text: 'You have discovered that providing 3-4 complete example resolver implementations as context dramatically improves the quality and consistency of new GraphQL resolvers Claude generates. However, this exemplar context is irrelevant when you are debugging query performance, updating schema types, or writing resolver tests. What is the most efficient way to manage this context?',
      options: [
        {
          letter: 'A',
          text: 'Create a skill that loads the example resolvers and includes pattern-matching instructions, invoked on-demand via a slash command when generating new resolvers.',
        },
        {
          letter: 'B',
          text: 'Set up path-specific rules in .claude/rules/ that activate whenever Claude works in the resolvers/ directory, automatically loading the exemplar code.',
        },
        {
          letter: 'C',
          text: 'Manually paste the relevant resolver examples into the prompt each time you want to generate a new one.',
        },
        {
          letter: 'D',
          text: 'Add the example resolvers directly to CLAUDE.md so they are always available in every conversation.',
        },
      ],
      correct: 'A',
      explanation:
        'An on-demand skill with the exemplar resolvers and pattern instructions is loaded only when explicitly invoked via slash command for new resolver generation. This avoids wasting context on unrelated tasks like debugging, schema changes, or test writing in the same directory.',
      wrongExplanations: {
        B: 'Path-specific rules activate for all work in the resolvers/ directory, which includes debugging, testing, and schema changes where the exemplar context adds no value and unnecessarily consumes context window space.',
      },
      studyArea:
        'Code Generation with Claude Code — review Custom Slash Commands concepts in the exam study guide.',
      studyAreaLink: '/domains/d3#task-3.2',
    },
    {
      id: 12,
      text: 'You want to define a /lint-fix slash command that automatically runs your linter, collects errors, and asks Claude to fix them. This command must be available to every team member as soon as they pull the latest changes. Where should you place the command file?',
      options: [
        {
          letter: 'A',
          text: 'Inside the root CLAUDE.md file as a specially formatted code block',
        },
        {
          letter: 'B',
          text: 'In ~/.claude/commands/ on each developer\'s machine',
        },
        {
          letter: 'C',
          text: 'In a .claude/settings.json file under a "commands" key',
        },
        {
          letter: 'D',
          text: 'In the .claude/commands/ directory within the project repository',
        },
      ],
      correct: 'D',
      explanation:
        'The `.claude/commands/` directory inside the project repository is the designated location for project-scoped custom slash commands. Files placed here are version-controlled and automatically available to every developer who clones or pulls the repo, meeting the requirement for team-wide availability.',
    },
    {
      id: 13,
      text: 'Over time your team\'s CLAUDE.md has accumulated 600 lines spanning React component patterns, GraphQL conventions, accessibility requirements, CI/CD pipeline rules, and infrastructure-as-code guidelines. Finding the right section to update has become painful. What does Claude Code provide for breaking this monolithic file into focused, topic-based modules?',
      options: [
        {
          letter: 'A',
          text: 'A .claude/rules/ directory where each markdown file covers a single topic (e.g., accessibility.md, graphql.md, ci-pipeline.md)',
        },
        {
          letter: 'B',
          text: 'Nested CLAUDE.md files in subdirectories that each override their parent\'s instructions for that part of the tree',
        },
        {
          letter: 'C',
          text: 'A .claude/config.yaml that maps glob patterns to labeled sections inside the existing CLAUDE.md',
        },
        {
          letter: 'D',
          text: 'README.md files placed in relevant subdirectories, which Claude automatically loads as supplemental instructions',
        },
      ],
      correct: 'A',
      explanation:
        'Claude Code supports a `.claude/rules/` directory where teams can place separate markdown files for each topic. This lets you break a large, monolithic CLAUDE.md into focused modules like `accessibility.md` or `graphql.md` that are easier to locate, review, and update independently.',
    },
    {
      id: 14,
      text: 'Your team maintains a /scaffold skill that generates boilerplate files for new microservices. It accepts a service name through $ARGUMENTS. Three recurring problems have surfaced: (1) developers frequently run the skill without providing a name, producing generic placeholder files, (2) the skill sometimes picks up stale architecture decisions from earlier in the conversation and applies outdated patterns, and (3) one developer accidentally deleted a shared Kubernetes namespace when the skill had unrestricted tool access. Which single configuration approach solves all three problems?',
      options: [
        {
          letter: 'A',
          text: 'Add argument-hint frontmatter to prompt for the service name, use context: fork to run scaffolding in an isolated sub-agent, and set allowed-tools to restrict access to file creation operations only.',
        },
        {
          letter: 'B',
          text: 'Use positional parameters $1 and $2 instead of $ARGUMENTS to enforce structured input, reference architecture docs via @ syntax to control context, and add a description frontmatter warning about destructive operations.',
        },
        {
          letter: 'C',
          text: 'Add validation logic in the SKILL.md instructing Claude to check that $ARGUMENTS is non-empty, include a note to ignore prior conversation context, and list Kubernetes commands that must never be run.',
        },
        {
          letter: 'D',
          text: 'Split into /scaffold-init and /scaffold-deploy skills, add instructions in each to request a service name if missing, and give each skill a different set of allowed tools.',
        },
      ],
      correct: 'A',
      explanation:
        'This approach uses three purpose-built skill frontmatter features to address each issue: `argument-hint` shows the expected service name parameter during autocomplete (solving missing arguments), `context: fork` runs the skill in an isolated sub-agent free from stale conversation context (solving outdated pattern bleed), and `allowed-tools` limits the skill to file creation (preventing accidental destructive operations). Exam vs practice: the exam guide describes `allowed-tools` as restricting access, but in current Claude Code it only pre-approves the listed tools. To really block destructive commands, use `disallowed-tools` or permission deny rules. `argument-hint` is also only a hint and does not enforce input.',
    },
    {
      id: 15,
      text: 'You are standardizing retry logic across a 150-file codebase that makes external HTTP calls. The work has three stages: (1) cataloging every HTTP call site and its current error handling pattern, (2) collaboratively designing the retry wrapper with your team, and (3) applying the wrapper consistently everywhere. During Stage 1, Claude produces extensive output listing hundreds of call sites with surrounding code context, and your context window is running low before discovery is even complete.\n\nHow should you restructure the workflow to finish all three stages effectively?',
      options: [
        {
          letter: 'A',
          text: 'Switch to headless mode with --continue and pass explicit summaries between invocations to carry forward the catalog.',
        },
        {
          letter: 'B',
          text: 'Document the retry pattern in CLAUDE.md, then process files in small batches across fresh sessions, relying on the shared instructions for consistency.',
        },
        {
          letter: 'C',
          text: 'Delegate Stage 1 to the Explore subagent so the verbose cataloging runs in a separate context and only a concise summary returns to the main conversation for Stages 2 and 3.',
        },
        {
          letter: 'D',
          text: 'Stay in the main conversation for all stages and run /compact between stages to reclaim context space.',
        },
      ],
      correct: 'C',
      explanation:
        'The Explore subagent is purpose-built for verbose discovery work. It runs the cataloging in a separate context and returns only a compact summary, preserving the main conversation\'s context window for the collaborative design discussion and the consistent implementation pass where retained context matters most.',
    },
  ],
};
