import { Agent } from "@mastra/core";
import { Memory } from "@mastra/memory";

export const firstBasicAgent = new Agent({
  id: "first-basic-agent",
  name: "First Basic Agent",
  instructions: "you are a helpful agent",
  model: "openai/gpt-4o",
  tools: {},
  scorers: {},
  memory: new Memory(),
});