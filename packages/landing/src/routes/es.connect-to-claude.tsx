import { createFileRoute } from "@tanstack/react-router";
import { LandingLanguage } from "api";
import {
  ConnectAssistantPage,
  getConnectAssistantHead,
} from "@/components/landing-page/connectAssistantPage";

export const Route = createFileRoute("/es/connect-to-claude")({
  staticData: { language: LandingLanguage.es },
  head: () => getConnectAssistantHead(LandingLanguage.es, "connectToClaude"),
  component: () => (
    <ConnectAssistantPage
      language={LandingLanguage.es}
      page="connectToClaude"
    />
  ),
});
