import { createFileRoute } from "@tanstack/react-router";
import { LandingLanguage } from "api";
import {
  ConnectAssistantPage,
  getConnectAssistantHead,
} from "@/components/landing-page/connectAssistantPage";

export const Route = createFileRoute("/pt-br/connect-to-chatgpt")({
  staticData: { language: LandingLanguage.ptBr },
  head: () => getConnectAssistantHead(LandingLanguage.ptBr, "connectToChatGpt"),
  component: () => (
    <ConnectAssistantPage
      language={LandingLanguage.ptBr}
      page="connectToChatGpt"
    />
  ),
});
