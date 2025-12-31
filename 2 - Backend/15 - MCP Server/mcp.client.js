import { config } from "dotenv";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import { GoogleGenAI, Type } from "@google/genai";
import { required } from "zod/v4-mini";
config();
const tools = [];

const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_API_KEY || "",
});

// const weatherFunctionDeclaration = {
//   name: "get_current_temperature",
//   description: "Gets the current temperature for a given location.",
//   parameters: {
//     type: Type.OBJECT,
//     properties: {
//       location: {
//         type: Type.STRING,
//         description: "The city name, e.g. San Francisco",
//       },
//     },
//     required: ["location"],
//   },
// };

const transport = new StdioClientTransport({
  command: "node",
  args: ["./mcp.server.js"],
});

const client = new Client({
  name: "example-client",
  version: "1.0.0",
});

await client.connect(transport);

client.listTools().then(async (response) => {
  console.log(response);
  response.tools.forEach((tool) => {
    tools.push({
      name: tool.name,
      description: tool.description,
      parameters: {
        type: "OBJECT",
        properties: tool.inputSchema.properties,
        required: tool.inputSchema.required,
      },
    });
  });
  // console.log(weatherFunctionDeclaration);
  console.log(tools);
  const aiResponse = await ai.models.generateContent({
    model: "gemini-2.5-pro",
    contents: "Add 20 and 30",
    config: {
      tools: [
        {
          functionDeclarations: tools,
        },
      ],
    },
  });
  console.log(aiResponse.functionCalls);
  aiResponse.functionCalls.forEach(async (call) => {
    const toolResponse = await client.callTool({
      name: call.name,
      arguments: call.args,
    });
    console.log(toolResponse)
  });
});
