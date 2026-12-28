import { examNotes } from '../examNotes';

const API = 'https://platform.claude.com/docs/en';

export const d4 = {
  id: 'd4',
  name: 'Eval, Testing, and Debugging',
  weight: 10,
  color: '#7b1fa2',
  taskStatements: [
    {
      id: '4.1',
      title: 'Evaluation Design',
      summary: 'Build an eval that really measures the quality goal: clear criteria, good cases, the right grader, and a judge that agrees with people.',
      knowledge: [
        'Good criteria are specific and measurable: "F1 of 0.85 or more on 500 labelled tickets", not "works well"',
        'Golden set: inputs with a trusted expected answer. It must look like real traffic and include edge cases',
        'Choose the simplest grader that works: code first, then an LLM judge, then people',
        'An LLM judge needs a clear rubric and a fixed set of answers. Test it against human labels before you trust it',
        'Capability evals ask what the system can do and may start low. Regression evals protect what works and should stay near 100%',
        'Agents: grade the result (is the booking in the database?), not only what the agent says or the exact order of its tool calls',
        'One run proves little, because output varies. Run several trials per case',
        'pass@k: at least one of k runs works. pass^k: all k runs work. A 75% success rate gives only about 42% for three good runs in a row',
        'Accuracy is misleading when one class is rare. Look at precision and recall for that class',
      ],
      skills: [
        'Start with 20 to 50 real failures, and add each new production bug as a case',
        'Test both sides: cases where the behavior must happen and cases where it must not',
        'Calibrate the judge: people label a sample, compare with the judge, read the differences, fix the rubric, repeat',
        'Report agreement per class or with a chance-corrected number such as Cohen\'s kappa, not only total agreement',
        'Use one judge call per quality dimension, and allow the answer "Unknown"',
        'Keep a held-out set that you do not use while you tune the prompt',
        'Run the regression set in CI for every change of prompt, model or tool. Batches make big runs cheaper',
        'Give each trial a clean environment, so that one run cannot help or break the next one',
      ],
      tables: [
        {
          title: 'Which grader?',
          columns: ['Grader', 'Good for', 'Weak at'],
          rows: [
            ['Code (exact match, schema, tests, database state)', 'Labels, numbers, format, final state', 'Tone, open text'],
            ['LLM judge with a rubric', 'Tone, completeness, faithfulness to the source', 'Varies, costs money, needs calibration'],
            ['Human', 'Labels for the golden set, checking the judge', 'Slow and expensive'],
          ],
        },
        {
          title: 'Match the metric to the goal',
          columns: ['Goal', 'Metric'],
          rows: [
            ['Do not miss fraud cases', 'Recall for the fraud class'],
            ['Few false alarms', 'Precision'],
            ['Answers use only the documents', 'Share of claims with support in the source'],
            ['Extraction is correct', 'Exact match per field, not per document only'],
            ['Agent is reliable for customers', 'pass^k and the final state'],
            ['New prompt is not worse', 'Regression pass rate and a list of cases that changed'],
          ],
        },
      ],
      examples: [
        {
          label: 'Judge rubric: one dimension, clear labels',
          code: `You grade ONE thing: is the answer supported by the source?

<source>{document}</source>
<answer>{answer}</answer>

supported: every claim is in the source
unsupported: at least one claim is missing in the source
unknown: you cannot decide from this source

Name the claim that decided it, then give the label.`,
        },
      ],
      antiPatterns: [
        'Trusting a judge because its answers sound good, without human labels',
        'One score from 1 to 10 for "quality"',
        'Tuning the prompt on the same cases that prove it works',
        'Changing the expected answers until the new prompt passes',
        'Testing only the normal cases',
      ],
      docs: [
        { title: 'Success criteria and evals', url: `${API}/test-and-evaluate/develop-tests` },
        { title: 'Demystifying evals for AI agents', url: 'https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents' },
        { title: 'Batch processing', url: `${API}/build-with-claude/batch-processing` },
      ],
      myProjectRefs: [],
    },
    {
      id: '4.2',
      title: 'Failure-Mode Diagnosis',
      summary: 'Name the failure from a trace, decide if your integration or the model caused it, and fix the cause.',
      examNotes: [examNotes.sampling],
      knowledge: [
        'Look at the raw request and response first. If the input is already wrong there, the model is not the problem',
        'Integration problems: missing history, a cut-off document, wrong tool result, ignored stop reason, parsing bug',
        'Model problems: the request had everything it needed, and the answer is still wrong',
        'Hallucination: a claim without support in the context. Often the needed fact was not there, and Claude had no permission to say so',
        'Refusal: stop_reason is "refusal" with HTTP 200. A polite "I cannot help" in normal text ends with end_turn, so you need another check for it',
        'Under-acting: Claude explains or asks instead of doing it. Look for vague instructions, missing tools or denied permissions',
        'Context loss: the fact was there early, and later it was cut, compacted or not passed to a subagent',
        'Format drift: the format is right at first and changes in long conversations. A schema is stronger than a reminder',
        'Inconsistent output is normal for a language model. The question is if the variation matters for the task',
        'Same model ID, but new behavior? The weights are fixed, but systems around the model can change. Check your own changes first',
      ],
      skills: [
        'Reproduce it: same request, several runs. Always wrong points to the input or the prompt, sometimes wrong to variation',
        'Cut the case down: remove tools, history or documents until the error goes away',
        'Replay the saved request outside your app. If it works there, search in your integration code',
        'Change one thing, then run the regression set, not only the failing case',
        'Save model ID, prompt version, stop reason, tokens and request ID in the trace, so that you can diagnose later',
      ],
      tables: [
        {
          title: 'Failure modes',
          columns: ['Failure', 'What you see', 'Fix the cause', 'Only hides it'],
          rows: [
            ['Hallucination', 'Claim is not in the source', 'Give the source, ask for quotes, allow "not found"', '"Do not hallucinate"'],
            ['Refusal', 'stop_reason "refusal"', 'Read stop_details, clear up the prompt or use a fallback model', 'Sending the same request again'],
            ['Under-acting', 'Plan or question, no tool call', 'Clear task, right tool, right permission', 'Capital letters in the prompt'],
            ['Context loss', 'Forgets an early fact', 'Keep key facts in a fixed block, pass them to subagents', 'Bigger context window'],
            ['Format drift', 'Broken JSON after many turns', 'output_config.format or strict tools', 'Fixing the text with regex'],
            ['Inconsistent output', 'Other result for the same input', 'Clear criteria, examples, a schema', 'Retry until the answer fits'],
          ],
        },
        {
          title: 'Integration or model?',
          columns: ['Check', 'Integration', 'Model'],
          rows: [
            ['Fact in the raw request?', 'Missing or cut', 'Present'],
            ['stop_reason', 'max_tokens or tool_use was ignored', 'end_turn, but a wrong answer'],
            ['Raw answer and shown answer', 'Different', 'The same'],
            ['Replay outside the app', 'Works', 'Fails too'],
          ],
        },
      ],
      antiPatterns: [
        'Rewriting the prompt before you have looked at the raw request',
        'Switching to a bigger model because the parser fails',
        'Fixing one example with a special rule and not running the other cases',
        'Counting refusals as API errors. They return 200 and stay invisible in error rates',
      ],
      docs: [
        { title: 'Reduce hallucinations', url: `${API}/test-and-evaluate/strengthen-guardrails/reduce-hallucinations` },
        { title: 'Increase output consistency', url: `${API}/test-and-evaluate/strengthen-guardrails/increase-consistency` },
        { title: 'Refusals and fallback', url: `${API}/build-with-claude/refusals-and-fallback` },
        { title: 'Structured outputs troubleshooting', url: `${API}/build-with-claude/structured-outputs/troubleshooting` },
        { title: 'Model IDs and versions', url: `${API}/about-claude/models/model-ids-and-versions` },
      ],
      myProjectRefs: [],
    },
  ],
};
