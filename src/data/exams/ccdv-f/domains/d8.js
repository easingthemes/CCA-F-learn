import { examNotes } from '../examNotes';

const API = 'https://platform.claude.com/docs/en';
const CODE = 'https://code.claude.com/docs/en';
const MCP = 'https://modelcontextprotocol.io';

export const d8 = {
  id: 'd8',
  name: 'Tools and MCP',
  weight: 10,
  color: '#6d4c41',
  taskStatements: [
    {
      id: '8.1',
      title: 'Tool Design and Response Shaping',
      summary: 'Build a tool that Claude calls at the right time with the right input, that returns only what the next step needs, and that explains its errors.',
      knowledge: [
        'Claude sees only name, description, schema and results. It never sees your code',
        'The description matters most: what it does, when to use it and when not, what each parameter means, what it does not return. Use at least 3 or 4 sentences',
        'Wrong arguments are usually a problem of the description or the schema, not of the model',
        'strict: true makes the input follow the schema. input_examples show the format of complex inputs',
        'Three execution sides: your own tool in your code, a tool with an Anthropic schema in your code (bash, text editor, memory), a server tool at Anthropic (web search, web fetch, code execution)',
        'Anthropic-schema tools are part of the training, so Claude uses them better than your own copy',
        'A tool error goes back as tool_result with is_error: true and a text that says what to do next',
        'tool_choice "any" or a named tool returns a 400 error on the newest Opus, Sonnet and Fable models. Use auto, a clear request and strict tools',
        'Claude can call several tools at once. All results go back together in one user message',
        'With more than 30 to 50 loaded tools, Claude picks the right one less often',
        'Tool search loads definitions only when needed (defer_loading: true). Keep the 3 to 5 most used tools always loaded',
        'Programmatic tool calling: Claude writes code that calls your tools, and only the final output enters the context',
      ],
      skills: [
        'Describe parameters with format and example: "invoice_id: starts with INV-, for example INV-20391. Not the customer number"',
        'Return names and stable IDs, only the needed fields, and say when the list was cut: "20 of 312, use page=2"',
        'Offer a detail level or filter parameters instead of always returning everything',
        'Combine steps that always belong together into one tool, and put a service prefix in the name (jira_search_issues)',
        'Use enums instead of free text where the values are known',
        'Approval pattern: the tool returns a preview, a person confirms in your app, and only then your code runs the action',
        'Make write tools safe to repeat, for example with an idempotency key, because Claude or your loop may call them twice',
        'Order of work for many tools: cache the definitions, then tool search, then clear old results',
      ],
      tables: [
        {
          title: 'What happened and what to return',
          columns: ['Case', 'Weak result', 'Useful result'],
          rows: [
            ['Wrong format', '"Error 422"', 'is_error: "due_date must be YYYY-MM-DD, you sent 3/4/26"'],
            ['Nothing found', 'Empty string', '"0 invoices for customer C-118 in 2026. The customer exists"'],
            ['Service is down', 'Exception ends the loop', 'is_error: "Billing is not reachable. Do not retry, tell the user"'],
            ['No permission', '"Failed"', 'is_error: "This user may not see salaries. Do not try another tool"'],
            ['Huge result', '4,000 lines of JSON', 'Summary, first 20 rows, how to get more'],
          ],
        },
        {
          title: 'Where should it run?',
          columns: ['Side', 'Examples', 'Choose it when'],
          rows: [
            ['Your code, own schema', 'Your order system, internal APIs', 'Private data, own rules, approval needed'],
            ['Your code, Anthropic schema', 'bash, text editor, memory, computer use', 'Standard actions in your environment'],
            ['Anthropic servers', 'web_search, web_fetch, code_execution', 'No own infrastructure wanted, data may leave your network'],
          ],
        },
      ],
      examples: [
        {
          label: 'Tool definition with a description that guides the call',
          code: `{
  "name": "billing_search_invoices",
  "description": "Search invoices of ONE customer. Use it for questions about amounts, due dates or payment status. Do not use it for quotes or contracts. Needs the customer ID; if you have only a name, call crm_find_customer first. Returns at most 20 invoices, newest first, without line items.",
  "strict": true,
  "input_schema": {
    "type": "object",
    "properties": {
      "customer_id": {
        "type": "string",
        "description": "Customer ID, for example C-118. Not the company name."
      },
      "status": {
        "type": "string",
        "enum": ["open", "paid", "overdue", "any"]
      }
    },
    "required": ["customer_id", "status"],
    "additionalProperties": false
  }
}`,
        },
      ],
      antiPatterns: [
        'A description such as "Gets data"',
        'One tool for each endpoint of a REST API',
        'Returning the raw API response with 60 fields',
        'Two tools with nearly the same description',
        'Fixing wrong arguments with a rule in the system prompt instead of in the tool',
      ],
      docs: [
        { title: 'Define tools', url: `${API}/agents-and-tools/tool-use/define-tools` },
        { title: 'How tool use works', url: `${API}/agents-and-tools/tool-use/how-tool-use-works` },
        { title: 'Handle tool calls', url: `${API}/agents-and-tools/tool-use/handle-tool-calls` },
        { title: 'Manage tool context', url: `${API}/agents-and-tools/tool-use/manage-tool-context` },
        { title: 'Tool search', url: `${API}/agents-and-tools/tool-use/tool-search-tool` },
        { title: 'Writing tools for agents', url: 'https://www.anthropic.com/engineering/writing-tools-for-agents' },
      ],
      myProjectRefs: [
        'AEM MCP: 51 tools across 10 categories with tool annotations (group, readOnly, complexity) for intelligent agent selection',
        'AEM MCP: 17 typed error codes with suggestion + alternatives fields for self-healing agent workflows',
      ],
    },
    {
      id: '8.2',
      title: 'MCP Server Development and Integration',
      summary: 'Build an MCP server with the right parts, choose stdio or HTTP, protect it, and connect it to Claude Code, the Agent SDK or the Messages API.',
      examNotes: [examNotes.mcpTransport],
      knowledge: [
        'Three parts, by who controls them: tools (the model decides), resources (the application decides), prompts (the user picks them)',
        'stdio: the client starts the server as a local process. Messages go through stdin and stdout. Credentials come from the environment',
        'Streamable HTTP: the server runs alone, has one URL and serves many clients. Users log in with OAuth or a token',
        'On stdio, stdout is only for MCP messages. One print() for debugging can break the connection. Log to stderr',
        'Since the spec of 2026-07-28, MCP has no sessions and no start handshake. State between calls needs an ID that the server returns and the client sends again',
        'An HTTP server must check the Origin header. A local one should listen only on 127.0.0.1',
        'OAuth: the MCP server is a resource server. It must check that the token was made for it, and must not pass the client token on to another API',
        'Claude Code scopes: local (default, only you, this project), project (.mcp.json, for the team), user (only you, all projects)',
        'Tool names in Claude Code and the SDK: mcp__<server>__<tool>',
        'MCP connector in the Messages API (beta): Anthropic calls the server. It works only with public HTTPS servers and only with tools',
        'In-process SDK server (create_sdk_mcp_server): tools run inside your Agent SDK app, without another process',
        'Tool annotations such as read-only are hints from the server. Do not trust them from an unknown server',
      ],
      skills: [
        'Put secrets in .mcp.json only as ${VAR}. Each person sets the value on their machine',
        'Return expected problems as a tool error (isError) that Claude can read. Keep protocol errors for broken requests',
        'Allow only the needed tools of a server. With the connector: default_config enabled: false, then switch on single tools',
        'Return tools in a fixed order, so that clients and the prompt cache can reuse the list',
        'Keep results small: Claude Code saves MCP output over 25,000 tokens to a file',
        'Test with the MCP Inspector first, then with claude mcp list and /mcp',
        'Ask for small OAuth scopes, and more only when an action needs them',
      ],
      tables: [
        {
          title: 'stdio or HTTP?',
          columns: ['Question', 'stdio', 'Streamable HTTP'],
          rows: [
            ['Where does it run?', 'On the machine of the user', 'On a server or in the cloud'],
            ['Who uses it?', 'One user, one client', 'Many users and clients'],
            ['Good for', 'Local files, local tools, development', 'Shared company systems, SaaS'],
            ['Login', 'Environment variables', 'OAuth or bearer token'],
            ['Updates', 'Each user updates', 'You deploy once'],
            ['Works with the MCP connector', 'No', 'Yes, if it is public'],
          ],
        },
        {
          title: 'Tool, resource or prompt?',
          columns: ['Part', 'Who starts it', 'Example', 'In Claude Code'],
          rows: [
            ['Tool', 'Claude', 'create_ticket', 'mcp__tickets__create_ticket'],
            ['Resource', 'Application or user', 'Database schema, style guide', '@tickets:docs://workflow'],
            ['Prompt', 'User', 'Template for a weekly report', '/mcp__tickets__weekly_report'],
          ],
        },
        {
          title: 'Which way to connect?',
          columns: ['You have', 'Use'],
          rows: [
            ['Claude Code in a team repository', '.mcp.json in the repo'],
            ['Agent SDK app, tools in the same program', 'In-process SDK server'],
            ['Agent SDK app, server exists', 'mcpServers option'],
            ['Only the Messages API, public server', 'MCP connector'],
            ['Only the Messages API, private or stdio server', 'Your own MCP client that passes the tools on'],
          ],
        },
      ],
      examples: [
        {
          label: 'Python (MCP SDK 2): tool, resource and prompt in one server',
          code: `from mcp.server import MCPServer
from mcp.server.mcpserver.exceptions import ToolError

mcp = MCPServer("tickets", instructions="Search and create support tickets.")

@mcp.tool()
def get_ticket(ticket_id: str) -> dict:
    """Read one ticket. ticket_id looks like T-1042, it is not the title."""
    ticket = db.find(ticket_id)
    if ticket is None:
        raise ToolError(f"No ticket {ticket_id}. Use search_tickets to find the ID.")
    return {"id": ticket.id, "title": ticket.title, "status": ticket.status}

@mcp.resource("docs://workflow")
def workflow() -> str:
    """Rules for ticket states."""
    return WORKFLOW_TEXT

@mcp.prompt()
def weekly_report(team: str) -> str:
    """Report of the week for one team."""
    return f"Write a short report about the tickets of team {team} this week."

if __name__ == "__main__":
    mcp.run(transport="stdio")   # or "streamable-http"`,
        },
        {
          label: '.mcp.json in the repository, without secrets',
          code: `{
  "mcpServers": {
    "tickets": {
      "type": "http",
      "url": "\${TICKETS_URL:-https://tickets.example.com}/mcp",
      "headers": { "Authorization": "Bearer \${TICKETS_TOKEN}" }
    }
  }
}`,
        },
      ],
      antiPatterns: [
        'print("debug") in a stdio server',
        'A new server with the old HTTP+SSE transport',
        'Passing the token of the user through to another API',
        'A remote server without login, "because nobody knows the URL"',
        'Installing an unknown MCP server with your full user rights',
      ],
      docs: [
        { title: 'Build an MCP server', url: `${MCP}/docs/develop/build-server` },
        { title: 'MCP transports', url: `${MCP}/specification/latest/basic/transports` },
        { title: 'MCP authorization', url: `${MCP}/specification/latest/basic/authorization` },
        { title: 'MCP in Claude Code', url: `${CODE}/mcp` },
        { title: 'MCP in the Agent SDK', url: `${CODE}/agent-sdk/mcp` },
        { title: 'MCP connector', url: `${API}/agents-and-tools/mcp-connector` },
      ],
      myProjectRefs: [
        'AEM MCP: 4 MCP resources for upfront catalog discovery (components, sites, templates, workflow models) — resources vs tools distinction',
        'DX Plugins: multi-level MCP scoping (project .mcp.json + plugin .mcp.json)',
      ],
    },
    {
      id: '8.3',
      title: 'Capability Mechanism Selection',
      summary: 'Choose between built-in tools, custom tools, Skills and MCP servers, and give the reason: where it lives, who maintains it, how Claude finds and starts it.',
      knowledge: [
        'Tools and MCP servers let Claude do something. A Skill tells Claude how to do it',
        'Built-in tools: nothing to build or maintain. Check them first',
        'Custom tool: lives in your application, your team maintains it, and Claude finds it in the tools list of each request',
        'MCP server: a separate program with a standard interface. One team maintains it, many clients use it',
        'Skill: a folder with SKILL.md. Claude sees name and description all the time (about 100 tokens), and reads the rest when the task fits',
        'Scripts in a Skill run without entering the context. Only their output does',
        'Skills in the Messages API need the code execution tool, because they run in its container',
        'They work together: the MCP server gives access to the ticket system, the Skill explains the triage process of your team',
        'A plugin is packaging, not a new ability. It ships Skills, hooks, agents and MCP servers together',
      ],
      skills: [
        'Ask in this order: Is there a built-in tool? Is it knowledge or an action? Does more than one app need it? Who changes it?',
        'Start with a custom tool, and move it to an MCP server when a second client needs it',
        'Do not build an MCP server for a text file with rules. That is a Skill or CLAUDE.md',
        'Explain why the other options lose, not only why yours works',
        'Think about the context price: many tool definitions cost tokens on each request, a Skill nearly nothing until it is used',
      ],
      tables: [
        {
          title: 'Compare the four mechanisms',
          columns: ['', 'Built-in tool', 'Custom tool', 'Skill', 'MCP server'],
          rows: [
            ['Lives in', 'Claude Code, SDK or the API', 'Your app code', 'Folder in a repo, plugin or upload', 'Own process or remote service'],
            ['Maintained by', 'Anthropic', 'Your app team', 'The people who know the process', 'Owner of the system'],
            ['Claude finds it by', 'Always there or switched on', 'Tool definition in the request', 'Name and description', 'Tool list of the server'],
            ['Started by', 'Tool call', 'Tool call, your code runs it', 'Claude or the user (/name)', 'Tool call through the client'],
            ['Best for', 'Files, shell, web', 'Logic of one app', 'Procedures and knowledge', 'One system for many apps'],
          ],
        },
        {
          title: 'Typical cases',
          columns: ['Need', 'Choice', 'Why not the others'],
          rows: [
            ['Current news in a chat app', 'web_search (built-in)', 'An own crawler is work without a benefit'],
            ['Price rule inside one checkout service', 'Custom tool', 'No other client needs it, a server only adds a network step'],
            ['How our team writes incident reports', 'Skill', 'It is knowledge, no system to call'],
            ['Customer database for Claude Code, a chatbot and a desktop app', 'MCP server', 'As custom tool you would build and update it three times'],
            ['Fill a PDF form in the same way each time', 'Skill with a script', 'Script gives the same result, code does not fill the context'],
            ['Run tests before each commit', 'Hook', 'It must always happen, so Claude should not decide it'],
          ],
        },
      ],
      antiPatterns: [
        'An MCP server for a function that only one app uses',
        'A 20-page process in the description of a tool',
        'A Skill that says "call the API with curl" and contains the key',
        'Building your own file or shell tool when the built-in one is enough',
      ],
      docs: [
        { title: 'Tool use overview', url: `${API}/agents-and-tools/tool-use/overview` },
        { title: 'Agent Skills', url: `${API}/agents-and-tools/agent-skills/overview` },
        { title: 'Server tools', url: `${API}/agents-and-tools/tool-use/server-tools` },
        { title: 'Extension overview in Claude Code', url: `${CODE}/features-overview` },
        { title: 'Custom tools in the SDK', url: `${CODE}/agent-sdk/custom-tools` },
      ],
      myProjectRefs: [
        'DX Plugins: 76 skills with YAML frontmatter (context: fork, allowed-tools, argument-hint) running across 10 AI platforms',
      ],
    },
  ],
};
