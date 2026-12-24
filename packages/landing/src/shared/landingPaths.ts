// vite.config.ts loads this file too, and it can't import the whole "api" package
import {
  LandingLanguage,
  landingLanguages,
} from "../../../api/src/shared/language/landing-language";
import { links } from "../../../api/src/shared/links/links";

const pagePaths = {
  home: "",
  connectToChatGpt: "/connect-to-chatgpt",
  connectToClaude: "/connect-to-claude",
};

export type LandingPage = keyof typeof pagePaths;
export type AssistantPage = Exclude<LandingPage, "home">;

const landingPages = Object.keys(pagePaths) as LandingPage[];

export function getLandingPath(language: LandingLanguage, page: LandingPage) {
  const prefix = language === LandingLanguage.en ? "" : `/${language}`;
  return prefix + pagePaths[page] || "/";
}

export function getMarkdownPath(language: LandingLanguage, page: LandingPage) {
  const path = getLandingPath(language, page);
  return path === "/" ? "/index.md" : `${path}.md`;
}

export const translatedPages = landingLanguages.flatMap((language) =>
  landingPages.map((page) => ({
    language,
    page,
    path: getLandingPath(language, page),
    markdownPath: getMarkdownPath(language, page),
  })),
);

export function getLandingUrl(language: LandingLanguage, page: LandingPage) {
  return links.landing + getLandingPath(language, page);
}

// Google requires every translation to list all of its alternates, itself included
export function getAlternates(page: LandingPage) {
  return [
    ...landingLanguages.map((language) => ({
      hreflang: language as string,
      href: getLandingUrl(language, page),
    })),
    { hreflang: "x-default", href: getLandingUrl(LandingLanguage.en, page) },
  ];
}
