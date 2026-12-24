import { LandingLanguage, landingLanguages } from "api";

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

export function getMarkdownPath(language: LandingLanguage, page: LandingPage) {
  const path = getLandingPath(language, page);
  return path === "/" ? "/index.md" : `${path}.md`;
}

const landingPages = Object.keys(pagePaths) as LandingPage[];

export const translatedPages = landingLanguages.flatMap((language) =>
  landingPages.map((page) => ({
    language,
    page,
    path: getLandingPath(language, page),
    markdownPath: getMarkdownPath(language, page),
  })),
);
