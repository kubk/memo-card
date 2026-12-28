import { CheckIcon } from "lucide-react";
import { useEffect } from "preact/compat";
import { useBackButton } from "../../lib/platform/use-back-button.ts";
import { useMainButton } from "../../lib/platform/use-main-button.ts";
import { screenStore } from "../../store/screen-store.ts";
import { t } from "../../translations/t.ts";
import { ChatGptIcon } from "../../ui/chat-gpt-icon.tsx";
import { FeatureHeader } from "../../ui/feature-header.tsx";
import { FullScreenLoader } from "../../ui/full-screen-loader.tsx";
import { LabelGroup } from "../../ui/label-group.tsx";
import { ErrorScreen } from "../error-screen/error-screen.tsx";
import { FeatureScreen } from "../shared/feature-screen.tsx";
import { Screen } from "../shared/screen.tsx";
import { ChatGptSubscription } from "./components/chat-gpt-subscription.tsx";
import { ChatGptPrompts } from "./components/chat-gpt-prompts.tsx";
import type { ChatGptStore } from "./store/chat-gpt-store.ts";

const CONNECTION_CHECK_INTERVAL_MS = 3000;

export function ChatGptScreen({ store }: { store: ChatGptStore }) {
  useBackButton(() => screenStore.back());
  useMainButton(
    t("openChatGpt"),
    store.openChatGpt,
    () => store.canOpenChatGpt,
  );

  // Telegram doesn't tell the app when someone closes the browser it opened, so it checks on a timer as well
  useEffect(() => {
    const intervalId = window.setInterval(
      store.checkConnection,
      CONNECTION_CHECK_INTERVAL_MS,
    );
    document.addEventListener("visibilitychange", store.checkConnection);
    return () => {
      window.clearInterval(intervalId);
      document.removeEventListener("visibilitychange", store.checkConnection);
    };
  }, [store]);

  if (store.connectionsQuery.isPending) {
    return <FullScreenLoader />;
  }

  if (store.connectionsQuery.error) {
    return <ErrorScreen />;
  }

  if (!store.isConnected) {
    return (
      <Screen centered>
        <FeatureHeader
          icon={<ChatGptIcon className="size-14 text-text" />}
          title={t("introTitle")}
          description={t("introDescription")}
        />
      </Screen>
    );
  }

  return (
    <FeatureScreen
      header={
        <FeatureHeader
          icon={
            <CheckIcon className="size-14 text-success" strokeWidth={1.6} />
          }
          title={t("configuredTitle")}
        />
      }
    >
      <LabelGroup title={t("tryAgentTitle")} fullWidth>
        <ChatGptPrompts store={store} />
      </LabelGroup>
      {store.isSubscriptionVisible && (
        <div className="mt-4">
          <ChatGptSubscription store={store} />
        </div>
      )}
    </FeatureScreen>
  );
}
