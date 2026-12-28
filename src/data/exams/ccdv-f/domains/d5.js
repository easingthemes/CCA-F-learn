import { examNotes } from '../examNotes';

const API = 'https://platform.claude.com/docs/en';

export const d5 = {
  id: 'd5',
  name: 'Model Selection and Optimization',
  weight: 12,
  color: '#4caf50',
  taskStatements: [
    {
      id: '5.1',
      title: 'Generation Mechanics and Model Options',
      summary: 'Explain what you see (cut-off, varied, slow or shallow answers) from tokens, context window, sampling, thinking and effort, and turn the right control.',
      examNotes: [examNotes.sampling],
      knowledge: [
        'Tokens are the unit for price, limits and context. Claude 4.7 and later use a newer tokenizer with about 30% more tokens for the same text',
        'The context window holds everything: system prompt, tool definitions, history, tool results, images, thinking and the new answer',
        'More context is not always better. With many tokens, accuracy and recall go down (context rot)',
        'Cached tokens still fill the context window. Caching changes the price, not the size',
        'Input alone over the window: 400 error. Window full during the answer: stop_reason "model_context_window_exceeded"',
        'Claude picks each token from probabilities, so the same prompt can give different text. Even temperature 0 was never fully deterministic',
        'Adaptive thinking: Claude decides for each request if it thinks and how much. You set no token budget, and the old budget_tokens setting returns a 400 error on Claude 4.7 and later',
        'effort (low, medium, high, xhigh, max) guides all output tokens: thinking, text and tool calls. It is a signal, not a hard limit',
        'The default effort differs by model: medium on Opus 5.6, Sonnet 5.6 and Haiku 5.5, high on Fable 5.2',
        'Thinking is billed as output and counts toward max_tokens, also when you do not see its text',
        'max_tokens is a hard cut for one request. Claude does not plan its answer to fit into it',
        'A task budget (beta) tells Claude how many tokens it has for a whole agent loop. It is only advice, and max_tokens is still the hard limit',
      ],
      skills: [
        'Name the mechanism first, then change one setting: cut-off answer = max_tokens, shallow answer = effort, varied answer = prompt or schema',
        'Set effort in the request, also when you want the default. Then a model change does not change it silently',
        'Test two or three effort levels on your evals before you change the model',
        'Leave room in max_tokens for thinking, and stream when the limit is large',
        'Count tokens with the token counting endpoint and the exact model. Do not reuse numbers from an older model',
        'Ask for a shorter answer in the prompt. Lower effort does not reliably make the visible text shorter',
      ],
      tables: [
        {
          title: 'Which control for which behavior?',
          columns: ['What you see', 'Mechanism', 'Control'],
          rows: [
            ['Answer or JSON stops in the middle', 'max_tokens was reached, often by thinking', 'Raise max_tokens or lower effort'],
            ['Fast but shallow answer to a hard question', 'Little or no thinking', 'Higher effort'],
            ['Simple requests are slow and expensive', 'Too much thinking', 'Lower effort'],
            ['Other wording on each run', 'Sampling', 'Accept it, or fix the format with a schema'],
            ['Other label on each run', 'Unclear border between the labels', 'Clear criteria and examples, not a sampling setting'],
            ['Early details get lost in a long chat', 'Context rot', 'Smaller context: compaction, pruning, subagents'],
            ['More tokens after a model upgrade', 'New tokenizer or other default effort', 'Count again and set effort'],
          ],
        },
        {
          title: 'Three limits that sound similar',
          columns: ['Setting', 'Covers', 'Hard limit?'],
          rows: [
            ['max_tokens', 'Output of one request, with thinking', 'Yes, it cuts the answer'],
            ['effort', 'How much work Claude puts into each step', 'No, a signal'],
            ['task_budget (beta)', 'Whole agent loop, with tool results', 'No, Claude sees a countdown and tries to finish in time'],
          ],
        },
      ],
      examples: [
        {
          label: 'Python: set the options, then check what happened',
          code: `with client.messages.stream(
    model=MODEL,
    max_tokens=32000,                     # thinking + answer
    output_config={"effort": "medium"},   # set it, do not rely on the default
    messages=messages,
) as stream:
    response = stream.get_final_message()

if response.stop_reason == "max_tokens":
    log.warning("cut off after %s tokens", response.usage.output_tokens)`,
        },
      ],
      antiPatterns: [
        'Setting max_tokens low to get short answers. You get cut-off answers',
        'Expecting the same text on each run and testing with string equality',
        'Using max effort everywhere "to be safe"',
        'A bigger context window as the answer to every quality problem',
      ],
      docs: [
        { title: 'Context windows', url: `${API}/build-with-claude/context-windows` },
        { title: 'Effort', url: `${API}/build-with-claude/effort` },
        { title: 'Adaptive thinking', url: `${API}/build-with-claude/thinking/adaptive` },
        { title: 'Token counting', url: `${API}/build-with-claude/token-counting` },
        { title: 'Task budgets', url: `${API}/build-with-claude/task-budgets` },
      ],
      myProjectRefs: [],
    },
    {
      id: '5.2',
      title: 'Model Tier Selection and Release Planning',
      summary: 'Choose the tier from the hard limits and your evals, explain the choice, and move to a new model without surprises.',
      knowledge: [
        'Tiers from most capable to fastest: Fable, Opus, Sonnet, Haiku. Better quality costs more per token and is often slower',
        'Hard limits come first: maximum latency, budget, data rules, platform, needed features. They remove options before you compare quality',
        'Two ways to start: small and go up when evals fail (high volume, simple tasks), or strong and go down when evals hold (complex tasks)',
        'Compare the cost per finished task, not per token. A cheap model that fails pays for the retry too',
        'Effort is often the better first step than another model',
        'A stronger model at low effort can cost about the same as a smaller one at high effort',
        'Mixed tiers: a router sends easy requests to a small model, an orchestrator gives bulk work to cheap workers, or a cheap model asks a stronger advisor',
        'A new model can change more than quality: default effort, token counts, thinking, tool habits and which parameters return a 400 error',
        'Prompts are written for one model. Old lines such as "check everything twice" can cost money on a newer model and give nothing back',
        'Some models have special data retention rules. Check them before you compare quality',
      ],
      skills: [
        'Write the reason down: requirement, limit, eval result, cost per task, and what would make you change it',
        'Test with your own prompts and data. Public benchmarks only help you choose candidates',
        'Look at the hardest cases separately. The average hides where the small model fails',
        'Upgrade plan: read the migration guide, run the regression evals, review the prompts, try effort levels, compare cost, then roll out in steps',
        'Keep the old model ID in the config until the new one is proven, so that you can go back fast',
        'Put the retirement dates of your models in the team calendar',
      ],
      tables: [
        {
          title: 'Tiers (prices per million tokens, checked 2026-12-28)',
          columns: ['Tier', 'Good for', 'Speed', 'Input / output'],
          rows: [
            ['Haiku 5.5', 'High volume, classification, extraction, routing', 'Fastest', '$0.10 / $0.50, five times more for prompts over 100k tokens'],
            ['Sonnet 5.6', 'Clear coding and agent tasks, data analysis', 'Fast', '$2 / $10'],
            ['Opus 5.6', 'Long agentic coding, complex knowledge work', 'Moderate', '$4 / $20'],
            ['Fable 5.2', 'Hardest reasoning, agents that run for hours', 'Moderate', '$8 / $40'],
          ],
        },
        {
          title: 'From requirement to choice',
          columns: ['Situation', 'Choice', 'Reason'],
          rows: [
            ['Label 2 million short texts, easy to check', 'Haiku, in batches', 'Volume decides, errors are cheap to find'],
            ['Chat must start to answer in about a second', 'Haiku or Sonnet, low effort, streaming', 'Latency is the hard limit'],
            ['Few contracts a day, an error is expensive', 'Opus, compare with Fable', 'Quality matters more than price'],
            ['95% easy tickets, 5% difficult', 'Small model first, strong model for the rest', 'You pay for the strong model only when needed'],
            ['Quality is fine, bill is too high', 'Caching and lower effort first', 'Another model is the bigger risk'],
          ],
        },
      ],
      antiPatterns: [
        'Choosing the strongest model because the project is important',
        'Changing the model ID in production without regression evals',
        'Changing the model and the prompts in one step, so that nobody knows what caused the difference',
        'Comparing two models only by the price per token',
      ],
      docs: [
        { title: 'Choosing a model', url: `${API}/about-claude/models/choosing-a-model` },
        { title: 'Models overview', url: `${API}/models/overview` },
        { title: 'Cost and intelligence', url: `${API}/about-claude/models/optimizing-for-cost-and-intelligence` },
        { title: 'Migration guides', url: `${API}/about-claude/models/migration-guide` },
        { title: 'Model deprecations', url: `${API}/about-claude/model-deprecations` },
      ],
      myProjectRefs: [
        'KI-Bundestag: Haiku (daily ops) + Sonnet (synthesis) + Grok (alternative) model tiering',
      ],
    },
    {
      id: '5.3',
      title: 'Cost Diagnosis and Optimization',
      summary: 'Find the biggest part of the bill in the usage data, choose the fix for exactly this part, and calculate what it saves.',
      examNotes: [examNotes.rollingBreakpoint],
      knowledge: [
        'Split the bill into four parts: uncached input, cache writes, cache reads, output. The biggest part tells you what to fix',
        'usage.input_tokens is only the part after the last breakpoint. Total input = input_tokens + cache_creation_input_tokens + cache_read_input_tokens',
        'An agent sends the whole history again on each turn, so without caching the cost grows much faster than the number of turns',
        'The API writes a cache entry only at a breakpoint. It does not find stable text in front of a breakpoint that always changes',
        'On a read, the API looks back at most 20 blocks from the breakpoint for an entry that an earlier request wrote',
        'Single breakpoint: one stable part. Layered: one after each part that changes at its own speed. Rolling: moves to the newest turn of a chat',
        'Breakpoints are free, up to 4 per request. You pay only for writes and reads',
        'A 5-minute cache pays off after one read, a 1-hour cache after two. The time counts from the start of the last request that used it',
        'With both lifetimes in one request, the 1-hour parts must come before the 5-minute parts',
        'Changed tools break the whole cache. A changed system prompt breaks system and messages. A new tool_choice breaks only the messages',
        'The batch discount of 50% also applies to cached tokens',
        'Parallel requests share a cache only after the first response has started',
      ],
      skills: [
        'Calculate the effect before you build: tokens of the part x requests x (old price - new price)',
        'Send the first request, wait until its response starts, then send the other parallel requests',
        'Add instructions in the middle of a chat as a role "system" message on models that support it. The cache before it stays valid',
        'Use the 1-hour cache when people often pause between 5 minutes and 1 hour',
        'Watch the cache hit rate. When it drops, compare the start of two requests byte by byte',
        'For expensive output: ask for less text, lower effort, or return only IDs and changed fields',
        'Set a spend limit for each workspace, so that one agent in a loop cannot use the whole budget',
      ],
      tables: [
        {
          title: 'Biggest cost and the right fix',
          columns: ['Usage data shows', 'Cause', 'Fix'],
          rows: [
            ['Much input, cache reads near 0, writes on each request', 'Breakpoint sits after text that changes', 'Move it to the last stable block'],
            ['Reads and writes are both 0', 'No breakpoint, or prompt under the minimum', 'Add one, check the minimum of the model'],
            ['Input grows with each agent turn', 'History is sent again', 'Rolling breakpoint, then remove old tool results'],
            ['Cache is written again after each break', 'People pause longer than 5 minutes', '1-hour cache'],
            ['Output is the biggest part', 'Long answers or much thinking', 'Shorter format, lower effort'],
            ['Many requests at night, nobody waits', 'Realtime price for offline work', 'Batches'],
            ['A few runs cost most of the money', 'Agent loops without limit', 'Turn limit, budget, better stop rule'],
          ],
        },
        {
          title: 'Example: 20,000 requests a day on Sonnet 5.6 (8,000 stable + 500 new input tokens, 300 output tokens)',
          columns: ['Option', 'Cost per day', 'Comment'],
          rows: [
            ['No change', '$320 + $20 + $60 = $400', 'The stable input is 80% of the bill'],
            ['Cache the 8,000 tokens', 'about $16 + $20 + $60 = $96', 'Saves about 76%, answers stay the same. Needs steady traffic'],
            ['Batches only', '$200', 'Saves 50%, but nobody may wait for the answer'],
            ['Half of the output', '$370', 'Saves 7.5%, because output is not the main cost'],
            ['Haiku 5.5', 'about $20', 'Cheapest, but another model: only after evals'],
          ],
        },
      ],
      examples: [
        {
          label: 'Python: layered breakpoints plus a rolling one',
          code: `client.messages.create(
    model=MODEL,
    max_tokens=4000,
    cache_control={"type": "ephemeral"},     # rolling: newest block, moves by itself
    tools=TOOLS,
    system=[{
        "type": "text", "text": TUTOR_RULES,  # same for all students
        "cache_control": {"type": "ephemeral", "ttl": "1h"},
    }],
    messages=[
        {"role": "user", "content": [
            {"type": "text", "text": chapter, # same for one course
             "cache_control": {"type": "ephemeral"}},
            {"type": "text", "text": first_question},
        ]},
        *later_turns,
    ],
)`,
        },
      ],
      antiPatterns: [
        'Buying a longer cache lifetime when the prefix never matches',
        'Shortening the prompt by 10% when 80% of the input could come from the cache',
        'The user name or the time in the first line of the system prompt',
        'Switching to a cheaper model before you have read the usage data',
        'Clearing old tool results on every turn. Each clear breaks the cache',
      ],
      docs: [
        { title: 'Prompt caching', url: `${API}/build-with-claude/prompt-caching` },
        { title: 'Pricing', url: `${API}/about-claude/pricing` },
        { title: 'Cost and intelligence', url: `${API}/about-claude/models/optimizing-for-cost-and-intelligence` },
        { title: 'Cache diagnostics', url: `${API}/build-with-claude/cache-diagnostics` },
        { title: 'Usage and Cost Analytics API', url: `${API}/manage-claude/usage-cost-analytics-api` },
      ],
      myProjectRefs: [],
    },
  ],
};
