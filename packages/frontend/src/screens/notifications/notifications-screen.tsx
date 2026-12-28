import { useState } from "preact/compat";
import { BellIcon, ClockIcon, TrophyIcon } from "lucide-react";
import { Screen } from "../shared/screen.tsx";
import { useBackButton } from "../../lib/platform/use-back-button.ts";
import { useMainButton } from "../../lib/platform/use-main-button.ts";
import { platform } from "../../lib/platform/platform.ts";
import { useProgress } from "../../lib/platform/use-progress.tsx";
import { screenStore } from "../../store/screen-store.ts";
import { t } from "../../translations/t.ts";
import { List } from "../../ui/list.tsx";
import { LabelGroup } from "../../ui/label-group.tsx";
import { TransparentIcon } from "../../ui/filled-icon.tsx";
import { RadioSwitcher } from "../../ui/radio-switcher.tsx";
import { RadioBoxEmpty } from "../../ui/radio-list/radio-box-empty.tsx";
import { RadioBoxFilled } from "../../ui/radio-list/radio-box-filled.tsx";
import { Select } from "../../ui/select.tsx";
import { boolNarrow } from "../../lib/typescript/bool-narrow.ts";
import { formatTime } from "./remind-time.ts";
import { NotificationsStore } from "./store/notifications-store.ts";
import { tNotifications } from "./translations.ts";

const MINUTE_STEP = 30;

const timeOptions = Array.from({ length: (24 * 60) / MINUTE_STEP }, (_, i) => {
  const minutes = i * MINUTE_STEP;
  const time = formatTime(Math.floor(minutes / 60), minutes % 60);
  return { value: time, label: time };
});

const channelOptions = [
  { value: "mobile", getTitle: () => tNotifications("channel_mobile") },
  { value: "telegram", getTitle: () => "Telegram" },
] as const;

export function NotificationsScreen() {
  const [store] = useState(() => new NotificationsStore());

  useBackButton(() => {
    screenStore.back();
  });
  useMainButton(t("save"), store.submit, () => store.isDirty);
  useProgress(() => store.userSettingsMutation.isPending);

  const { isEnabled, time, isLeaderboardEnabled, channel } = store.form;

  return (
    <Screen title={t("settings_notifications")}>
      {store.canChooseChannel && (
        <LabelGroup
          className="mb-3"
          title={tNotifications("channel")}
          description={tNotifications(
            store.isSentToTelegram
              ? "channel_telegram_hint"
              : "channel_mobile_hint",
          )}
        >
          <List
            items={channelOptions.map(({ value, getTitle }) => ({
              icon: (
                <TransparentIcon
                  icon={
                    channel.value === value ? (
                      <RadioBoxFilled />
                    ) : (
                      <RadioBoxEmpty />
                    )
                  }
                />
              ),
              text: getTitle(),
              onClick: () => {
                platform.haptic("selection");
                channel.onChange(value);
              },
            }))}
          />
        </LabelGroup>
      )}

      <LabelGroup
        description={
          store.canChooseChannel || store.isSentToTelegram
            ? t("settings_review_notifications_hint")
            : tNotifications("channel_mobile_hint")
        }
      >
        <List
          items={[
            {
              icon: (
                <TransparentIcon
                  icon={<BellIcon className="size-6 text-link" />}
                />
              ),
              right: (
                <span className="relative top-0.75">
                  <RadioSwitcher
                    isOn={isEnabled.value}
                    onToggle={isEnabled.toggle}
                  />
                </span>
              ),
              text: tNotifications("review_notifications"),
            },
            isEnabled.value
              ? {
                  icon: (
                    <TransparentIcon
                      icon={<ClockIcon className="size-6 text-link" />}
                    />
                  ),
                  text: tNotifications("time"),
                  right: (
                    <Select
                      value={time.value}
                      onChange={time.onChange}
                      options={timeOptions}
                    />
                  ),
                }
              : null,
          ].filter(boolNarrow)}
        />
      </LabelGroup>

      {store.isSentToTelegram && (
        <div className="mt-3">
          <LabelGroup
            description={tNotifications("leaderboard_notifications_hint")}
          >
            <List
              items={[
                {
                  icon: (
                    <TransparentIcon
                      icon={<TrophyIcon className="size-6 text-link" />}
                    />
                  ),
                  right: (
                    <span className="relative top-0.75">
                      <RadioSwitcher
                        isOn={isLeaderboardEnabled.value}
                        onToggle={isLeaderboardEnabled.toggle}
                      />
                    </span>
                  ),
                  text: tNotifications("leaderboard_notifications"),
                },
              ]}
            />
          </LabelGroup>
        </div>
      )}
    </Screen>
  );
}
