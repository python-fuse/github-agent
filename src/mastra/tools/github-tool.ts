import { createTool } from "@mastra/core";
import { z } from "zod";
import { Repo } from "../utils/definitions";

export const githubTool = createTool({
  id: "get-github",
  description: "Gets a github repository's data",
  inputSchema: z.object({
    url: z.url().describe("The url of the repo to be analyzed."),
  }),
  outputSchema: z.object({
    name: z.string(),
    issues: z.number(),
    stars: z.number(),
    owner: z.string(),
    language: z.string(),
    description: z.string(),
  }),

  execute: async ({ context }) => {
    const BASE_GITHUB_API_URL = "https://api.github.com";
    // https://github.com/python-fuse/featured
    const userName = context.url.split("/")[3];
    const repo = context.url.split("/")[context.url.split("/").length - 1];

    const repoApiFetchUrl = `${BASE_GITHUB_API_URL}/repos/${userName}/${repo}`;

    try {
      const repsonse = await fetch(repoApiFetchUrl);
      const data: Repo = await repsonse.json();

      return {
        name: data.name,
        description: data.description || "",
        issues: data.open_issues,
        language: data.language,
        owner: data.owner.login,
        stars: data.stargazers_count,
      };
    } catch (e: any) {
      throw new Error("Unable to fetch repo data");
    }
  },
});
