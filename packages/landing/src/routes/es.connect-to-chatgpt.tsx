import { createFileRoute } from "@tanstack/react-router";
import { LandingLanguage } from "api";
import {
  ConnectAssistantPage,
  getConnectAssistantHead,
} from "@/components/landing-page/connectAssistantPage";

export const Route = createFileRoute("/es/connect-to-chatgpt")({
  staticData: { language: LandingLanguage.es },
  head: () => getConnectAssistantHead(LandingLanguage.es, "connectToChatGpt"),
  component: () => (
    <ConnectAssistantPage
      language={LandingLanguage.es}
      page="connectToChatGpt"
    />
  ),
});
