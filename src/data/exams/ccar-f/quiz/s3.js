export const s3 = {
  id: 's3',
  title: 'Multi-Agent Research System',
  shortTitle: 'Multi-Agent System',
  context:
    'You are building a multi-agent research system using the Claude Agent SDK. A coordinator agent delegates tasks to specialized subagents: one for web searches, one for document analysis, one for synthesizing findings, and one for generating reports. The system investigates topics and produces comprehensive, cited reports.',
  color: '#7b1fa2',
  questions: [
    {
      id: 1,
      topic: 'Retry transient errors inside the subagent',
      domain: 'd2',
      task: '2.2',
      relatedTasks: ['5.3'],
      text: 'The web search subagent regularly hits transient issues during research tasks—rate-limited API responses from search providers, DNS resolution failures on certain domains, and occasional socket timeouts when fetching page content. Currently, every failure is immediately returned to the coordinator, which then decides whether to retry the query, try an alternative search provider, or abort. This creates a bottleneck where the coordinator spends most of its reasoning budget on routine failure management rather than research orchestration. What is the most effective architectural improvement?',
      options: [
        {
          letter: 'A',
          text: 'Build a centralized retry service that sits between all subagents and the coordinator, intercepting failures and applying configurable retry policies before any error reaches the coordinator.',
        },
        {
          letter: 'B',
          text: 'Have the coordinator pre-validate all search queries and target URLs before dispatching them to the web search subagent, filtering out requests likely to fail.',
        },
        {
          letter: 'C',
          text: 'Configure the subagent to silently suppress all transient errors and return whatever partial data it collected, marking the response as complete so the coordinator does not need to intervene.',
        },
        {
          letter: 'D',
          text: 'Equip the subagent with local retry and fallback logic for transient issues, escalating to the coordinator only when recovery attempts are exhausted, along with details of what was tried and any partial data gathered.',
        },
      ],
      correct: 'D',
      explanation:
        'Equipping the subagent with local retry and fallback logic follows the principle of handling errors at the lowest level capable of resolving them. This frees the coordinator from routine failure management while ensuring that genuinely unresolvable problems are still escalated with full context, including what recovery strategies were attempted and any partial results obtained.',
      wrongExplanations: {
        A: 'A central service does not know what the subagent was trying to do, so it can not choose a useful fallback. It is also one more component that can fail.',
        B: 'Rate limits, DNS errors and timeouts appear at run time. Checking queries and URLs before the call can not predict them.',
        C: 'Marking partial data as complete hides the gap. The coordinator can not react, and the report looks better supported than it is.',
      },
    },
    {
      id: 2,
      topic: 'Shorter structured output from upstream agents',
      domain: 'd5',
      task: '5.1',
      relatedTasks: ['1.2'],
      text: 'Performance testing reveals that the web search subagent produces approximately 110K tokens of raw page extracts with inline commentary, and the document analysis subagent generates around 90K tokens including verbose reasoning traces and full-text quotations. Together these 200K tokens far exceed the synthesis agent\'s optimal operating range of 60K tokens, causing degraded output quality. What is the most effective solution?',
      options: [
        {
          letter: 'A',
          text: 'Deploy a shared knowledge graph that upstream agents write to and the synthesis agent queries selectively using graph traversal tools',
        },
        {
          letter: 'B',
          text: 'Restructure upstream agents to emit concise structured outputs (extracted claims, source metadata, confidence indicators) rather than raw content and verbose reasoning chains',
        },
        {
          letter: 'C',
          text: 'Split the synthesis agent into multiple specialized synthesizers, each handling a subset of the input so no single agent exceeds its token budget',
        },
        {
          letter: 'D',
          text: 'Insert a compression agent between the upstream agents and the synthesis agent that distills outputs into shorter summaries',
        },
      ],
      correct: 'B',
      explanation:
        'Restructuring upstream agents to emit concise structured outputs tackles the root cause by reducing token volume at its origin while retaining the essential information the synthesis agent needs. This eliminates bloated raw content and reasoning traces that inflate token counts without contributing value to the synthesis step.',
      wrongExplanations: {
        A: 'A shared knowledge graph introduces substantial architectural complexity and requires the synthesis agent to formulate graph queries to retrieve findings, which risks incomplete coverage if queries miss relevant nodes. The synthesis task requires holistic awareness of all findings, not selective retrieval, making this approach poorly suited to the problem.',
        C: 'Splitting the synthesis splits the overview too. Someone still has to combine the parts, and the raw text is still produced and paid for.',
        D: 'A compression step adds latency and cost, and it may cut citations because it does not know what matters. It is better not to produce the extra text at all.',
      },
    },
    {
      id: 3,
      topic: 'Scoped tool for simple citation checks',
      domain: 'd2',
      task: '2.3',
      relatedTasks: ['1.2'],
      text: 'Latency analysis shows that the report generation subagent frequently pauses to request citation verification from the coordinator, which forwards the request to the document analysis subagent and returns the result. This round-trip pattern occurs an average of 8 times per report, adding 35% to total generation time. Closer examination reveals that 85% of these verification requests are straightforward bibliographic lookups (confirming author names, publication dates, DOI numbers), while 15% involve substantive cross-referencing across multiple sources. What is the most effective way to reduce this overhead while preserving accuracy?',
      options: [
        {
          letter: 'A',
          text: 'Provide the report generation subagent with a scoped check_citation tool that handles simple bibliographic lookups directly, while substantive cross-referencing requests continue routing through the coordinator to the document analysis subagent.',
        },
        {
          letter: 'B',
          text: 'Have the document analysis subagent pre-generate an exhaustive citation index during its analysis phase, anticipating every reference the report generation subagent might need to verify.',
        },
        {
          letter: 'C',
          text: 'Batch all citation verifications: have the report generation subagent collect every needed verification into a single list, return it to the coordinator at the end, and then regenerate the report once all verifications come back.',
        },
        {
          letter: 'D',
          text: 'Give the report generation subagent full access to the document analysis subagent\'s tool suite so it can perform any verification independently without coordinator involvement.',
        },
      ],
      correct: 'A',
      explanation:
        'Providing a scoped citation-checking tool eliminates the round-trip overhead for the 85% of verifications that are simple lookups, while preserving the coordinator-mediated path for the 15% requiring substantive cross-referencing. This follows the principle of least privilege by keeping the report generation agent focused on its core responsibility with only the minimal additional capability needed.',
      wrongExplanations: {
        B: 'Pre-generating an exhaustive citation index relies on predicting which references the report generation subagent will need to verify, which is inherently speculative. This wastes processing time building an index that may not match actual verification needs, and cannot anticipate references that emerge only during the report drafting process.',
        C: 'Batching keeps the detour through the coordinator and forces a second version of the report. Later sections may also build on facts that are not checked yet.',
        D: 'The full tool suite gives the report agent far more than it needs. It could start to analyze documents itself, and tool choice gets less reliable.',
      },
    },
    {
      id: 4,
      topic: 'Failed access is not an empty result',
      domain: 'd2',
      task: '2.2',
      relatedTasks: ['5.3'],
      text: 'During a healthcare policy research task, the document analysis subagent processes three types of sources with different outcomes: peer-reviewed journals returned 22 relevant articles, government regulatory filings returned "no matching records," and hospital database queries returned "authentication failed — session expired." When designing error propagation back to the coordinator, what approach enables the best recovery decisions?',
      options: [
        {
          letter: 'A',
          text: 'Have the subagent handle all non-success outcomes internally with retries and only surface errors that persist after multiple attempts, keeping the coordinator focused on orchestration.',
        },
        {
          letter: 'B',
          text: 'Clearly differentiate infrastructure failures (expired session) that require corrective action from legitimate empty results ("no matching records") that represent completed searches with no findings.',
        },
        {
          letter: 'C',
          text: 'Compute a composite reliability score (e.g., "1 of 3 sources failed") and return it alongside the successful results, with full diagnostic logs available if the coordinator requests them.',
        },
        {
          letter: 'D',
          text: 'Treat both the empty results and the authentication failure as errors requiring coordinator intervention, since neither produced usable research data.',
        },
      ],
      correct: 'B',
      explanation:
        'An expired authentication session (infrastructure failure) and "no matching records" (valid empty result) are fundamentally different outcomes demanding different responses. Differentiating them lets the coordinator re-authenticate and retry the hospital database while correctly treating the empty regulatory filings as a legitimate, informative finding rather than a problem to solve.',
      wrongExplanations: {
        A: 'Handling all non-success outcomes internally with retries hides critical context from the coordinator, such as the distinction between a source that was successfully queried but returned nothing and one that could not be reached at all. The coordinator needs this visibility to manage resource allocation and decide whether additional action is warranted.',
        C: 'A score like "1 of 3 failed" does not say what failed or how to fix it. The coordinator would need the logs for every decision.',
        D: '"No matching records" is a valid answer. Treating it as an error leads to useless retries of a search that worked.',
      },
    },
    {
      id: 5,
      topic: 'Permanent failure goes to the coordinator with details',
      domain: 'd5',
      task: '5.3',
      relatedTasks: ['2.2'],
      text: 'The web search subagent encounters a data source that consistently returns malformed HTML — the page structure is so broken that no parser can extract meaningful content from it. How should the system handle this failure?',
      options: [
        {
          letter: 'A',
          text: 'Quietly omit the source from the results and proceed with other successfully parsed pages so the workflow is not disrupted.',
        },
        {
          letter: 'B',
          text: 'Raise an unhandled exception that propagates upward and halts the entire multi-agent research pipeline.',
        },
        {
          letter: 'C',
          text: 'Attempt to parse the malformed HTML five times using different parser configurations with increasing timeouts before giving up.',
        },
        {
          letter: 'D',
          text: 'Return the failure details and source URL to the coordinator agent so it can decide whether to try an alternative source, a cached version, or skip the page.',
        },
      ],
      correct: 'D',
      explanation:
        'Returning failure details to the coordinator preserves decision-making authority at the appropriate level. The coordinator can choose the best recovery path — such as fetching an archived version, trying a different URL, or skipping the source — while maintaining full visibility into what went wrong and why.',
      wrongExplanations: {
        A: 'The report would have a gap that nobody knows about. A missing source must be visible, also when the rest worked.',
        B: 'One broken page is no reason to lose the work of all other subagents. The rest of the research is still useful.',
        C: 'Repeatedly attempting to parse structurally broken HTML with different configurations is futile because the corruption is inherent to the source content, not a transient parsing issue. This wastes compute resources on a permanent condition that retries cannot resolve.',
      },
    },
    {
      id: 6,
      topic: 'Replace a generic tool with a scoped one',
      domain: 'd2',
      task: '2.3',
      text: 'You originally gave the synthesis subagent a general-purpose query_data tool designed to retrieve information from any connected system. In production, you discover the synthesis agent is using this tool to run live web searches and pull fresh data during synthesis — behavior reserved for the web search subagent. This leads to contradictory findings when live results differ from the web search agent\'s earlier snapshot. What is the most effective fix?',
      options: [
        {
          letter: 'A',
          text: 'Replace query_data with a retrieve_findings tool scoped to only access the stored results already collected by other subagents.',
        },
        {
          letter: 'B',
          text: 'Add explicit instructions to the synthesis agent\'s system prompt stating it must not use query_data for live web searches and should only access pre-collected data.',
        },
        {
          letter: 'C',
          text: 'Add a URL allowlist filter to query_data that blocks requests to external web domains while permitting internal data store access.',
        },
        {
          letter: 'D',
          text: 'Remove query_data entirely from the synthesis agent and require it to request any additional data through the coordinator, which routes to the appropriate subagent.',
        },
      ],
      correct: 'A',
      explanation:
        'Replacing the general-purpose tool with one scoped to only access stored subagent results eliminates the misuse at the interface level. This follows the principle of least privilege by making live web searches structurally impossible for the synthesis agent rather than relying on prompt-based instructions that the model may not consistently follow.',
      wrongExplanations: {
        B: 'An instruction lowers the misuse but does not prevent it. The tool can still search the web, so some runs still will.',
        C: 'The tool stays generic, and the filter must know every connected system. New sources or internal proxies to live data slip through.',
        D: 'Synthesis needs the collected findings all the time. Without any retrieval tool, each lookup becomes a round trip through the coordinator.',
      },
    },
    {
      id: 7,
      topic: 'Structured error with partial results',
      domain: 'd5',
      task: '5.3',
      relatedTasks: ['2.2'],
      text: 'The document analysis subagent encounters a rate limit from a third-party API while retrieving supplementary metadata for academic papers. You need to design how this failure information reaches the coordinator so it can decide on next steps. Which error propagation approach best enables intelligent recovery?',
      options: [
        {
          letter: 'A',
          text: 'Let the rate-limit exception bubble up unhandled to a global error handler that logs the failure and terminates the research pipeline.',
        },
        {
          letter: 'B',
          text: 'Return a structured error payload to the coordinator containing the failure type (rate limit), the affected query parameters, any metadata already retrieved, and suggested recovery options such as waiting or using cached data.',
        },
        {
          letter: 'C',
          text: 'Implement an internal retry loop with increasing delays within the subagent, and only return a generic "metadata unavailable" status after all retries fail.',
        },
        {
          letter: 'D',
          text: 'Catch the rate-limit error inside the subagent and return the papers without metadata, marking them as fully processed.',
        },
      ],
      correct: 'B',
      explanation:
        'Returning a structured error payload — including the failure type, affected queries, partial results, and suggested alternatives — gives the coordinator the full picture needed for intelligent recovery. It can decide whether to wait and retry, use cached metadata, or proceed without it, all based on concrete information rather than guesswork.',
      wrongExplanations: {
        A: 'A missing piece of supplementary metadata is a small problem. Ending the whole pipeline throws away good results.',
        C: 'Local retries are fine, but the final status says nothing. The coordinator does not learn the cause, the affected papers or what was already retrieved.',
        D: '"Fully processed" is not true here. The coordinator believes that the metadata does not exist and will never try again.',
      },
    },
    {
      id: 8,
      topic: 'Coordinator splits the research without overlap',
      domain: 'd1',
      task: '1.2',
      text: 'During a competitive landscape analysis, you notice the web search subagent and the document analysis subagent are both independently researching the same competitor companies, producing highly redundant findings. The combined output contains extensive duplication, inflating token usage by roughly 80% without meaningfully expanding research coverage. What is the most effective way to address this?',
      options: [
        {
          letter: 'A',
          text: 'Switch to sequential execution where the document analysis agent runs first, then the web search agent receives its findings and only searches for information not already covered',
        },
        {
          letter: 'B',
          text: 'Have the coordinator divide the competitive landscape into non-overlapping segments before dispatching tasks, assigning specific competitors or market dimensions to each subagent',
        },
        {
          letter: 'C',
          text: 'Let both agents work in parallel without constraints, then add a deduplication step that merges overlapping findings before passing them to the synthesis agent',
        },
        {
          letter: 'D',
          text: 'Create a real-time shared workspace where each subagent publishes its current research focus, enabling the other to dynamically adjust and avoid covering the same ground',
        },
      ],
      correct: 'B',
      explanation:
        'Having the coordinator divide the research space into non-overlapping segments before delegation tackles the root cause — ambiguous task boundaries — at the earliest possible point. This preserves the efficiency of parallel execution while structurally preventing duplicated effort and wasted tokens.',
      wrongExplanations: {
        A: 'Running one after the other removes the time advantage of two agents. The second one also has to read all findings of the first.',
        C: 'The duplicated work is already done and paid for when the cleanup starts. It fixes the output, not the token usage.',
        D: 'A real-time shared workspace introduces coordination complexity, potential race conditions, and communication overhead between agents that operate best in isolation. Some duplication will still occur before agents detect each other\'s focus. Proactive partitioning by the coordinator is both simpler and more reliable than reactive coordination between subagents.',
      },
    },
    {
      id: 9,
      topic: 'Overlapping tool names and descriptions',
      domain: 'd2',
      task: '2.1',
      text: 'Monitoring dashboards show that requests like "summarize the uploaded compliance audit" are handled by the web search subagent 40% of the time instead of the document analysis subagent. Investigation reveals the web search agent exposes a process_information tool described as "processes information sources and generates structured summaries," while the document analysis agent has a process_document tool described as "processes documents and generates structured summaries." How should you fix this misrouting?',
      options: [
        {
          letter: 'A',
          text: 'Rename the web search tool to format_search_results and update its description to "formats and structures data retrieved from web search queries and online sources."',
        },
        {
          letter: 'B',
          text: 'Add routing examples to the coordinator\'s system prompt: "uploaded compliance audit → document analysis agent" and "find information online → web search agent."',
        },
        {
          letter: 'C',
          text: 'Enhance the document analysis tool\'s description to list supported formats ("PDFs, spreadsheets, Word files, uploaded audits") without changing the web search tool.',
        },
        {
          letter: 'D',
          text: 'Deploy a classification layer that inspects whether the user\'s input references a file upload or a web query before the coordinator selects a subagent.',
        },
      ],
      correct: 'A',
      explanation:
        'Renaming the web search tool to `format_search_results` and rewriting its description to explicitly reference web search queries eliminates the semantic ambiguity between the two tools. This addresses the root cause — overlapping tool names and descriptions — making each tool\'s scope unambiguous so the coordinator routes correctly without additional logic.',
      wrongExplanations: {
        B: 'Routing examples help with the phrases that they show. The two tools still sound the same, so other wording is still misrouted.',
        C: 'One better description is half of the fix. The web search tool still claims to process any "information source", which includes an uploaded file.',
        D: 'A classifier adds a component to work around two unclear descriptions. Clear names and scopes solve it at the source.',
      },
    },
    {
      id: 10,
      topic: 'Keep both conflicting values with their sources',
      domain: 'd5',
      task: '5.6',
      text: 'While processing sources on renewable energy costs, the document analysis subagent finds that a World Bank report projects solar panel costs dropping 55% by 2030, while an equally authoritative International Energy Agency study projects only a 20% reduction over the same period. Both sources are well-cited and the difference would materially affect the final report\'s conclusions. What is the most effective way for the document analysis agent to handle this?',
      options: [
        {
          letter: 'A',
          text: 'Evaluate the methodology of each source, select the projection with stronger supporting evidence, and use that figure as the primary data point with a brief note about the alternative.',
        },
        {
          letter: 'B',
          text: 'Include both projections in the analysis output as-is without highlighting the disagreement, letting downstream agents determine relevance from the broader research context.',
        },
        {
          letter: 'C',
          text: 'Include both projections in the analysis with a clear annotation flagging the conflict and attributing each figure to its source, then let the coordinator determine how to reconcile before synthesis proceeds.',
        },
        {
          letter: 'D',
          text: 'Pause all document processing and immediately escalate to the coordinator to resolve which projection is correct before the agent continues with remaining documents.',
        },
      ],
      correct: 'C',
      explanation:
        'This approach respects separation of concerns: the document analysis agent finishes its primary job without blocking, preserves both conflicting data points with clear source attribution, and appropriately defers the reconciliation decision to the coordinator, which has the broader research context needed to determine how to handle the disagreement.',
      wrongExplanations: {
        A: 'Both sources are credible, so choosing one is a decision for someone with the full picture. A short note hides how large the difference is.',
        B: 'Without a flag, later agents may not notice the conflict. They could use one number, or both in different sections.',
        D: 'One conflict does not block the other documents. The agent can finish its work and report the conflict together with the results.',
      },
    },
    {
      id: 11,
      topic: 'Key findings first against "lost in the middle"',
      domain: 'd5',
      task: '5.1',
      text: 'Quality reviews reveal a recurring pattern in synthesis outputs. When the combined input from all subagents reaches approximately 80K tokens, the synthesis agent consistently incorporates details from the opening section (first ~12K tokens of web search highlights) and the closing section (last ~8K tokens of document conclusions), but neglects substantial findings embedded in the middle ~60K tokens — including data directly relevant to the core research question. How should you restructure the aggregated input to fix this?',
      options: [
        {
          letter: 'A',
          text: 'Feed subagent results to the synthesis agent one source at a time in sequence, having it process and integrate each source completely before receiving the next.',
        },
        {
          letter: 'B',
          text: 'Randomize the ordering of subagent outputs for each research task so that no single source type consistently occupies the neglected middle positions.',
        },
        {
          letter: 'C',
          text: 'Aggressively compress all subagent outputs to stay under 15K tokens total, ensuring the entire input falls within the model\'s highest-attention range.',
        },
        {
          letter: 'D',
          text: 'Prepend an executive summary of the most important findings from all subagents and add clearly labeled section dividers throughout the body to aid navigation of the middle content.',
        },
      ],
      correct: 'D',
      explanation:
        'Prepending an executive summary leverages the primacy effect by placing the most critical findings in the position the model attends to most reliably. Adding clearly labeled section dividers throughout the body helps the model navigate and attend to middle-section content, directly counteracting the "lost in the middle" phenomenon without discarding any information.',
      wrongExplanations: {
        A: 'Step by step integration gives the first sources more influence and needs many calls. It also makes it harder to compare all findings at once.',
        B: 'Random order only changes which findings get lost. Some content is always in the middle.',
        C: 'Going from 80K to 15K tokens removes most of the details. The missing findings would then be deleted instead of overlooked.',
      },
    },
    {
      id: 12,
      topic: 'Coverage notes for missing sources',
      domain: 'd5',
      task: '5.3',
      relatedTasks: ['5.6'],
      text: 'During a market analysis task, the web search subagent successfully retrieves data from financial databases and trade publications but fails to access two sources — a proprietary analyst platform (subscription expired) and a government statistics portal (server maintenance). The document analysis subagent processes all provided reports without issues. The synthesis subagent now needs to produce a market overview from this incomplete input. What is the most effective error propagation strategy?',
      options: [
        {
          letter: 'A',
          text: 'Have the synthesis subagent refuse to produce output and return an error to the coordinator, flagging that upstream data is incomplete and requesting a full re-run once all sources are available.',
        },
        {
          letter: 'B',
          text: 'Have the synthesis subagent produce the market overview while annotating which conclusions are well-grounded in available data and which areas lack coverage due to inaccessible sources.',
        },
        {
          letter: 'C',
          text: 'Have the synthesis subagent pause and ask the coordinator to resolve the missing sources — by renewing the subscription and waiting for the portal to come back online — before beginning synthesis.',
        },
        {
          letter: 'D',
          text: 'Proceed with synthesis using the available data and generate output that makes no mention of the missing sources, presenting all conclusions with equal confidence.',
        },
      ],
      correct: 'B',
      explanation:
        'Producing output with coverage annotations embodies graceful degradation with transparency. The synthesis agent delivers maximum value from the data that is available while clearly communicating which areas have gaps due to inaccessible sources, enabling downstream consumers to make informed judgments about confidence levels and data completeness.',
      wrongExplanations: {
        A: 'Most of the data is there. Refusing any output for two missing sources gives the user nothing, and a full re-run may meet the same problem.',
        C: 'A subscription renewal or a server maintenance can take days. The synthesis would wait for something that the system can not control.',
        D: 'The reader can not see which conclusions have weak support. Equal confidence for all of them is misleading.',
      },
    },
    {
      id: 13,
      topic: 'Why all communication goes through the coordinator',
      domain: 'd1',
      task: '1.2',
      text: 'A team member proposes a performance optimization: have the web search subagent pass its results directly to the synthesis subagent rather than sending them back through the coordinator first. What is the primary benefit of maintaining the coordinator as the central hub for all inter-subagent communication?',
      options: [
        {
          letter: 'A',
          text: 'The coordinator combines outputs from multiple subagents into a single payload, reducing the number of network round-trips and improving overall throughput',
        },
        {
          letter: 'B',
          text: 'Only the coordinator has the serialization capabilities needed to convert subagent outputs into formats other subagents can consume',
        },
        {
          letter: 'C',
          text: 'The coordinator maintains visibility into all data flows, applies uniform error handling policies, and controls exactly what context each subagent receives',
        },
        {
          letter: 'D',
          text: 'Subagents run in sandboxed environments with no shared memory, and the coordinator is the only component with the permissions to broker data between them',
        },
      ],
      correct: 'C',
      explanation:
        'The coordinator-as-hub pattern provides centralized visibility into all data flows, consistent error handling across every interaction, and fine-grained control over the information each subagent receives. These are the core advantages of hub-and-spoke communication in a multi-agent architecture.',
      wrongExplanations: {
        A: 'The hub adds a step between the subagents, so it does not make the system faster. The benefit is control, not throughput.',
        B: 'Subagent results are normal text or JSON. No special serialization is needed that only a coordinator could do.',
        D: 'Isolated context is real, but it is not a permission barrier. The team member\'s idea would work technically, it only loses visibility and control.',
      },
    },
    {
      id: 14,
      topic: 'Task decomposition that is too narrow',
      domain: 'd1',
      task: '1.2',
      text: 'After running the system on the topic "global supply chain disruptions," you find that each subagent performs well individually: the web search agent retrieves relevant news stories, the document analysis agent accurately processes trade reports, and the synthesis agent produces coherent output. Yet the final report focuses exclusively on semiconductor shortages, entirely omitting disruptions in agriculture, pharmaceuticals, and energy. Reviewing the coordinator\'s logs, you see it decomposed the topic into: "chip manufacturing delays," "GPU supply constraints," and "semiconductor fab capacity." What is the most likely root cause?',
      options: [
        {
          letter: 'A',
          text: 'The web search agent\'s search terms are biased toward technology topics and need broadening to cover other supply chain sectors.',
        },
        {
          letter: 'B',
          text: 'The document analysis agent is discarding sources about non-technology supply chains because its relevance scoring is calibrated too narrowly.',
        },
        {
          letter: 'C',
          text: 'The coordinator agent decomposed the broad topic into overly narrow subtasks focused on a single sector, so the subagents never received assignments covering other disrupted industries.',
        },
        {
          letter: 'D',
          text: 'The synthesis agent lacks guidelines for detecting when the findings it receives represent only a subset of the topic\'s full scope.',
        },
      ],
      correct: 'C',
      explanation:
        'The coordinator broke "global supply chain disruptions" into three semiconductor-specific subtasks, completely omitting agriculture, pharmaceuticals, and energy. Each subagent correctly executed its assigned task — the problem lies upstream in the coordinator\'s task decomposition, which was too narrow to cover the breadth of the research topic.',
      wrongExplanations: {
        A: 'The search agent found good material for the subtasks that it got. Wider search terms can not cover sectors that were never assigned.',
        B: 'The logs show no other sectors in the assignments, so there was nothing to discard. The document agent worked inside its task.',
        D: 'A gap check in the synthesis would help to notice the problem. It is not the cause, because the gap already exists in the coordinator\'s plan.',
      },
    },
    {
      id: 15,
      topic: 'Sliding window over results loses early facts',
      domain: 'd5',
      task: '5.1',
      relatedTasks: ['5.6'],
      text: 'To save tokens, the coordinator keeps only the eight newest search results in its context. Older results are removed. In long research runs, the final report misses important numbers from the first searches, and some topics are searched a second time. You want to keep the token limit. What is the best change?',
      options: [
        {
          letter: 'A',
          text: 'Raise the window from eight to twelve results.',
        },
        {
          letter: 'B',
          text: 'Before a result leaves the window, save its key facts with the source in a separate findings list that is part of every request.',
        },
        {
          letter: 'C',
          text: 'Tell the coordinator to remember important numbers from older results.',
        },
        {
          letter: 'D',
          text: 'Keep the eight longest results instead of the eight newest ones.',
        },
      ],
      correct: 'B',
      explanation:
        'A sliding window limits the tokens, but everything outside it is gone. A compact list of facts and sources keeps what matters, so the coordinator knows what is already found and can still cite it.',
      wrongExplanations: {
        A: 'Longer runs lose their early results again, only a few searches later. It also costs tokens that you want to save.',
        C: 'The model has no memory between requests. What is not in the context can not be remembered.',
        D: 'The length of a result says nothing about its value. Important short results would be dropped, and the context gets fuller.',
      },
    },
  ],
};
