export type Locale = "zh-CN" | "en";

export const repositoryUrl = "https://github.com/agentcapsule/agent-capsule";
export const developerDocs = repositoryUrl + "/blob/main/docs/README.md";
export const protocolDocs = repositoryUrl + "/blob/main/docs/CAPSULE-IMAGE-V1.md";
export const sampleFile = "systems-paper-reviewer.capsule";
export const sampleUrl = `https://raw.githubusercontent.com/agentcapsule/agent-capsule/refs/heads/main/docs/samples/${sampleFile}`;
export const homePath = (locale: Locale) => locale === "en" ? "/en/" : "/";
export const docsPath = (locale: Locale) => homePath(locale) + "docs/";

export const installCommands = {
  terminal: "npm install -g agent-capsule@latest && cap setup && cap doctor",
  windows: "npm.cmd install -g agent-capsule@latest\ncap.cmd setup --skills",
};
