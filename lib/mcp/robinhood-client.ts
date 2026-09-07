import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";

/**
 * Thin wrapper around Robinhood's agentic trading MCP server.
 * https://robinhood.com/us/en/agentic-trading/
 *
 * Tool names and input schemas are NOT hardcoded here — they're discovered at
 * runtime via `listTools()`. Robinhood's tool catalog is not something this
 * codebase can verify from a document fetch (network egress to robinhood.com
 * is blocked in some environments), so the caller is expected to inspect the
 * live tool list before invoking one. This also means the integration keeps
 * working if Robinhood renames or adds tools.
 */
const DEFAULT_MCP_URL = "https://agent.robinhood.com/mcp/trading";

function resolveMcpUrl(): URL {
  return new URL(process.env.ROBINHOOD_MCP_URL || DEFAULT_MCP_URL);
}

async function withRobinhoodClient<T>(
  accessToken: string,
  fn: (client: Client) => Promise<T>,
): Promise<T> {
  const transport = new StreamableHTTPClientTransport(resolveMcpUrl(), {
    requestInit: {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    },
  });

  const client = new Client({
    name: "right-hand-os",
    version: "0.1.0",
  });

  try {
    await client.connect(transport);
    return await fn(client);
  } finally {
    await client.close().catch(() => {});
  }
}

export type RobinhoodMcpTool = {
  name: string;
  description?: string;
  inputSchema: unknown;
};

export async function listRobinhoodTools(
  accessToken: string,
): Promise<RobinhoodMcpTool[]> {
  return withRobinhoodClient(accessToken, async (client) => {
    const { tools } = await client.listTools();
    return tools.map((tool) => ({
      name: tool.name,
      description: tool.description,
      inputSchema: tool.inputSchema,
    }));
  });
}

export type RobinhoodToolCallResult = {
  isError: boolean;
  content: unknown;
};

export async function callRobinhoodTool(
  accessToken: string,
  toolName: string,
  toolArguments: Record<string, unknown>,
): Promise<RobinhoodToolCallResult> {
  return withRobinhoodClient(accessToken, async (client) => {
    const result = await client.callTool({
      name: toolName,
      arguments: toolArguments,
    });
    return {
      isError: Boolean(result.isError),
      content: result.content,
    };
  });
}
