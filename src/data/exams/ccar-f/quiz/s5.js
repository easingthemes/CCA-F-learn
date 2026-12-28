export const s5 = {
  id: 's5',
  title: 'Claude Code for Continuous Integration',
  shortTitle: 'CI/CD Integration',
  context:
    'You are setting up Claude Code within your team\'s CI/CD pipeline. The system performs automated code reviews, generates test suggestions, and provides feedback on pull requests. You need to design prompts that deliver useful feedback while keeping false positives low.',
  color: '#e88c30',
  questions: [
    {
      id: 1,
      topic: 'Batch or real-time per CI job',
      domain: 'd4',
      task: '4.5',
      text: 'Your pipeline uses Claude for three distinct jobs: (1) a lint-and-logic check on every pull request that gates merging, (2) a full dependency vulnerability scan that runs on a Saturday schedule, and (3) automated documentation generation triggered each night for modules changed that day. The Message Batches API cuts costs by 50% but may take up to 24 hours. You want to minimize spend without hurting developer workflow. Which pairing of each job to its API mode is correct?',
      options: [
        {
          letter: 'A',
          text: 'Use real-time calls for the PR lint-and-logic check; use the Message Batches API for the weekly vulnerability scan and nightly documentation generation.',
        },
        {
          letter: 'B',
          text: 'Use real-time calls for the PR lint-and-logic check and nightly documentation generation; use the Message Batches API only for the weekly vulnerability scan.',
        },
        {
          letter: 'C',
          text: 'Use real-time calls for all three jobs for predictable latency, and offset costs with prompt caching.',
        },
        {
          letter: 'D',
          text: 'Use the Message Batches API for all three jobs to capture the full 50% savings, polling for results in each workflow.',
        },
      ],
      correct: 'A',
      explanation:
        'The PR check blocks developers and demands immediate results via real-time calls. The weekly vulnerability scan and nightly documentation generation both run on fixed schedules with no one waiting, so they can comfortably absorb the up-to-24-hour batch window and capture the 50% cost reduction.',
      wrongExplanations: {
        B: 'This correctly uses real-time calls for the latency-sensitive PR check but leaves money on the table by paying full price for nightly documentation generation, a scheduled job that can easily tolerate batch processing times.',
        C: 'Prompt caching lowers the price of repeated input, but two of the three jobs have no one waiting. They pay full price for speed that nobody needs.',
        D: 'The PR check blocks the merge. A result that may take up to 24 hours stops the developers, and polling does not make it faster.',
      },
    },
    {
      id: 2,
      topic: 'Exact criteria instead of "correct and complete"',
      domain: 'd4',
      task: '4.1',
      relatedTasks: ['4.2'],
      text: 'Your automated review scans error-handling blocks. The prompt tells Claude to "verify that error handling is correct and complete." The system frequently flags acceptable patterns (catch blocks that log and re-throw, intentionally empty catches with explanatory comments) while overlooking handlers that silently swallow exceptions and return stale data. What change fixes the root cause of this inconsistency?',
      options: [
        {
          letter: 'A',
          text: 'Add few-shot examples of poor error handling so the model can pattern-match similar issues',
        },
        {
          letter: 'B',
          text: 'Define precise criteria: flag error handlers only when they suppress exceptions without logging, re-throwing, or returning an explicit error state',
        },
        {
          letter: 'C',
          text: 'Provide git history so Claude can spot error handlers added hastily in recent commits',
        },
        {
          letter: 'D',
          text: 'Pre-filter catch blocks that contain comments or logging before sending them to Claude',
        },
      ],
      correct: 'B',
      explanation:
        'Replacing the vague "correct and complete" instruction with a precise definition of what constitutes a problem—suppressing exceptions without logging, re-throwing, or returning an error state—eliminates both false positives on acceptable patterns and false negatives on genuinely dangerous handlers.',
      wrongExplanations: {
        A: 'Examples of bad code help, but the instruction still does not define the problem. The acceptable patterns would still be flagged.',
        C: 'The age or author of a change does not show whether the handler is wrong. Git history adds context but no definition.',
        D: 'A comment or a log line does not make a handler safe. The filter would hide some of the dangerous handlers from the review.',
      },
    },
    {
      id: 3,
      topic: 'Switch off the noisy categories first',
      domain: 'd4',
      task: '4.1',
      text: 'Your automated review produces findings in four categories. Bug detection and security findings have a 6% false positive rate, while code complexity findings have 45% and formatting findings have 55%.\n\nDevelopers have started ignoring all review output because "most of it is noise." The unreliable categories are eroding confidence in the accurate ones. How do you best restore trust while keeping the system useful?',
      options: [
        {
          letter: 'A',
          text: 'Leave all categories active and gradually improve each one with better few-shot examples over the next sprint.',
        },
        {
          letter: 'B',
          text: 'Lower the sensitivity uniformly across every category until the aggregate false positive rate is acceptable.',
        },
        {
          letter: 'C',
          text: 'Show a confidence percentage alongside each finding and let developers filter by threshold.',
        },
        {
          letter: 'D',
          text: 'Turn off the high-noise categories (complexity, formatting) immediately and keep only bug detection and security active while you refine the prompts for the disabled categories.',
        },
      ],
      correct: 'D',
      explanation:
        'Immediately removing the noisy categories stops the trust bleed by ensuring every finding developers see is highly likely to be real. The valuable bug-detection and security checks continue providing value while you iterate on the prompts for complexity and formatting before re-enabling them.',
      wrongExplanations: {
        A: 'The developers keep seeing the noise for another sprint. Trust is lost now, and it is hard to win back.',
        B: 'The problem is in two categories. Lower sensitivity everywhere also drops real bugs and security findings, which work well.',
        C: 'The developers would have to sort the noise themselves. Self-reported confidence is also not calibrated, so the filter is not reliable.',
      },
    },
    {
      id: 4,
      topic: 'No tool loop inside a batch request',
      domain: 'd4',
      task: '4.5',
      text: 'Your security scanner works in multiple rounds: Claude examines a source file, then uses a tool to request dependency manifests, lock files, or configuration files it needs for deeper analysis before issuing its final verdict. You define a tool that supplies these files on demand. You are considering switching this workflow to the Message Batches API to save on costs.\n\nWhat is the key technical barrier to using batch processing here?',
      options: [
        {
          letter: 'A',
          text: 'The batch API does not allow tool schemas to be included in the request payload.',
        },
        {
          letter: 'B',
          text: 'The fire-and-forget nature of batch requests means there is no way to run a tool mid-request and feed its output back for Claude to continue reasoning.',
        },
        {
          letter: 'C',
          text: 'Batch responses are returned in random order, making it impossible to correlate results with the original requests.',
        },
        {
          letter: 'D',
          text: 'The up-to-24-hour turnaround is too slow for a security gate, although the multi-turn workflow would technically work in batch mode.',
        },
      ],
      correct: 'B',
      explanation:
        'Batch processing is fire-and-forget: once a request is submitted, there is no channel to intercept a tool-use request, execute the tool, and return results for Claude to continue. This makes iterative tool-calling workflows fundamentally incompatible with batch mode.',
      wrongExplanations: {
        A: 'Tool definitions are allowed in batch requests. What is missing is a way to run your tool and send the result back within the same request.',
        C: 'The order of the results is not guaranteed, but each result has its custom_id. Matching them is easy.',
        D: 'Latency is a practical concern, but the claim that the workflow would otherwise function is wrong. The core issue is architectural: batch mode cannot support the back-and-forth tool-calling loop, regardless of turnaround speed.',
      },
    },
    {
      id: 5,
      topic: 'Batch processing for the overnight audit',
      domain: 'd4',
      task: '4.5',
      text: 'Your CI setup has two Claude-powered review stages: a required status check that must pass before a PR can merge, and an "extended audit" that kicks off after midnight, polls for batch results, then posts detailed recommendations the next morning. You want to cut API costs with the Message Batches API (50% savings, up to 24-hour turnaround, poll-based). Which stage should use batch processing?',
      options: [
        {
          letter: 'A',
          text: 'Extended audit only',
        },
        {
          letter: 'B',
          text: 'Neither stage',
        },
        {
          letter: 'C',
          text: 'Both stages',
        },
        {
          letter: 'D',
          text: 'Required status check only',
        },
      ],
      correct: 'A',
      explanation:
        'The extended audit already runs overnight with no one waiting, tolerates high latency, and uses polling—a perfect match for the Message Batches API. The required status check blocks developers and must return quickly, ruling out batch mode.',
      wrongExplanations: {
        B: 'The audit runs at night, already polls and has no reader until morning. Not using the batch discount there wastes money.',
        C: 'The status check must pass before a merge. With batch processing, a developer could wait up to 24 hours for it.',
        D: 'This is the wrong way around. The blocking check needs a fast answer, and the audit is the job that can wait.',
      },
    },
    {
      id: 6,
      topic: '--output-format json with --json-schema',
      domain: 'd3',
      task: '3.6',
      text: 'Your CI job invokes the Claude Code CLI in --print mode with CLAUDE.md for project context. The resulting reviews are high quality, but developers struggle to act on them because Claude returns free-form paragraphs. Your team wants to automatically create individual inline comments on the PR at the exact changed lines, which requires machine-readable data containing the file path, line number, severity, and a concrete fix. What is the best approach?',
      options: [
        {
          letter: 'A',
          text: 'Add formatting rules to the review prompt requiring each finding to use a parseable template like [FILE:path] [LINE:n] [SEV:level] …',
        },
        {
          letter: 'B',
          text: 'Keep the narrative output and add a second Claude call that converts it into a structured JSON array of findings.',
        },
        {
          letter: 'C',
          text: 'Add an "Output Format" section to CLAUDE.md with sample structured findings so Claude picks up the pattern from project context.',
        },
        {
          letter: 'D',
          text: 'Pass --output-format json and --json-schema to the CLI to enforce a strict JSON schema, then parse the output to post inline comments via the GitHub API.',
        },
      ],
      correct: 'D',
      explanation:
        'The `--output-format json` and `--json-schema` CLI flags enforce structured output at the tool level, guaranteeing valid JSON with the required fields. This is the most reliable approach because it uses native CLI capabilities purpose-built for structured output rather than relying on prompt-level formatting hints.',
      wrongExplanations: {
        A: 'A text template is only a request. Sooner or later a finding has another format, and the parser fails or loses it.',
        B: 'The second call costs extra and has to guess line numbers or severities that the text does not state clearly.',
        C: 'CLAUDE.md gives context, it does not enforce a format. The output will often look right, but the pipeline needs it every time.',
      },
    },
    {
      id: 7,
      topic: 'Existing tests in the context',
      domain: 'd3',
      task: '3.6',
      text: 'Your CI job suggests new unit tests for each PR. On a PR adding a payment retry mechanism, Claude proposes 12 test cases, but the team finds that 7 of them duplicate scenarios already present in the existing test file. How do you most effectively reduce these redundant suggestions?',
      options: [
        {
          letter: 'A',
          text: 'Add a post-processing step that compares suggestion descriptions against existing test names using keyword overlap',
        },
        {
          letter: 'B',
          text: 'Tell Claude to suggest only negative-path and boundary tests, skipping happy-path scenarios',
        },
        {
          letter: 'C',
          text: 'Cap the number of suggestions at 5, assuming Claude will surface the highest-value ones first',
        },
        {
          letter: 'D',
          text: 'Include the current test file in the prompt context so Claude can see which scenarios are already covered',
        },
      ],
      correct: 'D',
      explanation:
        'Providing the existing test file lets Claude see what is already covered and reason about which additional tests would be genuinely new. This addresses the root cause—lack of information about existing coverage—rather than applying brittle post-hoc filters.',
      wrongExplanations: {
        A: 'Keyword matching between suggestion descriptions and existing test names is fragile: semantically identical tests described with different wording would slip through. This treats the symptom instead of the root cause.',
        B: 'The category of a test does not show whether it exists. Boundary tests can be duplicates too, and missing happy-path tests would never be suggested.',
        C: 'A cap reduces the number, not the share of duplicates. Without the test file, Claude can not know which five are new.',
      },
    },
    {
      id: 8,
      topic: 'Document test standards and fixtures in CLAUDE.md',
      domain: 'd3',
      task: '3.6',
      relatedTasks: ['3.1'],
      text: 'A CI job uses claude -p to write tests for changed files. The tests run, but developers delete most of them. They check simple getters, and they build their own test customers, although the repository has a folder with shared fixtures. The prompt of the job says only "Write useful tests for the changed files." What improves the tests most?',
      options: [
        {
          letter: 'A',
          text: 'Let the job write twice as many tests, and keep those that raise the coverage',
        },
        {
          letter: 'B',
          text: 'Run the job with --max-turns 3, so that Claude writes only the most important tests',
        },
        {
          letter: 'C',
          text: 'Describe in CLAUDE.md what a valuable test is, and which fixtures exist',
        },
        {
          letter: 'D',
          text: 'Let developers rate each test, and send the ratings to the team every month',
        },
      ],
      correct: 'C',
      explanation:
        'Claude does not know what the team values and which fixtures exist. CLAUDE.md gives this project context to each run in CI, so the tests can follow the standards and use the shared data.',
      wrongExplanations: {
        A: 'Tests of getters also raise the coverage. More tests of the same kind mean more work for the developers.',
        B: 'A turn limit stops long runs. It does not tell Claude which tests are important.',
        D: 'The ratings never reach Claude, so the next run makes the same mistakes.',
      },
    },
    {
      id: 9,
      topic: 'Few-shot examples for a fixed output format',
      domain: 'd4',
      task: '4.2',
      text: 'Your review pipeline catches real bugs, but developers complain the output is not actionable. Comments read like "possible race condition in worker pool" or "suboptimal query plan" with no guidance on what to change. Adding a prompt instruction like "always provide a concrete fix" yields inconsistent results—some findings are detailed, others remain vague. Which technique most reliably produces uniform, actionable feedback?',
      options: [
        {
          letter: 'A',
          text: 'Provide 3-4 few-shot examples demonstrating the exact output structure: identified issue, file and line, and a specific code-level fix',
        },
        {
          letter: 'B',
          text: 'Split into two passes—one to detect issues, another to generate fixes—so each prompt can specialize',
        },
        {
          letter: 'C',
          text: 'Make the existing instructions even more granular, spelling out every required field (location, issue type, severity, remediation) in the prompt',
        },
        {
          letter: 'D',
          text: 'Increase the amount of surrounding source code in context so Claude has enough information to suggest concrete fixes',
        },
      ],
      correct: 'A',
      explanation:
        'Few-shot examples are the most reliable way to lock in a consistent output format when instructions alone produce variable quality. Concrete examples give the model an unambiguous pattern to replicate, which outperforms increasingly detailed but still abstract written rules.',
      wrongExplanations: {
        B: 'Two passes double the calls, and the second one has the same problem: nothing shows it what a concrete fix should look like.',
        C: 'The scenario states that detailed instructions already failed to produce consistent output. Adding even more granular instructions repeats the same approach with diminishing returns—abstract rules are inherently less reliable than concrete examples for format consistency.',
        D: 'Some findings are already detailed, so the context is sufficient. What varies is the form of the answer.',
      },
    },
    {
      id: 10,
      topic: 'Independent instance for the review',
      domain: 'd4',
      task: '4.6',
      text: 'Your team uses Claude Code to refactor modules, but a recurring problem appears: subtle regressions—renamed internal APIs that break downstream callers, removed fallbacks that matter in production—are only caught when a different engineer reviews the PR. Claude\'s extended thinking trace shows it evaluated those risks and decided its changes were safe. How do you directly address this self-review blind spot?',
      options: [
        {
          letter: 'A',
          text: 'Run a separate, independent Claude Code instance to review the diff without access to the refactoring session\'s reasoning.',
        },
        {
          letter: 'B',
          text: 'Feed the full test suite and API docs into the refactoring prompt so Claude has better context during generation.',
        },
        {
          letter: 'C',
          text: 'Turn on extended thinking with a higher budget so Claude deliberates longer before finalizing changes.',
        },
        {
          letter: 'D',
          text: 'Add a self-review instruction telling Claude to challenge its own refactoring decisions before outputting the final diff.',
        },
      ],
      correct: 'A',
      explanation:
        'A second, independent Claude instance reviewing the diff without the original reasoning eliminates confirmation bias—the root cause. Just like a fresh human reviewer, it evaluates the changes on their own merits rather than inheriting the original session\'s rationalization.',
      wrongExplanations: {
        B: 'Better input can prevent some mistakes, but the same session still judges its own work. The blind spot stays.',
        C: 'The trace shows that Claude already thought about the risks and accepted them. More thinking in the same context tends to confirm the decision.',
        D: 'Self-review within the same context cannot overcome confirmation bias. The scenario explicitly shows Claude already evaluated these risks and concluded its approach was correct; asking it to self-critique in the same session will likely reproduce the same conclusions.',
      },
    },
    {
      id: 11,
      topic: 'Reasoning and confidence inside each finding',
      domain: 'd4',
      task: '4.6',
      relatedTasks: ['4.2'],
      text: 'Your review pipeline averages 18 findings per PR with a 35% false positive rate. The main pain point is triage time: developers must expand each collapsed finding to read Claude\'s rationale before deciding to act or dismiss. Your CLAUDE.md already covers acceptable coding patterns thoroughly, and management has ruled out any approach that hides findings from developers. What change best reduces the triage burden?',
      options: [
        {
          letter: 'A',
          text: 'Have Claude embed its reasoning summary and a confidence level directly in each finding so developers can triage at a glance',
        },
        {
          letter: 'B',
          text: 'Build a post-processor that learns from historical dismissals and auto-suppresses findings matching past false positive signatures',
        },
        {
          letter: 'C',
          text: 'Set a confidence threshold so only high-confidence findings reach developers, suppressing uncertain ones automatically',
        },
        {
          letter: 'D',
          text: 'Group findings into "must-fix" and "optional" buckets with different review expectations',
        },
      ],
      correct: 'A',
      explanation:
        'Surfacing reasoning and confidence inline lets developers evaluate each finding instantly without expanding it. All findings remain visible (satisfying the no-filtering constraint), but triage becomes dramatically faster because the rationale is immediately available.',
      wrongExplanations: {
        B: 'Automatic suppression hides findings, and management has ruled that out. A new real bug could also look like an old false positive.',
        C: 'This hides the uncertain findings, which is not allowed here. Showing the confidence is fine, filtering by it is not.',
        D: 'Bucketing findings into priority tiers reorganizes the list but does not reduce per-finding investigation time. Developers still need to read Claude\'s reasoning for each item to decide whether to act, so the core bottleneck remains.',
      },
    },
    {
      id: 12,
      topic: 'Severity levels with code examples',
      domain: 'd4',
      task: '4.1',
      relatedTasks: ['4.2'],
      text: 'Your review system assigns inconsistent priority labels—equivalent issues like unvalidated user input get "high" in one PR and "low" in another. Teams cannot tell which findings demand immediate attention. How do you most effectively improve labeling consistency?',
      options: [
        {
          letter: 'A',
          text: 'Ask Claude to explain its priority reasoning for each finding, then have a human reviewer adjust labels based on that reasoning',
        },
        {
          letter: 'B',
          text: 'Provide explicit priority definitions in the prompt with concrete code snippets illustrating each level',
        },
        {
          letter: 'C',
          text: 'Instruct Claude to rank findings relative to each other within the same PR so the worst issue always gets the highest priority',
        },
        {
          letter: 'D',
          text: 'Create a lookup table in CLAUDE.md mapping each issue category to a fixed priority and instruct Claude to use it',
        },
      ],
      correct: 'B',
      explanation:
        'Explicit priority definitions paired with concrete code examples remove the ambiguity that causes inconsistency. This gives the model clear, repeatable reference points for each level, producing more predictable classifications.',
      wrongExplanations: {
        A: 'A person has to correct every label, and the next run is inconsistent again. The model never gets a clear definition.',
        C: 'A ranking inside one PR says nothing about other PRs. The worst issue of a harmless PR would get the highest priority.',
        D: 'A fixed category-to-priority lookup ignores context: the same issue type can be critical or minor depending on the code path and exposure. This rigid mapping oversimplifies the problem and can produce inaccurate labels.',
      },
    },
    {
      id: 13,
      topic: 'Earlier findings in the next review',
      domain: 'd3',
      task: '3.6',
      text: 'Your review pipeline runs on every push to a PR. After the first run surfaces 10 findings, the developer pushes fixes. The second run reports 7 findings, but 4 of them repeat comments on code the developer already corrected. How do you eliminate this redundant feedback without reducing review thoroughness?',
      options: [
        {
          letter: 'A',
          text: 'Feed the previous run\'s findings into the new prompt and instruct Claude to report only new or still-open issues.',
        },
        {
          letter: 'B',
          text: 'Add a deduplication filter that drops any finding whose file path and description match a previous comment.',
        },
        {
          letter: 'C',
          text: 'Limit the review scope to only files changed in the latest push, ignoring files from earlier commits.',
        },
        {
          letter: 'D',
          text: 'Only run reviews on the first push and the final pre-merge state, skipping intermediate pushes.',
        },
      ],
      correct: 'A',
      explanation:
        'Including prior findings in context lets Claude intelligently distinguish fixed issues from persisting ones, maintaining full analysis depth while eliminating redundant comments on already-resolved code.',
      wrongExplanations: {
        B: 'A text match can not tell a fixed issue from one that is still open. It would also drop real findings, for example after a fix that did not work.',
        C: 'A new push can break code in files that it does not touch. The narrow scope misses these problems.',
        D: 'Developers get no feedback while they work. Problems from the pushes in between show up only at the end.',
      },
    },
    {
      id: 14,
      topic: 'Examples for a judgment that rules do not cover',
      domain: 'd4',
      task: '4.2',
      relatedTasks: ['4.1'],
      text: 'The review prompt says: "Report a missing null check only if the value can really be null." The rule is right, but the results vary. Claude reports values that a validator in the same file already checked, and it misses values from an external API. Longer versions of the rule did not help. What do you try next?',
      options: [
        {
          letter: 'A',
          text: 'Remove null checks from the review, because they cannot be judged automatically',
        },
        {
          letter: 'B',
          text: 'Tell Claude to report only cases in which it is at least 90% sure',
        },
        {
          letter: 'C',
          text: 'Add a few code examples of both kinds, each with the reason for the decision',
        },
        {
          letter: 'D',
          text: 'Add a list of all functions in the repository that can return null',
        },
      ],
      correct: 'C',
      explanation:
        'The border is a matter of judgment, and more text did not make it clearer. Examples of real problems and of acceptable code, with the reason, show how to decide, and Claude can apply this to new code.',
      wrongExplanations: {
        A: 'The missed values from the external API are real bugs. Removing the category gives up the useful findings too.',
        B: 'Claude is already sure about wrong findings. A confidence limit does not explain where the border is.',
        D: 'The list is long and gets old with each commit. It also does not show when a value was already checked.',
      },
    },
    {
      id: 15,
      topic: 'Add a pass for problems between files',
      domain: 'd4',
      task: '4.6',
      relatedTasks: ['1.6'],
      text: 'Your review job starts one Claude call for each changed file, and the comments are detailed. Last week, a pull request changed the unit of a duration from seconds to milliseconds in one file. Another changed file still passed seconds. Both files looked right alone, and the review found nothing. What is missing?',
      options: [
        {
          letter: 'A',
          text: 'A second call for each file, so that every file is checked twice',
        },
        {
          letter: 'B',
          text: 'A separate pass that gets the changes of all files and checks how they work together',
        },
        {
          letter: 'C',
          text: 'A stronger model for the calls, because it knows more about time units',
        },
        {
          letter: 'D',
          text: 'A longer list of bug types in the prompt of each call',
        },
      ],
      correct: 'B',
      explanation:
        'The error exists only between the two files, so no call that sees one file can find it. A second kind of pass looks at the data flow across all changes, and the passes per file keep their depth.',
      wrongExplanations: {
        A: 'The second call sees the same single file. It can repeat the check, but the other file is still missing.',
        C: 'The model cannot find a conflict with a file that is not in its input.',
        D: '"Wrong unit" in the list does not help, because each file is correct when you look at it alone.',
      },
    },
    {
      id: 16,
      topic: 'Turn and budget limits for pipeline runs',
      domain: 'd3',
      task: '3.6',
      text: 'A nightly job runs claude -p to repair failing tests. One night it repeated the same fix for hours, and only the 6-hour timeout of the CI job ended it, after 180 dollars of API cost. You want Claude Code itself to stop such a run early. What do you add?',
      options: [
        {
          letter: 'A',
          text: 'A sentence in the prompt: "Stop when you make no progress."',
        },
        {
          letter: 'B',
          text: 'A shorter timeout of 30 minutes for the CI job.',
        },
        {
          letter: 'C',
          text: 'The flag --output-format json, so that a script can check the cost after the run.',
        },
        {
          letter: 'D',
          text: 'The flags --max-turns and --max-budget-usd.',
        },
      ],
      correct: 'D',
      explanation:
        '--max-turns limits the agentic turns and --max-budget-usd the spend of a non-interactive run. Claude Code checks both itself and stops the run. Choose values a little above a normal run. The spend can go a little over the limit, so do not set the budget to the last dollar that you have.',
      wrongExplanations: {
        A: 'A model that is stuck in a loop often believes that it makes progress. The instruction is not a limit.',
        B: 'A timeout measures time, not turns or cost, and it kills the job from outside. A slow but good run would be stopped too.',
        C: 'The JSON output reports the cost when the run is over. The money is already spent then.',
      },
    },
    {
      id: 17,
      topic: 'Append to the system prompt, do not replace it',
      domain: 'd3',
      task: '3.6',
      text: 'Your pipeline should always write its review comments in Japanese and mention the ticket number. A colleague added --system-prompt "Write in Japanese and mention the ticket number." The language is right now, but Claude Code handles files and tools noticeably worse than before. What is the cause and the fix?',
      options: [
        {
          letter: 'A',
          text: 'The flag replaced the complete default system prompt. Use --append-system-prompt for the additional rules.',
        },
        {
          letter: 'B',
          text: 'Claude Code works worse in Japanese. Create the review in English and translate it in a second step.',
        },
        {
          letter: 'C',
          text: 'The flag works only in interactive mode. Put the rules into the prompt after -p.',
        },
        {
          letter: 'D',
          text: 'The instruction is too short. Write a longer --system-prompt with more details about the review.',
        },
      ],
      correct: 'A',
      explanation:
        '--system-prompt replaces the default prompt, including its guidance for tools and safety. --append-system-prompt keeps this guidance and adds your two rules at the end.',
      wrongExplanations: {
        B: 'The problem started with the flag, not with the language. A translation step adds cost and leaves the missing guidance as it is.',
        C: 'Both system prompt flags work with -p. The Japanese output shows that the flag had an effect.',
        D: 'You would have to write the default guidance again yourself and keep it up to date. Two extra rules do not need that.',
      },
    },
    {
      id: 18,
      topic: 'REVIEW.md for rules that only concern reviews',
      domain: 'd3',
      task: '3.6',
      relatedTasks: ['4.1'],
      text: 'The automated code review of your repository comments on generated files in src/gen/ and marks naming issues as important. Developers use Claude Code in the same repository for daily work, with a well-kept CLAUDE.md. You want to change only what the review reports and how severe it is. Where do these instructions belong?',
      options: [
        {
          letter: 'A',
          text: 'In CLAUDE.md, in a section "Code review".',
        },
        {
          letter: 'B',
          text: 'In ~/.claude/CLAUDE.md of the developer who opens the pull request.',
        },
        {
          letter: 'C',
          text: 'In a REVIEW.md file in the root of the repository.',
        },
        {
          letter: 'D',
          text: 'In .claude/settings.json, as deny rules for src/gen/.',
        },
      ],
      correct: 'C',
      explanation:
        'REVIEW.md holds instructions for code review only: what to flag, how severe it is, and what to skip. The daily sessions of the developers do not get these rules as project context.',
      wrongExplanations: {
        A: 'The review reads CLAUDE.md too, but so does every other session. Rules about severity and skipped files would use context in tasks where they mean nothing.',
        B: 'This file is personal and stays on one computer. The review of the repository does not see it.',
        D: 'Deny rules block tools for everyone, also in daily work. They can not say how severe a naming issue is.',
      },
    },
  ],
};
