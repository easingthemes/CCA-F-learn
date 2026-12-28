export const s4 = {
  id: 's4',
  title: 'Developer Productivity with Claude',
  shortTitle: 'Developer Productivity',
  context:
    'You are building tools for developers with the Claude Agent SDK. The agent helps engineers to understand unfamiliar and legacy code, creates boilerplate, and automates repetitive work. It uses the built-in tools (Read, Write, Edit, Bash, Grep, Glob) and connects to internal systems through MCP servers.',
  color: '#00796b',
  questions: [
    {
      id: 1,
      topic: 'Grep for content, Glob for file names',
      domain: 'd2',
      task: '2.5',
      text: 'An engineer wants to remove the function applyLegacyDiscount() from a repository with 2,300 files. First the agent must find every place that calls it. Calls appear in services, scripts and tests, and the file names follow no pattern. Which first step fits best?',
      options: [
        {
          letter: 'A',
          text: 'Use Glob with **/*discount* to list the related files, then Read each of them.',
        },
        {
          letter: 'B',
          text: 'Read the pricing module and follow its imports until all callers are found.',
        },
        {
          letter: 'C',
          text: 'Use Grep to search the file contents for applyLegacyDiscount, then Read the matches that need a closer look.',
        },
        {
          letter: 'D',
          text: 'Start a subagent that reads all source files in batches, notes each call of the function, and returns one combined list to the main agent.',
        },
      ],
      correct: 'C',
      explanation:
        'A function call is content, and Grep searches content. One search returns every file and line with the name, and the agent then reads only the places that matter.',
      wrongExplanations: {
        A: 'Glob matches paths, not content. The callers do not have "discount" in their file names, so most of them would be missed.',
        B: 'Imports of the pricing module show what it uses, not who uses it. The callers point to the module, so this follows the wrong direction.',
        D: 'A subagent protects the main context, but reading 2,300 files is still slow and expensive. A content search gives the same answer in one call.',
      },
    },
    {
      id: 2,
      topic: 'Edit without a unique match: Read and Write',
      domain: 'd2',
      task: '2.5',
      text: 'The agent must change the timeout of one job in a generated YAML file. The file contains 60 job blocks with identical text; only their position tells them apart. Each Edit call fails because the text to replace is found many times, also when the agent includes several lines around it. What is the most reliable way to make this single change?',
      options: [
        {
          letter: 'A',
          text: 'Read the complete file and save it with the one change through Write.',
        },
        {
          letter: 'B',
          text: 'Repeat the Edit call with the same text until the right block is changed.',
        },
        {
          letter: 'C',
          text: 'Let Edit replace all matches at once, because the timeout is probably meant to be the same for all jobs.',
        },
        {
          letter: 'D',
          text: 'Use Grep to find the line number and pass the line number to Edit.',
        },
      ],
      correct: 'A',
      explanation:
        'Edit needs text that appears exactly once. If no unique anchor exists, the fallback is to read the complete file and write it back with the one change.',
      wrongExplanations: {
        B: 'The call fails for a clear reason: the text is not unique. The same call with the same file gives the same error.',
        C: 'This changes 60 jobs when only one was requested. "Probably the same" is a guess about production configuration.',
        D: 'Grep can show the line number, but Edit works by matching text, not by line. The number does not make the anchor unique.',
      },
    },
    {
      id: 3,
      topic: 'Trace usage through wrapper modules',
      domain: 'd2',
      task: '2.5',
      relatedTasks: ['5.4'],
      text: 'Before a refactoring, the agent must find all users of parseInvoice(). A search for this name shows only four callers, but the team knows of more. The function is wrapped by three helper modules, which export it under other names, such as readBill and invoiceFromPdf. How should the agent get a complete list?',
      options: [
        {
          letter: 'A',
          text: 'Search again with a case-insensitive pattern for "invoice" and count all matches as callers.',
        },
        {
          letter: 'B',
          text: 'Read every file that imports anything from the directory of the helper modules, and decide for each one whether it handles invoices.',
        },
        {
          letter: 'C',
          text: 'Report the four callers, because other names mean that other functions are used.',
        },
        {
          letter: 'D',
          text: 'Read the wrapper modules to collect every exported name for the function, then search the codebase for each name.',
        },
      ],
      correct: 'D',
      explanation:
        'The wrappers hide the function behind other names. When the agent knows all exported names, one search per name finds the indirect callers too.',
      wrongExplanations: {
        A: 'This finds many places that only mention invoices, and it misses readBill completely. The result is both too long and incomplete.',
        B: 'Many of these files use other helpers from the same directory. The agent reads much more than needed and still has to know the names to look for.',
        C: 'The wrappers call the same function, so a change to it affects their users. The list would miss exactly the callers that break by surprise.',
      },
    },
    {
      id: 4,
      topic: 'Better MCP tool descriptions against Grep habit',
      domain: 'd2',
      task: '2.4',
      relatedTasks: ['2.1'],
      text: 'Your MCP server has a tool find_symbol. It uses the compiler index, so it knows types and overloads and finds references that a text search misses. Its description is "Finds symbols." In practice the agent almost always uses Grep and reports incomplete reference lists. What should you change first?',
      options: [
        {
          letter: 'A',
          text: 'Remove Grep from the agent, so that it has to use find_symbol.',
        },
        {
          letter: 'B',
          text: 'Describe in detail what find_symbol can do, what it returns, and when it is better than a text search.',
        },
        {
          letter: 'C',
          text: 'Rename the tool to grep_symbols, so that it looks familiar to the model.',
        },
        {
          letter: 'D',
          text: 'Add a PreToolUse hook that stops every Grep call and tells the agent to run the same search with find_symbol instead.',
        },
      ],
      correct: 'B',
      explanation:
        'Claude chooses tools by their descriptions. "Finds symbols" gives no reason to prefer this tool over Grep. A description with its abilities, output and use cases makes the better choice clear.',
      wrongExplanations: {
        A: 'The agent still needs Grep for log messages, comments and configuration. Removing it breaks other tasks to fix one description.',
        C: 'The new name suggests that the tool does the same as Grep. It hides the difference that the model needs to see.',
        D: 'Many Grep calls do not search for symbols at all. A redirect would break them and leaves the unclear description as it is.',
      },
    },
    {
      id: 5,
      topic: 'MCP resource as a content catalog',
      domain: 'd2',
      task: '2.4',
      text: 'An MCP server gives the agent access to 140 internal database schemas. Before each task, the agent makes 10 to 15 calls to list_schemas and describe_table, only to find out what exists. The list of schemas changes about once a month. Which change removes most of these exploratory calls?',
      options: [
        {
          letter: 'A',
          text: 'Raise the turn limit of the agent, so that the exploration at the start does not use up the turns for the real task.',
        },
        {
          letter: 'B',
          text: 'Copy the definitions of all tables from the 140 schemas into the system prompt.',
        },
        {
          letter: 'C',
          text: 'Provide an MCP resource with a catalog of the schemas and a short description of each.',
        },
        {
          letter: 'D',
          text: 'Combine list_schemas and describe_table into one tool that returns everything.',
        },
      ],
      correct: 'C',
      explanation:
        'MCP resources are made for content catalogs. The agent sees what exists before it acts, and calls describe_table only for the schemas that it needs.',
      wrongExplanations: {
        A: 'The agent would still make the same calls. A higher limit only hides the cost of the exploration.',
        B: 'Full definitions of 140 schemas fill the context in every request, although a task needs only a few of them. The copy also gets old.',
        D: 'One call that returns everything produces a huge result, and most of it is irrelevant. The agent would still have to call it for each task.',
      },
    },
    {
      id: 6,
      topic: 'Split a broad tool into clear ones',
      domain: 'd2',
      task: '2.1',
      relatedTasks: ['2.3'],
      text: 'Your agent has a tool analyze_repo with a parameter mode (free text). It can list outdated packages, measure test coverage, or find unused exports. The logs show wrong or invented modes in 30% of the calls, and results in three different formats. Which redesign fixes this best?',
      options: [
        {
          letter: 'A',
          text: 'Create three tools with one purpose each, for example list_outdated_packages, with their own inputs, outputs and descriptions.',
        },
        {
          letter: 'B',
          text: 'Keep the tool and add a second model call that corrects the mode before the tool runs.',
        },
        {
          letter: 'C',
          text: 'Keep the tool, check the mode parameter in the server, and return a generic error when the mode is unknown, so that the agent tries again with another one.',
        },
        {
          letter: 'D',
          text: 'Keep the tool and always run all three analyses, so that no mode is needed.',
        },
      ],
      correct: 'A',
      explanation:
        'The three analyses have different purposes, inputs and results. Separate tools make the choice clear from the name and description, and each tool has one defined output format.',
      wrongExplanations: {
        B: 'A second call adds cost and latency, and it must guess the intention from the same unclear parameter.',
        C: 'A generic error does not say which modes exist. The agent keeps guessing, and the different formats remain.',
        D: 'Every call would take the time of three analyses, and the agent gets two results that nobody asked for.',
      },
    },
    {
      id: 7,
      topic: 'Tool definitions use context before the first message',
      domain: 'd5',
      task: '5.1',
      relatedTasks: ['2.3'],
      text: 'Your agent is connected to eight MCP servers with about 160 tools. Users say that long sessions run out of context early. You measure that about 60,000 tokens are used before the first message, and that a typical task needs four or five tools. What reduces this overhead without removing functions?',
      options: [
        {
          letter: 'A',
          text: 'Summarize the conversation earlier, so that the tool definitions have more space.',
        },
        {
          letter: 'B',
          text: 'List the most important tools in the system prompt and ask the model to ignore all the others, unless a user asks for them.',
        },
        {
          letter: 'C',
          text: 'Keep only the last ten turns of the conversation in each request.',
        },
        {
          letter: 'D',
          text: 'Load tool definitions on demand with tool search, instead of sending all of them in each request.',
        },
      ],
      correct: 'D',
      explanation:
        'Tool definitions are part of the input of every request. With tool search, only the few definitions that a task needs enter the context, and all 160 tools stay available.',
      wrongExplanations: {
        A: 'Summaries shorten the conversation, but the 60,000 tokens are used before the conversation starts. The users would only lose details earlier.',
        B: 'Ignored definitions are still in the request and still count. The instruction even adds a few more tokens.',
        C: 'A sliding window also only affects the conversation. The overhead stays, and older facts are lost.',
      },
    },
    {
      id: 8,
      topic: 'A prohibition belongs in a deny rule',
      domain: 'd3',
      task: '3.1',
      text: 'The project CLAUDE.md says "NEVER read files in config/secrets/". In most sessions Claude Code follows this. Last week, while debugging a login problem, it opened a file there with the Read tool. The security team wants Claude Code itself to block such reads for everyone on the project. What should you do?',
      options: [
        {
          letter: 'A',
          text: 'Move the sentence to the top of CLAUDE.md and explain why it matters.',
        },
        {
          letter: 'B',
          text: 'Add a deny rule for Read on config/secrets/** to the project settings file in the repository.',
        },
        {
          letter: 'C',
          text: 'Move the sentence to its own rule file in .claude/rules/, with a path pattern for config/secrets/** in the frontmatter.',
        },
        {
          letter: 'D',
          text: 'Ask each developer to add the sentence to ~/.claude/CLAUDE.md as well.',
        },
      ],
      correct: 'B',
      explanation:
        'This is a prohibition, so it needs enforced configuration. Claude Code checks permission rules itself, whatever the model decides, and the project settings file applies to the whole team.',
      wrongExplanations: {
        A: 'Position and reasons can improve how often the model follows the rule. CLAUDE.md is still only context, and one miss is too many here.',
        C: 'A path rule only decides when the text is loaded. It would even load only when Claude already works with a file in this directory.',
        D: 'The same instruction in a second file is still an instruction. It also depends on each developer to add it.',
      },
    },
    {
      id: 9,
      topic: 'Preference, prohibition or action: choose the mechanism',
      domain: 'd3',
      task: '3.1',
      relatedTasks: ['1.5'],
      text: 'Your team has three requirements for Claude Code: (1) prefer small functions with descriptive names, (2) never run terraform apply, (3) run the formatter after every file edit. Where does each one belong?',
      options: [
        {
          letter: 'A',
          text: 'All three in CLAUDE.md, with (2) and (3) marked as critical.',
        },
        {
          letter: 'B',
          text: '(1) as a hook, (2) in CLAUDE.md, (3) as a permission rule.',
        },
        {
          letter: 'C',
          text: '(1) in CLAUDE.md, (2) as a deny rule, (3) as a PostToolUse hook.',
        },
        {
          letter: 'D',
          text: '(1) in CLAUDE.md, (2) as a PostToolUse hook, (3) as a permission allow rule for the formatter.',
        },
      ],
      correct: 'C',
      explanation:
        'The kind of requirement decides. A preference is guidance for the model, so CLAUDE.md fits. A prohibition needs a deny rule. An action that must run every time needs a hook, because a hook does not depend on the model remembering it.',
      wrongExplanations: {
        A: 'Words like "critical" do not enforce anything. Requirements (2) and (3) must hold every time, not only most of the time.',
        B: 'A hook can not judge good names well, CLAUDE.md can not block a command, and a permission rule never starts an action.',
        D: 'PostToolUse runs after the tool, so terraform apply would already be done. An allow rule only permits the formatter, it does not run it.',
      },
    },
    {
      id: 10,
      topic: 'Resume a session after some files changed',
      domain: 'd1',
      task: '1.7',
      text: 'Yesterday an engineer analyzed a payment service with the agent in a named session. About 40 files were read. Overnight, a colleague merged a change to two of these files. The engineer wants to continue the analysis today. What is the best approach?',
      options: [
        {
          letter: 'A',
          text: 'Resume the session by name and tell the agent which two files changed.',
        },
        {
          letter: 'B',
          text: 'Resume the session by name and continue directly, because the agent notices changed files by itself.',
        },
        {
          letter: 'C',
          text: 'Start a new session and let the agent read all 40 files again.',
        },
        {
          letter: 'D',
          text: 'Fork the session and work in the fork, because a fork reloads the files.',
        },
      ],
      correct: 'A',
      explanation:
        'Most of the earlier context is still valid, so resuming saves work. The old results for two files are out of date, and the agent needs to know this to analyze them again.',
      wrongExplanations: {
        B: 'The old file contents are in the conversation as normal tool results. Without a hint, the agent has no reason to doubt them.',
        C: 'This is safe, but it repeats the work for 38 files that did not change. It makes sense when most of the results are out of date.',
        D: 'A fork copies the conversation, including the old tool results. It does not read any file again.',
      },
    },
    {
      id: 11,
      topic: 'Fork a session to compare two designs',
      domain: 'd1',
      task: '1.7',
      text: 'The agent spent 50 minutes on the analysis of a legacy reporting module. The team now wants to compare two designs: an event-based one and one with scheduled jobs. Both need the complete analysis, but the ideas of one design must not influence the other. How should you set this up?',
      options: [
        {
          letter: 'A',
          text: 'Work out both designs one after the other in the same session.',
        },
        {
          letter: 'B',
          text: 'Start two new sessions, and let each one analyze the module again.',
        },
        {
          letter: 'C',
          text: 'Ask for both designs in one prompt, with a comparison table and a recommendation at the end.',
        },
        {
          letter: 'D',
          text: 'Create two forks of the analyzed session and work out one design in each.',
        },
      ],
      correct: 'D',
      explanation:
        'A fork starts with the full history and then continues on its own. Both branches share the same analysis, and neither one sees the design work of the other.',
      wrongExplanations: {
        A: 'The second design would be written with the first one in the context. The ideas mix, and the comparison is not fair.',
        B: 'The separation is good, but 50 minutes of analysis are done twice. The two sessions may also come to different findings about the module.',
        C: 'Both designs are created in the same context, so they influence each other. There is also less room to work out each of them.',
      },
    },
    {
      id: 12,
      topic: 'Adaptive plan for an open investigation',
      domain: 'd1',
      task: '1.6',
      text: 'A nightly billing job without documentation fails about once a week, each time with a different error. You design an agent workflow to find the cause. Nobody knows which systems are involved. Which decomposition fits this task?',
      options: [
        {
          letter: 'A',
          text: 'A fixed chain of five prompts, always in the same order: read the code, read the logs, check the database, check the network, write the report.',
        },
        {
          letter: 'B',
          text: 'Start with the structure of the job and the latest failures, then create and reorder subtasks from what each step shows.',
        },
        {
          letter: 'C',
          text: 'One prompt per source file, followed by a pass that combines all results.',
        },
        {
          letter: 'D',
          text: 'One long prompt that asks for the root cause and lists all possible systems.',
        },
      ],
      correct: 'B',
      explanation:
        'In an open investigation, each finding decides what to look at next. An adaptive plan starts small, follows the evidence, and can add or drop subtasks on the way.',
      wrongExplanations: {
        A: 'A fixed chain is good when the steps are known. Here it spends effort on systems that may not be involved and has no step for unexpected findings.',
        C: 'This fits a review, where each file needs the same check. A failure that changes from week to week may not be visible in any single file.',
        D: 'One prompt gives no intermediate results to react to. The model must guess before it has seen any evidence.',
      },
    },
    {
      id: 13,
      topic: 'Crash recovery with saved agent state',
      domain: 'd5',
      task: '5.4',
      relatedTasks: ['1.7'],
      text: 'A coordinator and four subagents document a monorepo. A run takes three hours. Twice the process crashed after about two hours, and everything started again from zero. How should you design the system, so that a restart continues the work?',
      options: [
        {
          letter: 'A',
          text: 'Save the complete transcript of all agents on disk after each step, and load all of it into the coordinator after a crash.',
        },
        {
          letter: 'B',
          text: 'Run the documentation in a single agent, because one process is easier to restart.',
        },
        {
          letter: 'C',
          text: 'Let each agent save its state as structured data in a known place, and let the coordinator load this manifest at the start.',
        },
        {
          letter: 'D',
          text: 'Send a summary of the finished work to the coordinator every 30 minutes and keep it in its context.',
        },
      ],
      correct: 'C',
      explanation:
        'Structured state outside the conversation survives a crash. The manifest shows what is finished, so the coordinator assigns only the open parts and gives each subagent the findings that it needs.',
      wrongExplanations: {
        A: 'Two hours of transcripts from five agents fill the context, and most of it is tool output. The coordinator still has to work out what is finished.',
        B: 'A single agent can crash too, and it would lose its progress in the same way. It also gives up the parallel work and the separate contexts.',
        D: 'The context of the coordinator is lost in the crash as well. The only copy of the state must not be in the memory of the process.',
      },
    },
    {
      id: 14,
      topic: 'Pass findings to a subagent explicitly',
      domain: 'd1',
      task: '1.3',
      relatedTasks: ['1.2'],
      text: 'The coordinator found out that a service uses a self-written retry library and that three endpoints must not be retried. Then it starts a subagent with the prompt "Write the client code for the endpoints that we discussed." The subagent adds retries to all endpoints and uses a public package. What is the cause, and what fixes it?',
      options: [
        {
          letter: 'A',
          text: 'The subagent does not see the earlier conversation. Put the findings into its prompt.',
        },
        {
          letter: 'B',
          text: 'The model of the subagent is too small. Use the same model as for the coordinator.',
        },
        {
          letter: 'C',
          text: 'The subagent has too many tools. Remove the package search, so that it can not find public packages.',
        },
        {
          letter: 'D',
          text: 'The prompt is not strict enough. Add "follow all earlier decisions exactly".',
        },
      ],
      correct: 'A',
      explanation:
        'A subagent starts with its own context and gets only what its prompt contains. "That we discussed" means nothing to it. The coordinator must pass on the complete findings.',
      wrongExplanations: {
        B: 'A larger model does not know the decisions either. It would only guess with more confidence.',
        C: 'Without the search, the subagent still does not know the internal library or the three special endpoints. It would write its own solution.',
        D: 'The subagent never saw the earlier decisions, so it can not follow them. A stricter tone does not add the missing information.',
      },
    },
    {
      id: 15,
      topic: 'Direct execution for a small, clear change',
      domain: 'd3',
      task: '3.4',
      text: 'A ticket says: "The export endpoint accepts a negative page size. Return a 400 error for values below 1." The validation is in one function, similar checks are already next to it, and there is an existing test file. How should the engineer use Claude Code?',
      options: [
        {
          letter: 'A',
          text: 'Use plan mode first, compare several designs for the validation, and let the team choose one before any code changes.',
        },
        {
          letter: 'B',
          text: 'Start an Explore subagent to map how all endpoints validate their input.',
        },
        {
          letter: 'C',
          text: 'Write a detailed design document and let Claude Code implement it step by step.',
        },
        {
          letter: 'D',
          text: 'Use direct execution: describe the check and the expected error, and ask for a test case.',
        },
      ],
      correct: 'D',
      explanation:
        'The task is small, the place is known, and there is only one sensible solution. Direct execution with a clear description and a test is the shortest safe way.',
      wrongExplanations: {
        A: 'Plan mode is useful when there are several approaches or many files. Here the existing checks already show the pattern.',
        B: 'The change affects one function. A map of all endpoints answers a question that nobody asked.',
        C: 'The document would take longer than the change. The ticket already contains the complete requirement.',
      },
    },
  ],
};
