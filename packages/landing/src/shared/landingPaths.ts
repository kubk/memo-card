import { LandingLanguage } from "api";

export type AssistantPage = "connectToChatGpt" | "connectToClaude";
export type LandingPage = "home" | AssistantPage;

const pagePaths: Record<LandingPage, string> = {
  home: "",
  connectToChatGpt: "/connect-to-chatgpt",
  connectToClaude: "/connect-to-claude",
};

export function getLandingPath(language: LandingLanguage, page: LandingPage) {
  const prefix = language === LandingLanguage.en ? "" : `/${language}`;
  return prefix + pagePaths[page] || "/";
}
