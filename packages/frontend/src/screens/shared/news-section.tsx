import { useState } from "preact/compat";
import { BooleanToggle } from "mobx-form-lite";
import { VideoIcon } from "lucide-react";
import { platform } from "../../lib/platform/platform.ts";
import { userStore } from "../../store/user-store.ts";
import { t } from "../../translations/t.ts";
import { ChevronIcon } from "../../ui/chevron-icon.tsx";
import { TransparentIcon } from "../../ui/filled-icon.tsx";
import { LabelGroup } from "../../ui/label-group.tsx";
import { List } from "../../ui/list.tsx";
import { RuEduVideoChoice } from "../deck-list/ru-edu-video-choice.tsx";
import { getTelegramChannelLink } from "./get-telegram-channel-link.ts";
import { getYouTubeChannelLink } from "./get-youtube-channel-link.ts";
import { TelegramIcon } from "./telegram/telegram-icon.tsx";
import { YouTubeIcon } from "./youtube/youtube.tsx";

export function NewsSection() {
  const [ruEduVideoToggle] = useState(() => new BooleanToggle(false));
  const isRussian = userStore.language === "ru";
  const chevron = <ChevronIcon direction="right" className="text-hint" />;

  return (
    <>
      <RuEduVideoChoice toggle={ruEduVideoToggle} />
      <LabelGroup title={t("news_and_updates")}>
        <List
          items={[
            {
              icon: (
                <TransparentIcon
                  icon={
                    <TelegramIcon className="size-6 rounded-full bg-[#26a5e4] text-white" />
                  }
                />
              ),
              text: t("telegram_channel"),
              right: chevron,
              onClick: () => {
                platform.openInternalLink(getTelegramChannelLink());
              },
            },
            {
              icon: (
                <TransparentIcon
                  icon={
                    isRussian ? (
                      <VideoIcon className="size-6 text-link" />
                    ) : (
                      <YouTubeIcon className="text-link" />
                    )
                  }
                />
              ),
              text: isRussian ? "Обучающие видео" : t("youtube_channel"),
              right: chevron,
              onClick: () => {
                if (isRussian) {
                  ruEduVideoToggle.setTrue();
                } else {
                  platform.openExternalLink(getYouTubeChannelLink());
                }
              },
            },
          ]}
        />
      </LabelGroup>
    </>
  );
}
