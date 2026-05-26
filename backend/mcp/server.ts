import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { tools } from "./toolRegistry";
import { graphManager } from "../graph/instance";

/**
 * MCP Server for Canva Design Intelligence.
 * 
 * WHY MCP?
 * MCP (Model Context Protocol) is the industry-standard way to connect AI agents 
 * to real-world data and tools. By using MCP, we allow the AI to "see" and 
 * "understand" a Canva design without dumping raw JSON into the prompt.
 * 
 * ARCHITECTURE:
 * LLM <-> MCP Server <-> GraphManager <-> Graph Store
 */
class CanvaMcpServer {
  private server: Server;

  constructor() {
    this.server = new Server(
      {
        name: "canva-design-intelligence",
        version: "1.0.0",
      },
      {
        capabilities: {
          tools: {},
        },
      }
    );

    this.setupHandlers();
    
    this.server.onerror = (error) => console.error("[MCP Error]", error);
  }

  private setupHandlers() {
    /**
     * Handler for listing available tools.
     */
    this.server.setRequestHandler(ListToolsRequestSchema, async () => ({
      tools: tools.map(t => ({
        name: t.name,
        description: t.description,
        inputSchema: t.inputSchema,
      })),
    }));

    /**
     * Handler for tool execution.
     */
    this.server.setRequestHandler(CallToolRequestSchema, async (request) => {
      const tool = tools.find((t) => t.name === request.params.name);
      
      if (!tool) {
        throw new Error(`Unknown tool: ${request.params.name}`);
      }

      try {
        // Explicitly load the latest graph state from disk before running the tool
        graphManager.load();
        
        const result = await tool.handler(request.params.arguments as any);
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      } catch (error) {
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify({ 
                success: false, 
                error: error instanceof Error ? error.message : String(error) 
              }),
            },
          ],
          isError: true,
        };
      }
    });
  }

  /**
   * Starts the server using Stdio transport.
   */
  async run() {
    const transport = new StdioServerTransport();
    await this.server.connect(transport);
    console.error("Canva MCP Server running on stdio");
  }
}

const server = new CanvaMcpServer();
server.run().catch(console.error);
