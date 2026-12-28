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
        C: 'Introducing a middleware classifier to intercept and reroute queries is an over-engineered workaround that bypasses the agent\'s built-in tool selection capability rather than fixing the root cause in the tool definitions.',
      },
      studyArea:
        'Customer Support Resolution Agent — review Tool Selection Reliability concepts in the exam study guide.',
      studyAreaLink: '/domains/d2#task-2.1',
    },
    {
      id: 2,
      text: 'Monitoring reveals that in 12% of interactions, your agent bypasses get_customer and immediately calls process_refund using only the customer\'s self-reported email address, occasionally issuing refunds to the wrong account. What is the most reliable way to prevent this?',
      options: [
        {
          letter: 'A',
          text: 'Strengthen the system prompt with bold instructions that customer identity must always be confirmed via get_customer before any financial operations.',
        },
        {
          letter: 'B',
          text: 'Deploy a request analyzer that detects refund intent and dynamically restricts the available tool set to only get_customer until verification is complete.',
        },
        {
          letter: 'C',
          text: 'Implement a programmatic gate that prevents process_refund and lookup_order from executing until get_customer has returned a verified customer ID.',
        },
        {
          letter: 'D',
          text: 'Include few-shot examples in the prompt where the agent always performs identity verification first, even when customers provide seemingly complete information.',
        },
      ],
      correct: 'C',
      explanation:
        'A programmatic gate that blocks downstream tools until get_customer returns a verified customer ID provides a deterministic enforcement mechanism. Unlike prompt-based approaches, it eliminates the possibility of the agent circumventing the verification step, regardless of how the LLM interprets instructions.',
    },
    {
      id: 3,
      text: 'Your agent resolves individual issues at 94% accuracy (e.g., "Where is my order #7890?"). But when customers raise multiple topics in a single message (e.g., "I want a refund for order #7890 and I also need to change the email on my account"), accuracy drops to 58%. The agent tends to address only one topic or confuse parameters between the two. What is the most effective way to improve performance on these compound requests?',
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
          text: 'Include few-shot examples in the system prompt that demonstrate the correct reasoning chain and tool sequence when a customer raises multiple topics at once.',
        },
        {
          letter: 'D',
          text: 'Add a post-response validator that checks whether all mentioned topics were addressed and automatically re-invokes the agent for any that were missed.',
        },
      ],
      correct: 'C',
      explanation:
        'Few-shot examples showing how to reason through and correctly sequence tools for compound requests directly address the gap. Since the agent already handles individual concerns at 94% accuracy, it has the underlying capability; it just needs pattern guidance for decomposing and routing parameters across multiple concerns within a single message.',
      wrongExplanations: {
        A: 'Routing compound messages through a separate model call for decomposition introduces unnecessary latency, cost, and architectural complexity. The agent already understands individual concerns well; prompt-level examples can bridge the gap far more efficiently.',
      },
      studyArea:
        'Customer Support Resolution Agent — review Tool Selection Reliability concepts in the exam study guide.',
      studyAreaLink: '/domains/d2#task-2.1',
    },
    {
      id: 4,
      text: 'For straightforward requests like "cancel order #4455," your agent resolves issues in 3-4 tool calls with a 91% success rate. However, for multi-faceted requests like "I was overcharged, my coupon wasn\'t applied, and I need to return one of the items," the agent takes 14+ tool calls with only 51% resolution. Logs show it tackles each concern one at a time, re-fetching the same customer and order data for every concern. What change would most effectively improve handling of these complex requests?',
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
        'Having the agent identify all concerns upfront, gather shared context once, and investigate each in parallel directly solves both problems: it eliminates redundant data retrieval by reusing customer and order context, and it reduces total tool calls by parallelizing the investigations before producing a single cohesive resolution.',
      wrongExplanations: {
        A: 'Mandatory approval gates between sequential steps would reinforce the serial processing pattern and add even more overhead per concern, worsening rather than improving the redundant data-fetching problem.',
      },
      studyArea:
        'Customer Support Resolution Agent — review Multi-step Workflow Orchestration concepts in the exam study guide.',
      studyAreaLink: '/domains/d1#task-1.2',
    },
    {
      id: 5,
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
    },
    {
      id: 6,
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
      },
      studyArea:
        'Customer Support Resolution Agent — review Tool Selection Reliability concepts in the exam study guide.',
      studyAreaLink: '/domains/d2#task-2.1',
    },
    {
      id: 7,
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
    },
    {
      id: 8,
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
        C: 'Static "prefer when" and "avoid when" rules in tool descriptions are less effective than worked examples for teaching nuanced decision-making. The model gains more from observing the actual reasoning process in context than from reading abstract conditional rules.',
      },
      studyArea:
        'Customer Support Resolution Agent — review Tool Selection Reliability concepts in the exam study guide.',
      studyAreaLink: '/domains/d2#task-2.1',
    },
    {
      id: 9,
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
        C: 'Rewriting owned tools while wrapping third-party tools creates two parallel normalization strategies, increasing maintenance burden and making it harder to guarantee consistent formatting across the entire tool set.',
      },
      studyArea:
        'Customer Support Resolution Agent — review Agent SDK Hook Patterns concepts in the exam study guide.',
      studyAreaLink: '/domains/d1#task-1.5',
    },
    {
      id: 10,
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
      studyArea:
        'Customer Support Resolution Agent — review Conversation Context concepts in the exam study guide.',
      studyAreaLink: '/domains/d5#task-5.1',
    },
    {
      id: 11,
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
      studyArea:
        'Customer Support Resolution Agent — review Ambiguity Resolution concepts in the exam study guide.',
      studyAreaLink: '/domains/d5#task-5.2',
    },
    {
      id: 12,
      text: 'Your agent repeatedly invokes lookup_order when customers inquire about their account settings (e.g., "how do I update my payment method?"), instead of calling get_customer. Both tools have bare-minimum descriptions ("Looks up order information" / "Fetches customer data") and accept overlapping identifier inputs. What is the highest-leverage first step to fix this?',
      options: [
        {
          letter: 'A',
          text: 'Enrich each tool\'s description with the input formats it accepts, representative query examples, boundary conditions, and guidance on when to choose it over similar tools.',
        },
        {
          letter: 'B',
          text: 'Add 6-8 few-shot examples in the system prompt showing account-related queries correctly routed to get_customer.',
        },
        {
          letter: 'C',
          text: 'Merge both tools into a single unified_lookup tool that internally routes to the correct backend based on the identifier type.',
        },
        {
          letter: 'D',
          text: 'Add a pre-processing layer that parses the user\'s message for keywords and identifier patterns and pre-selects the appropriate tool before the agent runs.',
        },
      ],
      correct: 'A',
      explanation:
        'Expanding tool descriptions with input formats, representative queries, edge cases, and decision boundaries directly addresses the root cause: minimal descriptions that give the LLM insufficient information to distinguish between similar tools. This is a low-effort, high-impact first step that improves the primary mechanism through which LLMs decide which tool to call.',
    },
    {
      id: 13,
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
        D: 'Few-shot examples can demonstrate ideal structure for common case types, but they cannot cover the wide variety of context-specific gaps that differ across cases. This approach is better suited for predictable, repeatable patterns than for the diverse omissions described here.',
      },
      studyArea:
        'Customer Support Resolution Agent — review Self-Evaluation Patterns concepts in the exam study guide.',
      studyAreaLink: '/domains/d4#task-4.6',
    },
    {
      id: 14,
      text: 'Your agent\'s first-contact resolution rate is 52%, far below the 80% target. Log analysis shows it escalates routine cases—like standard warranty replacements where the customer has already provided a receipt photo—while attempting to autonomously resolve situations that require manager-level policy exceptions. What is the most effective way to correct this escalation calibration?',
      options: [
        {
          letter: 'A',
          text: 'Have the agent output a confidence score before each action and automatically escalate when confidence drops below a set threshold.',
        },
        {
          letter: 'B',
          text: 'Train a separate classification model on historical ticket data to predict escalation need before the main agent begins processing.',
        },
        {
          letter: 'C',
          text: 'Define explicit escalation criteria in the system prompt accompanied by few-shot examples that illustrate the boundary between self-resolvable and escalation-worthy cases.',
        },
        {
          letter: 'D',
          text: 'Integrate real-time sentiment detection and escalate automatically when customer frustration exceeds a defined level.',
        },
      ],
      correct: 'C',
      explanation:
        'Explicit escalation criteria with few-shot examples directly address the core problem: the agent lacks clear decision boundaries between cases it should handle and cases it should escalate. This is the most proportionate and effective first intervention, requiring no additional infrastructure while teaching the agent precisely where the line is.',
      studyArea:
        'Customer Support Resolution Agent — review Escalation Criteria concepts in the exam study guide.',
      studyAreaLink: '/domains/d5#task-5.2',
    },
    {
      id: 15,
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
      },
      studyArea:
        'Customer Support Resolution Agent — review Escalation Decisions concepts in the exam study guide.',
      studyAreaLink: '/domains/d1#task-1.4',
    },
  ],
};
