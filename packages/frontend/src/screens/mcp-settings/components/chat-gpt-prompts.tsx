import { CheckIcon } from "lucide-react";
import { useEffect, useState } from "preact/compat";
import { copyToClipboard } from "../../../lib/copy-to-clipboard/copy-to-clipboard.ts";
import { platform } from "../../../lib/platform/platform.ts";
import { t } from "../../../translations/t.ts";
import { ChevronIcon } from "../../../ui/chevron-icon.tsx";
import { cn } from "../../../ui/cn.ts";
import { List } from "../../../ui/list.tsx";
import { notifySuccess } from "../../shared/snackbar/snackbar.tsx";
import type { ChatGptStore } from "../store/chat-gpt-store.ts";

export function ChatGptPrompts({ store }: { store: ChatGptStore }) {
  const [copied, setCopied] = useState<{ prompt: string } | null>(null);

  useEffect(() => {
    if (!copied) {
      return;
    }

    const timeoutId = window.setTimeout(() => setCopied(null), 1200);
    return () => window.clearTimeout(timeoutId);
  }, [copied]);

  const copy = async (prompt: string) => {
    await copyToClipboard(prompt);
    platform.haptic("success");
    notifySuccess(t("copied"));
    setCopied({ prompt });
  };

  return (
    <List
      items={[t("decksCountPrompt"), t("createCardsPrompt")].map((prompt) => ({
        text: prompt,
        onClick: () =>
          store.canAskChatGpt ? store.askChatGpt(prompt) : copy(prompt),
        right: store.canAskChatGpt ? (
          <ChevronIcon direction="right" className="text-hint" />
        ) : (
          <CheckIcon
            className={cn(
              "size-5 text-link transition-opacity duration-200",
              copied?.prompt !== prompt && "opacity-0",
            )}
            strokeWidth={2.5}
          />
        ),
      }))}
    />
  );
}
