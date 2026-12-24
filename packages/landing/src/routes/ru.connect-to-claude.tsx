import { createFileRoute } from "@tanstack/react-router";
import { LandingLanguage } from "api";
import {
  ConnectAssistantPage,
  getConnectAssistantHead,
} from "@/components/landing-page/connectAssistantPage";

export const Route = createFileRoute("/ru/connect-to-claude")({
  staticData: { language: LandingLanguage.ru },
  head: () => getConnectAssistantHead(LandingLanguage.ru, "connectToClaude"),
  component: () => (
    <ConnectAssistantPage
      language={LandingLanguage.ru}
      page="connectToClaude"
    />
  ),
});
