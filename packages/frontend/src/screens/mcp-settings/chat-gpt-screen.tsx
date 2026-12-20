import { BotIcon, CheckIcon } from "lucide-react";
import { useEffect } from "preact/compat";
import { useBackButton } from "../../lib/platform/use-back-button.ts";
import { useMainButton } from "../../lib/platform/use-main-button.ts";
import { screenStore } from "../../store/screen-store.ts";
import { t } from "../../translations/t.ts";
import { FeatureHeader } from "../../ui/feature-header.tsx";
import { FullScreenLoader } from "../../ui/full-screen-loader.tsx";
import { ErrorScreen } from "../error-screen/error-screen.tsx";
import { Screen } from "../shared/screen.tsx";
import { ChatGptSubscription } from "./components/chat-gpt-subscription.tsx";
import { CopyableValue } from "./components/copyable-value.tsx";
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

  return (
    <Screen>
      <div className="flex min-h-[calc(var(--app-viewport-height)_-_7.5rem)] flex-col justify-center">
        {store.isConnected ? (
          <>
            <FeatureHeader
              icon={
                <CheckIcon className="size-14 text-success" strokeWidth={1.6} />
              }
              title={t("configuredTitle")}
              description={t("tryAgentTitle")}
            />
            <div className="flex flex-col gap-2">
              <CopyableValue value={t("decksCountPrompt")} />
              <CopyableValue value={t("createCardsPrompt")} />
            </div>
            {store.isSubscriptionVisible && (
              <div className="mt-4">
                <ChatGptSubscription store={store} />
              </div>
            )}
          </>
        ) : (
          <FeatureHeader
            icon={
              <BotIcon className="size-14 text-tile-violet" strokeWidth={1.6} />
            }
            title={t("introTitle")}
            description={t("introDescription")}
          />
        )}
      </div>
    </Screen>
  );
}
