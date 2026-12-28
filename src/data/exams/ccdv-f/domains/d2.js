import { examNotes } from '../examNotes';

const API = 'https://platform.claude.com/docs/en';
const CODE = 'https://code.claude.com/docs/en';

export const d2 = {
  id: 'd2',
  name: 'Applications and Integration',
  weight: 20,
  color: '#1E728C',
  taskStatements: [
    {
      id: '2.1',
      title: 'Messages API Mechanics',
      summary: 'Know what goes into a request and what comes back: messages, tools, streaming, images, thinking, caching, schemas, stop reasons and batches.',
      examNotes: [examNotes.sampling],
      knowledge: [
        'The API is stateless. Send the full history each time, and add the assistant content back unchanged. Message threads (beta) can hold it for a short time, but your app must still keep it',
        'system is a top-level field. Newer models also accept a role "system" message later in the conversation, which keeps the cache before it valid',
        'Tool use: a tool_use block needs a tool_result with the same tool_use_id in the next user message. All results go in one message, before any text',
        'Client tools run in your code. Server tools, such as web search, run at Anthropic. Never send a tool_result for a server tool',
        'strict: true on a tool makes the input follow the schema. output_config.format does the same for the text answer',
        'The API does not enforce some rules in a schema, such as string length. Check them in your code',
        'Images come as base64, URL or file_id. Put images before the text. Large images are scaled down first, so small text can get lost',
        'PDF pages count twice: as text and as image. Limits are per request: 600 pages, or 100 when the context window is under 1M tokens',
        'Adaptive thinking lets Claude decide how much to think, and effort guides it. You pay for all thinking as output, and it counts toward max_tokens',
        'Send thinking blocks back unchanged during tool use, even when their text is empty. A changed block can give a 400 error',
        'Prompt caching matches an exact prefix in the order tools, system, messages. You can set up to 4 breakpoints. The default lifetime is 5 minutes, 1 hour is possible',
        'A cache write costs 1.25x (5 minutes) or 2x (1 hour) the input price. A read costs 0.1x or less, depending on the model',
        'Message Batches cost 50% less. Most end within 1 hour, but the limit is 24 hours. Results come in any order, so match them by custom_id',
      ],
      skills: [
        'Handle every stop_reason, not only end_turn and tool_use',
        'Read content by block type. The first block is not always text',
        'Put stable content first (tools, system, documents) and changing content last. Set the breakpoint on the last block that stays the same',
        'Check cache_read_input_tokens. If read and write are both 0, the prompt is probably under the minimum length, and you get no error',
        'Use batches when nobody waits: nightly reports, large evals, backfills. Use realtime for users and for steps that block other work',
        'Test one batch request with the normal Messages API first. Batch errors show up only at the end',
        'Do not combine citations with output_config.format. The API returns a 400 error',
      ],
      tables: [
        {
          title: 'Stop reasons',
          columns: ['stop_reason', 'Meaning', 'What to do'],
          rows: [
            ['end_turn', 'Claude is finished', 'Use the answer'],
            ['tool_use', 'Claude wants a client tool', 'Run it and send the tool_result'],
            ['max_tokens', 'Your output limit was reached', 'Raise the limit or continue. Never run a cut-off tool call'],
            ['stop_sequence', 'One of your stop strings came up', 'Read the stop_sequence field'],
            ['pause_turn', 'Server tool loop reached its limit', 'Send the content back unchanged to continue'],
            ['refusal', 'Claude declined, with HTTP 200', 'Drop partial output, read stop_details, maybe use another model'],
            ['model_context_window_exceeded', 'The context window is full', 'Treat it as cut off'],
            ['schema_enforcement_failed', 'Rare: output does not match the schema (newest models)', 'Drop it and send the request again'],
          ],
        },
        {
          title: 'Realtime or batch?',
          columns: ['', 'Messages API', 'Message Batches'],
          rows: [
            ['Price', 'Normal', '50% less, also together with caching'],
            ['Time', 'Seconds, can stream', 'Often under 1 hour, up to 24 hours'],
            ['Limits', '128 MB per request', '100,000 requests or 256 MB per batch'],
            ['Results', 'In the response', 'JSONL file in any order, kept 29 days'],
            ['Not possible', '-', 'stream, fast mode, server-side fallback'],
          ],
        },
      ],
      examples: [
        {
          label: 'Python: tool loop that checks the stop reason',
          code: `while True:
    response = client.messages.create(
        model=MODEL, max_tokens=4096, tools=tools, messages=messages)
    messages.append({"role": "assistant", "content": response.content})

    if response.stop_reason == "pause_turn":
        continue
    if response.stop_reason != "tool_use":
        break

    results = [run_tool(b) for b in response.content if b.type == "tool_use"]
    messages.append({"role": "user", "content": results})  # all results together

if response.stop_reason != "end_turn":
    handle_incomplete(response)`,
        },
      ],
      antiPatterns: [
        'Reading response.content[0].text without checking the block type',
        'A timestamp at the start of the system prompt. It breaks the cache on every request',
        'Using a batch for a check that a developer waits for',
        'Prefilling the assistant message to force JSON. Claude 4.6 and later return a 400 error',
      ],
      docs: [
        { title: 'Working with messages', url: `${API}/build-with-claude/working-with-messages` },
        { title: 'Handle tool calls', url: `${API}/agents-and-tools/tool-use/handle-tool-calls` },
        { title: 'Stop reasons', url: `${API}/build-with-claude/handling-stop-reasons` },
        { title: 'Prompt caching', url: `${API}/build-with-claude/prompt-caching` },
        { title: 'Structured outputs', url: `${API}/build-with-claude/structured-outputs` },
        { title: 'Thinking', url: `${API}/build-with-claude/thinking` },
        { title: 'Vision', url: `${API}/build-with-claude/vision` },
        { title: 'Batch processing', url: `${API}/build-with-claude/batch-processing` },
      ],
      myProjectRefs: [],
    },
    {
      id: '2.2',
      title: 'Application Boundary and Surface Behavior',
      summary: 'Check a design for three things: which instructions Claude really sees on each surface, what data leaves your app, and how schemas and sessions are handled.',
      knowledge: [
        'The API has no hidden product prompt. The system prompt of claude.ai does not apply to API calls, so the same question can get another style of answer',
        'CLAUDE.md, rules and skills are read by Claude Code and the Agent SDK. A plain Messages API call knows nothing about them',
        'claude -p uses the Claude Code system prompt. The Agent SDK uses a minimal one by default',
        'In the SDK, CLAUDE.md is added to the conversation, not to the system prompt',
        'Everything you put into the request crosses the boundary: history, tool results, files, images. Everything you leave out is unknown to Claude',
        'Tool results, web pages, emails and uploads are untrusted data. Keep them in tool_result blocks, not in the system prompt',
        'Files in the Files API belong to the workspace, not to one user. Any key with access to the workspace can use them',
        'Retention differs: batches keep data up to 29 days, and files stay until you delete them or they expire. Both are not eligible for zero data retention',
        'Agent SDK sessions are files on local disk. They are lost with the container if you do not add a session store',
      ],
      skills: [
        'Draw the data flow and mark each point where user data leaves your app. Remove fields that Claude does not need',
        'Put the rules a feature needs into its own system prompt. Do not expect behavior you saw in claude.ai',
        'Keep the map of users to file_id on your server, and never accept a file_id from the client',
        'Give each tenant its own workspace for files. For the Agent SDK use a separate filesystem, settingSources: [] and auto memory off',
        'Make a schema field nullable when the source may not have the value. Then Claude does not have to invent one',
        'Decide the session rules early: who may resume it, how long it lives, when to start fresh',
        'Turn schema output into your own checked type at the boundary, and do not pass raw model text to a database or shell',
      ],
      tables: [
        {
          title: 'What Claude sees by default',
          columns: ['Surface', 'System prompt', 'CLAUDE.md', 'History'],
          rows: [
            ['Messages API', 'Only yours', 'No', 'You send it'],
            ['Agent SDK', 'Minimal, or the claude_code preset', 'Yes, if settingSources allows it', 'Session file on disk'],
            ['Claude Code CLI', 'Claude Code prompt', 'Yes', 'Session file on disk'],
            ['Managed Agents', 'The one in the agent definition', 'Put your rules in the agent definition', 'Stored by the service'],
            ['claude.ai', 'Product prompt from Anthropic', 'No', 'Stored by the product'],
          ],
        },
      ],
      antiPatterns: [
        'Testing a prompt in claude.ai and shipping it to the API without a new test',
        'Sending the full customer record when the task needs only the order status',
        'One shared Agent SDK process and home folder for all tenants',
        'A required schema field for data that is often missing',
      ],
      docs: [
        { title: 'System prompts of the Claude apps', url: `${API}/release-notes/system-prompts/overview` },
        { title: 'System prompts in the SDK', url: `${CODE}/agent-sdk/modifying-system-prompts` },
        { title: 'SDK settings sources', url: `${CODE}/agent-sdk/claude-code-features` },
        { title: 'Files API', url: `${API}/build-with-claude/files` },
        { title: 'Data retention', url: `${API}/manage-claude/api-and-data-retention` },
        { title: 'Hosting the Agent SDK', url: `${CODE}/agent-sdk/hosting` },
      ],
      myProjectRefs: [],
    },
    {
      id: '2.3',
      title: 'Configuration and SDLC Integration',
      summary: 'Read the config files of a system, find the right value for each environment, and predict what a change does in development, CI and production.',
      knowledge: [
        'Model IDs from Claude 4.6 on have no date, for example claude-opus-5-6. They are still fixed snapshots, not "latest" pointers',
        'Claude 4.5 models have dated IDs plus a short alias. Pin the dated ID there',
        'A new model has a new ID. Anthropic gives at least 60 days notice before it retires a public model. After that, requests fail with 404',
        'The anthropic-version header fixes the API format, not the model. The SDK sends it, so a new major SDK version can change it',
        'A prompt is code: keep it in git, give it a version, review changes and run evals before the release',
        'settings.json in the repo changes every developer and every CI run that loads project settings. A local file or a --settings flag can override it',
        'Allow rules and most env values from a repo file apply only after the user trusts the folder. Deny and ask rules apply at once',
        'claude -p shows no trust dialog. It runs the hooks and MCP servers of the project, so be careful with code from strangers',
        'Plugin dependencies take a version range such as ~2.1.0. Without one, a new release of the other plugin can break yours',
        'The Claude Code GitHub Action has two modes: with prompt it runs by itself, without it waits for @claude',
        'On public repositories GitHub gives no secrets to runs from fork pull requests, so the job has no API key there',
      ],
      skills: [
        'Keep the model ID in one config value per environment, and move it from test to production after the evals passed',
        'Log model ID, prompt version and request ID with every call, so that you can explain a change later',
        'For each config change ask: which file, which level, who loads it, and does something stronger override it?',
        'In CI set the model, tools, turn limit and budget in the command, not in the settings of a person',
        'Store API keys as CI secrets, or use workload identity federation, which needs no long-lived key',
        'Change one thing at a time: prompt, model or SDK. Otherwise you cannot see what caused a regression',
      ],
      tables: [
        {
          title: 'Who gets the change?',
          columns: ['You change', 'It affects', 'Watch out'],
          rows: [
            ['.claude/settings.json', 'All who have the repo, and CI without --bare', 'Some keys wait for trust or are ignored in repo files'],
            ['.claude/settings.local.json', 'Only you', 'CI does not have it, so "works for me" is no proof'],
            ['CLAUDE.md', 'All Claude Code and SDK sessions that load the project', 'Guidance, not enforcement. --bare skips it'],
            ['Model ID', 'Each call with this config', 'New cache, new behavior. Run regression evals'],
            ['Tool definition', 'All requests with this tool', 'The whole prompt cache is lost once'],
            ['Major SDK version', 'All calls of the app', 'Can bring a new API version with breaking changes'],
          ],
        },
      ],
      examples: [
        {
          label: 'GitHub Actions step',
          code: `- uses: anthropics/claude-code-action@v1
  with:
    anthropic_api_key: \${{ secrets.ANTHROPIC_API_KEY }}
    prompt: "Review this pull request for missing tests."
    claude_args: |
      --model claude-sonnet-5-6
      --max-turns 10`,
        },
      ],
      antiPatterns: [
        'The model name written directly in ten source files',
        'Editing a production prompt in a dashboard without review or version',
        'Calling an undated ID such as claude-opus-5-6 "unpinned" and looking for a date suffix',
        'A new model and a new prompt in the same release',
      ],
      docs: [
        { title: 'Model IDs and versions', url: `${API}/about-claude/models/model-ids-and-versions` },
        { title: 'Model deprecations', url: `${API}/about-claude/model-deprecations` },
        { title: 'API versions', url: `${API}/api/versioning` },
        { title: 'Settings and precedence', url: `${CODE}/settings` },
        { title: 'GitHub Actions', url: `${CODE}/github-actions` },
        { title: 'Plugin dependencies', url: `${CODE}/plugins/dependencies` },
      ],
      myProjectRefs: [
        'DX Plugins: ${AEM_INSTANCES} env var expansion, secrets in settings.local.json (gitignored)',
      ],
    },
    {
      id: '2.4',
      title: 'Integration Resilience',
      summary: 'Find the defect in failing integration code from its error output, and choose the fix that fits the documented error.',
      knowledge: [
        'First question: is it an error (4xx, 5xx) or a normal 200 response with a stop reason? A refusal and a cut-off answer are both 200',
        'Retry what can pass later: 429, 500, 504, 529 and connection errors. Fix what is wrong: 400, 401, 403, 404, 413',
        'The SDK retries 408, 409, 429, 5xx and connection errors two times by default. It follows retry-after and x-should-retry',
        'Your own retry loop around the SDK multiplies the attempts. Set max_retries to 0 or drop your loop',
        'Not every 429 is a rate limit. The monthly spend cap is also a 429, without retry-after, and it stays until access resumes',
        'A 429 can also come from a sudden jump in traffic (ramp limit), even under your normal limits',
        'Cached input that is read does not count toward the input token limit per minute. Caching gives you more throughput',
        'Stream order: message_start, then per block content_block_start, deltas, content_block_stop, then message_delta, message_stop',
        'stop_reason comes in message_delta. content_block_stop ends one block only, and message_stop ends the message',
        'An error can come inside a stream after the 200 status, for example overloaded_error. The SDK does not retry it',
        'Tool input arrives as pieces of a JSON string (input_json_delta). Parse it when the block stops',
        'Files API: PDF and plain text go in a document block, images in an image block, data files for code execution in container_upload',
        'Office files such as .docx and .xlsx do not work in a document block. Convert them to text or PDF',
      ],
      skills: [
        'Use backoff with jitter and a limit. Respect retry-after when it is there',
        'Read error.type and the error code, not the message text. Texts and new types can change',
        'Ignore ping and unknown stream events instead of failing on them',
        'If a stream ends without message_stop, treat the answer as incomplete',
        'After a broken stream, Claude 4.6 and later need a new user message with the partial text and "continue". Tool calls and schema output must start again',
        'Use a fallback model for overload and for refusals, but never for a 400. The same bad request fails there too',
        'Log the request-id of each failed call. Support needs it',
        'Stream or batch long outputs. The SDK refuses a normal request that it expects to run over about 10 minutes',
      ],
      tables: [
        {
          title: 'Errors and the right reaction',
          columns: ['Status and type', 'Cause', 'Reaction'],
          rows: [
            ['400 invalid_request_error', 'Wrong format, or your own spend limit', 'Fix the request, do not retry'],
            ['401 authentication_error', 'Key wrong, revoked or expired', 'Fix the key'],
            ['403 permission_error', 'Key has no access to this resource', 'Check workspace and rights'],
            ['404 not_found_error', 'Wrong path, file ID or retired model', 'Fix the ID'],
            ['413 request_too_large', 'Request over the size limit', 'Send less, or use file_id'],
            ['429 rate_limit_error', 'Too many requests or tokens, traffic jump, or spend cap', 'Wait for retry-after. For a spend cap: stop and alert'],
            ['500 api_error', 'Internal error', 'Retry with backoff'],
            ['504 timeout_error', 'Request took too long', 'Retry, and use streaming or a batch'],
            ['529 overloaded_error', 'API is busy for all users', 'Retry with backoff, then fallback model'],
          ],
        },
        {
          title: 'Typical defects in code',
          columns: ['Symptom', 'Defect', 'Fix'],
          rows: [
            ['Answer ends in the middle, no error', 'stop_reason was never read', 'Read it in message_delta and handle max_tokens'],
            ['Second part of the answer is missing', 'Code stops at the first content_block_stop', 'Wait for message_stop'],
            ['JSON error while streaming a tool call', 'Parsing each piece alone', 'Collect the pieces until content_block_stop'],
            ['400: tool_use without tool_result', 'One parallel call has no result, or text comes first', 'One result per call, results first'],
            ['Retries make an outage worse', 'No backoff, all errors retried', 'Backoff, jitter, limit, only retryable errors'],
            ['400 for an uploaded image', 'Image was sent in a document block', 'Use the image block'],
          ],
        },
      ],
      examples: [
        {
          label: 'Python: narrow errors before broad ones',
          code: `try:
    with client.messages.stream(**request) as stream:
        for text in stream.text_stream:
            show(text)
        message = stream.get_final_message()
except anthropic.EnforcedSpendLimitReachedError:
    alert_team()              # also a 429, waiting does not help
except anthropic.RateLimitError:
    queue_for_later(request)  # the SDK already retried
except anthropic.BadRequestError:
    raise                     # bug in our request
except anthropic.APIStatusError as error:
    if error.type != "overloaded_error":
        raise
    use_fallback_model(request)  # also for an error inside the stream
else:
    if message.stop_reason != "end_turn":
        mark_incomplete(message)`,
        },
      ],
      antiPatterns: [
        'except Exception: retry()',
        'Retrying a 400 until it works',
        'Showing half an answer as complete',
        'Raising max_tokens as the only fix, without reading the stop reason',
      ],
      docs: [
        { title: 'API errors', url: `${API}/api/errors` },
        { title: 'Handle errors', url: `${API}/api/handle-errors` },
        { title: 'Streaming', url: `${API}/build-with-claude/streaming` },
        { title: 'Rate limits', url: `${API}/api/rate-limits` },
        { title: 'Refusals and fallback', url: `${API}/build-with-claude/refusals-and-fallback` },
        { title: 'Files API', url: `${API}/build-with-claude/files` },
      ],
      myProjectRefs: [
        'KI-Bundestag: provider circuit breaker with TTL (hooks-equivalent for rate limits)',
        'AEM MCP: recoverable + retryAfter fields, safeExecute() with exponential backoff',
      ],
    },
  ],
};
