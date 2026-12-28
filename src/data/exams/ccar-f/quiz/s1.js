export const s1 = {
  id: 's1',
  title: 'Customer Support Resolution Agent',
  shortTitle: 'Support Agent',
  context:
    'You are developing a customer support agent using the Claude Agent SDK. The agent resolves high-ambiguity requests such as returns, billing disputes, and account issues. It connects to backend systems through MCP tools (get_customer, lookup_order, process_refund, escalate_to_human). Your goal is 80%+ first-contact resolution with appropriate escalation.',
  color: '#1E728C',
  questions: [
    {
      id: 1,
      topic: 'Check the tool descriptions first when Claude picks the wrong tool',
      domain: 'd2',
      task: '2.1',
      text: 'You are developing a customer support agent using the Claude Agent SDK. The agent resolves high-ambiguity requests such as returns, billing disputes, and account issues. It connects to backend systems through MCP tools (get_customer, lookup_order, process_refund, escalate_to_human). Your goal is 80%+ first-contact resolution with appropriate escalation.\n\nDuring evaluation, you observe that the agent consistently invokes lookup_order when customers ask billing-related questions, even though get_customer would provide the relevant billing profile data. What is the most important thing to investigate first?',
      options: [
        {
          letter: 'A',
          text: 'Create a comprehensive mapping of query keywords to tool names and inject it into the system prompt as a routing table',
        },
        {
          letter: 'B',
          text: 'Examine the tool descriptions to verify they clearly communicate each tool\'s intended use case and scope',
        },
        {
          letter: 'C',
          text: 'Build a middleware classifier that intercepts billing queries and programmatically redirects them to get_customer',
        },
        {
          letter: 'D',
          text: 'Remove lookup_order from the tool set for billing-related conversations to eliminate the incorrect option',
        },
      ],
      correct: 'B',
      explanation:
        'Tool descriptions are the primary signal the model relies on when deciding which tool to invoke. When the agent persistently selects the wrong tool, the first step is to verify that each tool\'s description clearly communicates its purpose, expected inputs, and when it should be chosen over alternatives.',
      wrongExplanations: {
        A: 'A keyword routing table works around the model\'s own tool selection and breaks on wording it does not list. It also treats the symptom before anyone has checked what the descriptions say.',
        C: 'Introducing a middleware classifier to intercept and reroute queries is an over-engineered workaround that bypasses the agent\'s built-in tool selection capability rather than fixing the root cause in the tool definitions.',
        D: 'Some billing questions do need order data, so removing lookup_order trades one failure for another. It also hides the cause instead of finding it.',
      },
    },
    {
      id: 2,
      topic: 'What a handoff to a person must contain',
      domain: 'd1',
      task: '1.4',
      relatedTasks: ['5.2'],
      text: 'When the agent calls escalate_to_human, the case goes to a queue in another system. The people there see only the text that the agent passes. Today it passes "Customer needs help with a return." Support staff then ask the customer everything again, and a handover takes 11 minutes on average. What should the agent pass instead?',
      options: [
        {
          letter: 'A',
          text: 'A summary with fixed fields: customer ID, cause, amount, steps done, and recommended action',
        },
        {
          letter: 'B',
          text: 'The complete transcript of the conversation with all tool results, so that nothing is missing',
        },
        {
          letter: 'C',
          text: 'The last three messages of the customer, because they show the current problem and the mood',
        },
        {
          letter: 'D',
          text: 'A priority from 1 to 5, so that staff can open the difficult cases first',
        },
      ],
      correct: 'A',
      explanation:
        'Staff cannot see the conversation, so the handoff must carry the facts they need to act. Fixed fields make sure that no important fact is missing, and a person can read them in seconds.',
      wrongExplanations: {
        B: 'The facts are in there, but a person must search for them in long tool results. That moves the work to the staff and does not shorten the handover much.',
        C: 'The last messages often miss the customer ID, the order and what the agent already checked. Staff would still have to ask again.',
        D: 'A priority helps to sort the queue. It says nothing about the case itself, so the questions to the customer stay the same.',
      },
    },
    {
      id: 3,
      topic: 'Few-shot examples for messages with two topics',
      domain: 'd4',
      task: '4.2',
      relatedTasks: ['1.4'],
      text: 'Your agent answers messages with one topic at 94% accuracy (e.g., "Where is my order #7890?"). When a message has two topics (e.g., "I want a refund for order #7890 and I also need to change the email on my account"), accuracy drops to 58%. Either one topic gets no answer, or a value from one topic ends up in the tool call for the other. The number of tool calls is normal, the tool descriptions are clear, and the system prompt already says "address every topic in the message." What is the most effective next step?',
      options: [
        {
          letter: 'A',
          text: 'Add a preprocessing step that uses a separate API call to split compound messages into individual requests, handles each one independently, and merges the outputs.',
        },
        {
          letter: 'B',
          text: 'Merge related tools into a single multi-purpose tool that can handle multiple operations in one invocation.',
        },
        {
          letter: 'C',
          text: 'Add few-shot examples to the system prompt that show how to split a two-topic message, assign each value to its topic, and choose the tools for each.',
        },
        {
          letter: 'D',
          text: 'Add a post-response validator that checks whether all mentioned topics were addressed and automatically re-invokes the agent for any that were missed.',
        },
      ],
      correct: 'C',
      explanation:
        'The agent can solve each topic alone, and an instruction to cover all topics did not help. What is missing is a pattern: how to separate the topics and keep their values apart. A few worked examples show exactly that. This is a problem of understanding the message, not of a slow or repetitive workflow.',
      wrongExplanations: {
        A: 'Routing compound messages through a separate model call for decomposition introduces unnecessary latency, cost, and architectural complexity. The agent already understands individual concerns well; prompt-level examples can bridge the gap far more efficiently.',
        B: 'A multi-purpose tool has more parameters and a vaguer purpose, which makes it easier to mix up values between the two topics.',
        D: 'A validator can notice a skipped topic, but not a parameter that went to the wrong tool call. It also adds a second run instead of making the first one right.',
      },
    },
    {
      id: 4,
      topic: 'Shared context and parallel investigation of several concerns',
      domain: 'd1',
      task: '1.4',
      relatedTasks: ['1.2'],
      text: 'Simple requests like "cancel order #4455" take your agent 3-4 tool calls, with a 91% success rate. Requests with several parts, like "I was overcharged, my coupon wasn\'t applied, and I need to return one of the items," take 14 or more calls, and only 51% are resolved. Logs show that the agent recognizes every concern and uses the right tools with the right values. But it finishes one concern before it starts the next, and fetches the same customer and order data again each time. Which change addresses this most directly?',
      options: [
        {
          letter: 'A',
          text: 'Insert mandatory approval gates after each concern is resolved, requiring the agent to confirm progress before moving to the next one.',
        },
        {
          letter: 'B',
          text: 'Combine get_customer, lookup_order, and billing tools into a single comprehensive investigate_case tool to reduce the number of separate calls.',
        },
        {
          letter: 'C',
          text: 'Instruct the agent to identify all distinct concerns upfront, gather shared context once, then investigate each concern in parallel before composing a unified response.',
        },
        {
          letter: 'D',
          text: 'Provide few-shot examples in the system prompt illustrating optimal tool call sequences for common multi-part billing and return scenarios.',
        },
      ],
      correct: 'C',
      explanation:
        'The agent understands the request, but the workflow is wasteful. If it lists all concerns first and loads the shared customer and order data once, the repeated lookups disappear. The concerns can then be checked in parallel, and the customer gets one combined answer.',
      wrongExplanations: {
        A: 'Mandatory approval gates between sequential steps would reinforce the serial processing pattern and add even more overhead per concern, worsening rather than improving the redundant data-fetching problem.',
        B: 'A combined tool fetches everything for every request, also for simple ones. The agent would still work through the concerns one by one and could still call the big tool again for each.',
        D: 'The agent already recognizes the concerns and picks the right tools. Example sequences only cover the combinations they show, while the problem is the serial workflow behind all of them.',
      },
    },
    {
      id: 5,
      topic: 'Several tool calls in one turn',
      domain: 'd1',
      task: '1.1',
      relatedTasks: ['1.2'],
      text: 'Latency analysis reveals your agent averages 5+ API round-trips per resolution. Trace logs show that Claude consistently issues get_customer and lookup_order as separate sequential turns, even in cases where both are clearly needed from the initial message. What is the most effective way to reduce these unnecessary round-trips?',
      options: [
        {
          letter: 'A',
          text: 'Raise max_tokens substantially so Claude has more output space to plan ahead and naturally issue multiple tool requests.',
        },
        {
          letter: 'B',
          text: 'Build a speculative execution layer that automatically fires likely-needed tools in parallel with any explicitly requested tool, returning all results together.',
        },
        {
          letter: 'C',
          text: 'Add instructions in the prompt for Claude to issue all needed tool requests in a single turn, and return all tool results together before making the next API call.',
        },
        {
          letter: 'D',
          text: 'Design composite tools such as get_customer_and_order that combine frequent lookup pairs into single calls.',
        },
      ],
      correct: 'C',
      explanation:
        'Instructing Claude to batch related tool requests in a single turn and returning all results together leverages Claude\'s native ability to request multiple tools simultaneously. This directly addresses the sequential calling pattern with minimal changes to the system architecture.',
      wrongExplanations: {
        A: 'max_tokens only limits the length of the output. The current responses are not cut off, so a higher limit changes nothing about how Claude groups its tool calls.',
        B: 'Speculative execution runs tools that nobody asked for, costs extra backend calls, and needs custom code to guess what Claude wants. Claude can already request several tools in one turn.',
        D: 'Every frequent pair would need its own composite tool. The tool list grows and overlaps, and pairs that nobody planned for stay sequential.',
      },
    },
    {
      id: 6,
      topic: 'Keyword steering in the system prompt',
      domain: 'd2',
      task: '2.1',
      text: 'Trace analysis uncovers a puzzling pattern: when customers use the word "billing" in their messages (e.g., "I have a billing question about my last delivery"), the agent calls get_customer first 81% of the time. When customers phrase equivalent requests without "billing" (e.g., "I have a question about the charge for my last delivery"), it calls lookup_order first 90% of the time. The tool descriptions are precise and clearly scoped. What is the most likely explanation for this behavior?',
      options: [
        {
          letter: 'A',
          text: 'The tool descriptions should include explicit "do not use when" clauses to counteract the keyword-driven bias the model has learned',
        },
        {
          letter: 'B',
          text: 'The system prompt includes phrasing that inadvertently associates terms like "billing" with customer-level operations, creating keyword-driven tool selection bias',
        },
        {
          letter: 'C',
          text: 'Claude\'s pre-training data contains strong associations between "billing" and customer account operations that override well-crafted tool descriptions',
        },
        {
          letter: 'D',
          text: 'The model needs fine-tuning on domain-specific examples to override its default associations between billing terminology and customer lookup tools',
        },
      ],
      correct: 'B',
      explanation:
        'The systematic keyword-dependent split (81% vs 90%) points to explicit instructions in the system prompt that react to the word "billing" and steer the agent toward customer-related tools. Since the tool descriptions are already precise and well-scoped, the discrepancy most likely originates from upstream prompt instructions creating unintended behavioral patterns.',
      wrongExplanations: {
        A: 'Adding "do not use when" clauses to tool descriptions contradicts the premise that the descriptions are already precise and clearly scoped. The problem lies in system prompt instructions that override correct tool selection, not in the tool definitions themselves.',
        C: 'Tool descriptions and prompts normally outweigh general word associations. Blaming the training data also leads to no fix, while the prompt is the part that you can inspect today.',
        D: 'Fine-tuning is expensive and slow, and it comes before anyone has looked at the system prompt. Nothing here shows that the model itself is the cause.',
      },
    },
    {
      id: 7,
      topic: 'stop_reason controls the agentic loop',
      domain: 'd1',
      task: '1.1',
      text: 'You are building the core agentic loop for the support agent. After each Claude API response, your code must decide whether to execute the requested tools and loop back, or to deliver the final message to the customer. What is the correct mechanism for making this decision?',
      options: [
        {
          letter: 'A',
          text: 'Scan Claude\'s response text for closing phrases such as "Let me know if you need anything else" to detect when the conversation is complete.',
        },
        {
          letter: 'B',
          text: 'Enforce a hard ceiling on iterations (e.g., 8 turns) and terminate the loop when the count is reached, regardless of task state.',
        },
        {
          letter: 'C',
          text: 'Inspect the stop_reason field in the API response: continue looping when it is "tool_use" and terminate when it is "end_turn".',
        },
        {
          letter: 'D',
          text: 'Check whether the response contains a text content block with more than a certain number of characters, and treat lengthy text as a signal that the agent is finished.',
        },
      ],
      correct: 'C',
      explanation:
        'The stop_reason field is Claude\'s structured, unambiguous signal for agentic loop control. A value of "tool_use" means Claude is requesting tool execution and expects results back, while "end_turn" means Claude has finished its response and the loop should end.',
      wrongExplanations: {
        A: 'Closing phrases are free text. Claude can write one and still request a tool, or finish without one, so the loop would stop too early or never.',
        B: 'A turn limit is useful as a safety net, but as the main stop condition it cuts off unfinished work and says nothing about whether the task is done.',
        D: 'Claude often writes text together with a tool request. The length of that text says nothing about whether it still waits for a tool result.',
      },
    },
    {
      id: 8,
      topic: 'Few-shot examples for ambiguous tool choice',
      domain: 'd4',
      task: '4.2',
      relatedTasks: ['2.1'],
      text: 'Evaluation logs indicate that for ambiguous messages like "I need to sort out something with a recent purchase," the agent often picks get_customer when lookup_order would be more appropriate. You want to add few-shot examples to your system prompt to sharpen tool selection for these edge cases. Which strategy will be most effective?',
      options: [
        {
          letter: 'A',
          text: 'Provide 12-15 straightforward examples that cover each tool\'s most common and unambiguous use cases to build a strong baseline.',
        },
        {
          letter: 'B',
          text: 'Organize examples by tool category—group all get_customer examples first, then all lookup_order examples—so the model can learn each tool\'s profile.',
        },
        {
          letter: 'C',
          text: 'Expand each tool\'s description with explicit "prefer when" and "avoid when" rules that cover the ambiguous scenarios.',
        },
        {
          letter: 'D',
          text: 'Provide 4-6 examples focused specifically on ambiguous cases, each including a reasoning chain that explains why one tool was selected over the other plausible option.',
        },
      ],
      correct: 'D',
      explanation:
        'A small set of examples targeting the specific ambiguous scenarios where mistakes occur, each with explicit reasoning about why one tool is chosen over the alternative, teaches the model the comparative decision process it needs for edge cases. Worked examples with reasoning outperform declarative rules for nuanced tool selection.',
      wrongExplanations: {
        A: 'The agent already handles the clear cases. A dozen examples of them use tokens and teach nothing about the unclear messages where it fails.',
        B: 'Grouping by tool shows each tool alone. The model needs to see the comparison: why one tool fits an unclear message better than the other.',
        C: 'Static "prefer when" and "avoid when" rules in tool descriptions are less effective than worked examples for teaching nuanced decision-making. The model gains more from observing the actual reasoning process in context than from reading abstract conditional rules.',
      },
    },
    {
      id: 9,
      topic: 'PostToolUse hook normalizes data formats',
      domain: 'd1',
      task: '1.5',
      text: 'Your agent struggles with inconsistent data formats returned by MCP tools: get_customer returns dates as epoch milliseconds, lookup_order returns them as "MM/DD/YYYY" strings, and status fields come back as numeric codes (0=open, 1=resolved, 2=escalated). Several of these tools are third-party MCP servers whose output format you cannot change. What is the most maintainable solution for normalizing these outputs?',
      options: [
        {
          letter: 'A',
          text: 'Register a PostToolUse hook that intercepts each tool\'s output and applies deterministic format transformations before the agent processes the results',
        },
        {
          letter: 'B',
          text: 'Define a convert_formats tool that the agent invokes after every data retrieval to translate raw values into a standard schema',
        },
        {
          letter: 'C',
          text: 'Rewrite the tools you own to emit standardized formats and build thin wrapper tools around the third-party servers',
        },
        {
          letter: 'D',
          text: 'Document every tool\'s data conventions in the system prompt and instruct the agent to mentally convert values during reasoning',
        },
      ],
      correct: 'A',
      explanation:
        'A PostToolUse hook provides a single, deterministic interception point that normalizes all tool outputs—including those from third-party MCP servers—before the agent sees them. This is the most maintainable approach because transformations happen in code, uniformly across all tools, without depending on LLM interpretation or additional tool calls.',
      wrongExplanations: {
        B: 'The agent has to remember to call the conversion tool after every lookup. That is an extra turn each time, and it fails whenever the model skips it.',
        C: 'Rewriting owned tools while wrapping third-party tools creates two parallel normalization strategies, increasing maintenance burden and making it harder to guarantee consistent formatting across the entire tool set.',
        D: 'Converting epoch values and status codes in the model\'s reasoning is error-prone and costs tokens on each request. Code does it exactly and for free.',
      },
    },
    {
      id: 10,
      topic: 'Case facts outside the summarized history',
      domain: 'd5',
      task: '5.1',
      text: 'Your agent uses a sliding-window summarization strategy: once the conversation exceeds 75% of the context limit, earlier turns are condensed into summaries while recent turns remain intact. A recurring complaint from customers is that the agent forgets specific figures they mentioned earlier. For example, a customer says "the $42.50 adjustment you promised" but the agent can\'t locate that amount because it was compressed into "discussed a billing adjustment" fifteen turns prior. What is the best way to solve this?',
      options: [
        {
          letter: 'A',
          text: 'Maintain a complete conversation transcript in an external database and query it whenever the agent detects a back-reference like "you promised" or "as we discussed."',
        },
        {
          letter: 'B',
          text: 'Raise the summarization threshold from 75% to 90% so more of the conversation stays verbatim before compression kicks in.',
        },
        {
          letter: 'C',
          text: 'Rewrite the summarization prompt to require that all dollar amounts, dates, order numbers, and explicit commitments are preserved word-for-word in every summary.',
        },
        {
          letter: 'D',
          text: 'Maintain a structured "case facts" block—containing amounts, dates, identifiers, and commitments—that is populated as the conversation progresses and included in every prompt outside the summarized history.',
        },
      ],
      correct: 'D',
      explanation:
        'A persistent "case facts" block that lives outside the summarized history ensures critical transactional details remain reliably available in every prompt, regardless of how aggressively earlier turns are compressed. This addresses the root cause: summarization is inherently lossy for precise numerical details and commitments.',
      wrongExplanations: {
        A: 'The agent only looks up the transcript if it notices a back-reference. If the customer uses other words, the lost amount stays lost.',
        B: 'A higher threshold only delays the problem. Once the summary runs, the figures are still condensed.',
        C: 'A stricter prompt helps, but each new summary is another chance to drop or change a number. Exact values should not pass through a summarizer at all.',
      },
    },
    {
      id: 11,
      topic: 'Several matching customers need a question',
      domain: 'd5',
      task: '5.2',
      text: 'When a customer provides only their name, get_customer sometimes returns two or three matching profiles. The agent currently selects the profile whose email domain matches the company\'s most common customer domain, but this heuristic leads to incorrect account selection in 18% of multi-match cases. How should you handle this?',
      options: [
        {
          letter: 'A',
          text: 'Add few-shot examples training Claude to use subtle contextual clues (mentioned products, shipping city) to infer which profile is correct without asking the customer.',
        },
        {
          letter: 'B',
          text: 'Change get_customer to apply a scoring algorithm and return only the single highest-confidence match, eliminating the ambiguity entirely.',
        },
        {
          letter: 'C',
          text: 'Build a confidence model that auto-selects when match probability exceeds 90% and prompts for clarification otherwise.',
        },
        {
          letter: 'D',
          text: 'Instruct the agent to ask the customer for a disambiguating detail such as their email address, phone number, or order number whenever get_customer returns more than one match.',
        },
      ],
      correct: 'D',
      explanation:
        'Asking the customer for a disambiguating identifier is the most reliable resolution because the customer has definitive knowledge of their own identity. A single additional conversational turn is a small cost to eliminate the 18% error rate caused by heuristic-based guessing among multiple matches.',
      wrongExplanations: {
        A: 'This teaches the agent to guess better, but it is still a guess. A wrong account can expose personal data, and one question avoids that.',
        B: 'The tool would hide the ambiguity from the agent. Wrong matches still happen, only now nobody can see them.',
        C: 'A 90% threshold still accepts wrong accounts, and the model needs building and calibration. Asking for one identifier is simpler and more reliable.',
      },
    },
    {
      id: 12,
      topic: 'Block a credit over the limit and offer another way',
      domain: 'd1',
      task: '1.5',
      relatedTasks: ['1.4'],
      text: 'The agent may give a goodwill credit with the tool issue_credit. Finance allows at most 40 euros without a person. In an audit, 9 of 600 credits were higher, although the prompt names the limit. Finance now accepts no exception, but customers with a justified higher claim must still get help. What do you build?',
      options: [
        {
          letter: 'A',
          text: 'A PostToolUse hook on issue_credit that reports each credit over 40 euros to finance',
        },
        {
          letter: 'B',
          text: 'A second line in the prompt that explains why finance needs the limit',
        },
        {
          letter: 'C',
          text: 'A nightly job that finds credits over 40 euros and takes them back',
        },
        {
          letter: 'D',
          text: 'A hook before issue_credit that denies amounts over 40 euros and points the agent to escalate_to_human',
        },
      ],
      correct: 'D',
      explanation:
        'A hook that runs before the tool enforces the limit in code, so no credit over 40 euros can go out. The reason in the denial tells the agent which path is open, so the customer still gets help.',
      wrongExplanations: {
        A: 'PostToolUse runs after the tool. The credit is already issued, so finance only learns about the exception.',
        B: 'A reason can make the model follow the rule more often, but the audit shows that a prompt rule still fails in some cases.',
        C: 'The wrong credits still happen, and taking money back from customers creates new complaints.',
      },
    },
    {
      id: 13,
      topic: 'Self-check of the draft against fixed criteria',
      domain: 'd4',
      task: '4.6',
      text: 'Your agent\'s technical resolutions for complex cases—multi-item returns, disputed charges, promotional pricing issues—are accurate, yet customer satisfaction for these cases trails simple-case satisfaction by 18%. Investigation shows the agent resolves the issue correctly but inconsistently communicates the details: sometimes it omits the relevant policy, other times it leaves out expected timelines or follow-up actions. The specific missing element varies case by case. You need to improve response quality without adding human oversight. What approach is most effective?',
      options: [
        {
          letter: 'A',
          text: 'Upgrade from a smaller model to a larger model for flagged complex cases, routing based on a complexity classifier.',
        },
        {
          letter: 'B',
          text: 'Add a final step where the agent asks the customer "Is there anything else you\'d like to know?" before closing the ticket, giving them a chance to request missing details.',
        },
        {
          letter: 'C',
          text: 'Introduce a self-evaluation step where the agent reviews its draft response against completeness criteria—relevant policy, timelines, next steps—and revises before sending.',
        },
        {
          letter: 'D',
          text: 'Create few-shot examples in the system prompt demonstrating fully detailed resolution messages for five frequent complex case types, covering policy context, timelines, and follow-up actions.',
        },
      ],
      correct: 'C',
      explanation:
        'A self-evaluation step (evaluator-optimizer pattern) directly addresses the inconsistent completeness by having the agent check its own draft against explicit criteria before delivering it. Because the specific gaps vary from case to case, a dynamic self-critique catches omissions that static templates or examples cannot anticipate.',
      wrongExplanations: {
        A: 'The resolutions are already accurate, so ability is not the problem. A larger model without completeness criteria can leave out the same details.',
        B: 'Customers do not know which policy or deadline was left out, so they can not ask for it. This moves the quality check to them.',
        D: 'Few-shot examples can demonstrate ideal structure for common case types, but they cannot cover the wide variety of context-specific gaps that differ across cases. This approach is better suited for predictable, repeatable patterns than for the diverse omissions described here.',
      },
    },
    {
      id: 14,
      topic: 'Customer clearly asks for a person',
      domain: 'd5',
      task: '5.2',
      text: 'A customer writes: "Please connect me with a real person. I do not want to talk to a bot." The agent answers with questions about the order, calls two tools and offers a solution. Only after the third request it escalates. Many of these customers give one star, although the offered solutions were right. How should the agent behave?',
      options: [
        {
          letter: 'A',
          text: 'Look up the order first, and escalate only when the case is really difficult',
        },
        {
          letter: 'B',
          text: 'Escalate at once when a customer clearly asks for a person',
        },
        {
          letter: 'C',
          text: 'Measure the mood of the customer, and escalate when it is very negative',
        },
        {
          letter: 'D',
          text: 'Offer a voucher first, and escalate when the customer declines it',
        },
      ],
      correct: 'B',
      explanation:
        'A clear request for a person is a reason to escalate by itself. The agent should respect it immediately, without an investigation, also when it could solve the case.',
      wrongExplanations: {
        A: 'This is what the agent does today. How difficult the case is does not matter when the customer has already decided to talk to a person.',
        C: 'The wish was stated in words, so there is nothing to guess. A calm customer who asks for a person would also be ignored.',
        D: 'A voucher delays the wish of the customer one more time and does not answer it.',
      },
    },
    {
      id: 15,
      topic: 'Escalate when the policy has a gap',
      domain: 'd5',
      task: '5.2',
      relatedTasks: ['1.4'],
      text: 'The agent has already retrieved all relevant data via get_customer and lookup_order. It now faces a situation that requires judgment. Which of the following scenarios represents the most appropriate reason to invoke escalate_to_human?',
      options: [
        {
          letter: 'A',
          text: 'The customer insists they returned an item, but the warehouse scan log shows no inbound package. The agent should escalate because sharing conflicting evidence could upset the customer.',
        },
        {
          letter: 'B',
          text: 'The customer asks about both a shipping delay and a promo code issue. The agent should escalate because handling two separate concerns in one session requires human coordination.',
        },
        {
          letter: 'C',
          text: 'The customer asks for a loyalty-tier upgrade based on lifetime spend. Company policies define tier thresholds for new customers but say nothing about manual upgrades for existing accounts. The agent should escalate because the policy has a gap.',
        },
        {
          letter: 'D',
          text: 'The customer wants to cancel a subscription that renews tomorrow. The agent should escalate because the customer might regret the cancellation after the renewal date passes.',
        },
      ],
      correct: 'C',
      explanation:
        'This is a genuine policy gap: the company\'s rules cover tier thresholds for new customers but are entirely silent on manual upgrades for existing accounts. The agent cannot invent policy, so escalation for human judgment on how to interpret or extend the existing rules is the correct action.',
      wrongExplanations: {
        A: 'Although the situation involves contradictory information, the agent has factual warehouse data it can share with the customer following standard procedures. Escalating to avoid a potentially uncomfortable conversation reflects emotional avoidance, not a genuine operational need for human intervention.',
        B: 'Two concerns in one message are normal work. The agent can split them and solve both with the data that it already has.',
        D: 'Cancelling is a clear and permitted request. Possible regret is a guess about the customer, not a gap in policy or authority.',
      },
    },
  ],
};
