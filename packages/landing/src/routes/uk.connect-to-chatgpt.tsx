import { createFileRoute } from "@tanstack/react-router";
import { LandingLanguage } from "api";
import {
  ConnectAssistantPage,
  getConnectAssistantHead,
} from "@/components/landing-page/connectAssistantPage";

export const Route = createFileRoute("/uk/connect-to-chatgpt")({
  staticData: { language: LandingLanguage.uk },
  head: () => getConnectAssistantHead(LandingLanguage.uk, "connectToChatGpt"),
  component: () => (
    <ConnectAssistantPage
      language={LandingLanguage.uk}
      page="connectToChatGpt"
    />
  ),
});
