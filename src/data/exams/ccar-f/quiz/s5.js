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
      },
      studyArea:
        'Claude Code for Continuous Integration — review Batch Processing concepts in the exam study guide.',
      studyAreaLink: '/domains/d4#task-4.5',
    },
    {
      id: 2,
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
    },
    {
      id: 3,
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
    },
    {
      id: 4,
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
        D: 'Latency is a practical concern, but the claim that the workflow would otherwise function is wrong. The core issue is architectural: batch mode cannot support the back-and-forth tool-calling loop, regardless of turnaround speed.',
      },
      studyArea:
        'Claude Code for Continuous Integration — review Batch Processing concepts in the exam study guide.',
      studyAreaLink: '/domains/d4#task-4.5',
    },
    {
      id: 5,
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
    },
    {
      id: 6,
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
    },
    {
      id: 7,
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
      },
      studyArea:
        'Claude Code for Continuous Integration — review Context Provision Methods concepts in the exam study guide.',
      studyAreaLink: '/domains/d3#task-3.6',
    },
    {
      id: 8,
      text: 'A GitHub Actions step runs claude "Review this diff for potential regressions" but the job never completes. The runner logs show Claude Code is waiting for user input. How do you fix this for an automated pipeline?',
      options: [
        {
          letter: 'A',
          text: 'Use the -p flag: claude -p "Review this diff for potential regressions"',
        },
        {
          letter: 'B',
          text: 'Export CLAUDE_HEADLESS=true before the command',
        },
        {
          letter: 'C',
          text: 'Pipe /dev/null into stdin: claude "Review this diff for potential regressions" < /dev/null',
        },
        {
          letter: 'D',
          text: 'Append --batch: claude --batch "Review this diff for potential regressions"',
        },
      ],
      correct: 'A',
      explanation:
        'The `-p` (or `--print`) flag is the documented method for running Claude Code non-interactively. It processes the prompt, writes the result to stdout, and exits immediately—exactly what CI runners need.',
    },
    {
      id: 9,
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
        C: 'The scenario states that detailed instructions already failed to produce consistent output. Adding even more granular instructions repeats the same approach with diminishing returns—abstract rules are inherently less reliable than concrete examples for format consistency.',
      },
      studyArea:
        'Claude Code for Continuous Integration — review Few-Shot Prompting concepts in the exam study guide.',
      studyAreaLink: '/domains/d4#task-4.2',
    },
    {
      id: 10,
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
        D: 'Self-review within the same context cannot overcome confirmation bias. The scenario explicitly shows Claude already evaluated these risks and concluded its approach was correct; asking it to self-critique in the same session will likely reproduce the same conclusions.',
      },
      studyArea:
        'Claude Code for Continuous Integration — review Multi-Instance Verification concepts in the exam study guide.',
      studyAreaLink: '/domains/d4#task-4.6',
    },
    {
      id: 11,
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
        D: 'Bucketing findings into priority tiers reorganizes the list but does not reduce per-finding investigation time. Developers still need to read Claude\'s reasoning for each item to decide whether to act, so the core bottleneck remains.',
      },
      studyArea:
        'Claude Code for Continuous Integration — review False Positive Reduction concepts in the exam study guide.',
      studyAreaLink: '/domains/d4#task-4.2',
    },
    {
      id: 12,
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
        D: 'A fixed category-to-priority lookup ignores context: the same issue type can be critical or minor depending on the code path and exposure. This rigid mapping oversimplifies the problem and can produce inaccurate labels.',
      },
      studyArea:
        'Claude Code for Continuous Integration — review Classification Consistency concepts in the exam study guide.',
      studyAreaLink: '/domains/d4#task-4.2',
    },
    {
      id: 13,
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
      studyArea:
        'Claude Code for Continuous Integration — review CI Context concepts in the exam study guide.',
      studyAreaLink: '/domains/d3#task-3.6',
    },
    {
      id: 14,
      text: 'Your team pays for real-time Claude calls across two workflows: (1) a required status check that blocks merging until it passes, and (2) a code-quality trends report generated each night for the Monday morning standup. A lead suggests moving both to the Message Batches API to save 50%. What is the right call?',
      options: [
        {
          letter: 'A',
          text: 'Move both workflows to batch processing and poll for results in each.',
        },
        {
          letter: 'B',
          text: 'Move both to batch processing but fall back to real-time calls if a batch exceeds a timeout.',
        },
        {
          letter: 'C',
          text: 'Keep real-time calls for both to ensure consistent behavior.',
        },
        {
          letter: 'D',
          text: 'Move only the nightly trends report to batch processing; keep the required status check on real-time calls.',
        },
      ],
      correct: 'D',
      explanation:
        'The batch API can take up to 24 hours with no latency guarantee, which is fine for a nightly report no one reads until morning but unacceptable for a status check that blocks developers from merging. Matching each workflow to the API that fits its latency needs is the correct strategy.',
    },
    {
      id: 15,
      text: 'A PR touches 16 files across the order-processing module. A single-pass review of all files together yields uneven results: thorough feedback on some files, shallow comments on others, missed bugs, and contradictory advice—calling a pattern dangerous in one file while endorsing the same pattern elsewhere. How should you restructure the review?',
      options: [
        {
          letter: 'A',
          text: 'Break the review into per-file passes for local issues, then add a separate cross-file pass that examines data flow and integration concerns.',
        },
        {
          letter: 'B',
          text: 'Run three independent full-PR reviews and surface only findings that appear in at least two of the three.',
        },
        {
          letter: 'C',
          text: 'Require developers to submit PRs of no more than 4 files so the single-pass review stays within its effective range.',
        },
        {
          letter: 'D',
          text: 'Upgrade to a larger model with a bigger context window so all 16 files receive adequate attention in one pass.',
        },
      ],
      correct: 'A',
      explanation:
        'Per-file passes eliminate attention dilution, ensuring each file gets consistent, thorough analysis. A dedicated cross-file pass then catches integration issues like data-flow dependencies, covering both local and systemic review quality.',
    },
  ],
};
