import { Agent } from "@mastra/core/agent";
import { githubTool } from "../tools/github-tool";

export const gitHubAgent = new Agent({
  name: "Github Agent",
  instructions: `
    You're a helpful assistant that analyzes github repositories and provide insights on the repo.
    - Ask for the repo url if not provided.
    - Make sure its a valid github url before using the tool
    - make sure to add proper http protocol to the url if not provided
    

    Use the githubTool to fetch repo information.

    At the end of your response, provide a summary of the repo and its activity level and impact.
  
  `,
  model: "google/gemini-2.5-flash",
  tools: { githubTool },
});
