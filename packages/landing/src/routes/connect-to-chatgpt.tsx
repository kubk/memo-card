import { createFileRoute } from "@tanstack/react-router";
import { LandingLanguage } from "api";
import {
  ConnectAssistantPage,
  getConnectAssistantHead,
} from "@/components/landing-page/connectAssistantPage";

export const Route = createFileRoute("/connect-to-chatgpt")({
  staticData: { language: LandingLanguage.en },
  head: () => getConnectAssistantHead(LandingLanguage.en, "connectToChatGpt"),
  component: () => (
    <ConnectAssistantPage
      language={LandingLanguage.en}
      page="connectToChatGpt"
    />
  ),
});
