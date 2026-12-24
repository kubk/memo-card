import { createFileRoute } from "@tanstack/react-router";
import { LandingLanguage } from "api";
import {
  ConnectAssistantPage,
  getConnectAssistantHead,
} from "@/components/landing-page/connectAssistantPage";

export const Route = createFileRoute("/connect-to-claude")({
  staticData: { language: LandingLanguage.en },
  head: () => getConnectAssistantHead(LandingLanguage.en, "connectToClaude"),
  component: () => (
    <ConnectAssistantPage
      language={LandingLanguage.en}
      page="connectToClaude"
    />
  ),
});
