import { useState } from "preact/compat";
import { BellIcon, ClockIcon, TrophyIcon } from "lucide-react";
import { Screen } from "../shared/screen.tsx";
import { useBackButton } from "../../lib/platform/use-back-button.ts";
import { useMainButton } from "../../lib/platform/use-main-button.ts";
import { useProgress } from "../../lib/platform/use-progress.tsx";
import { screenStore } from "../../store/screen-store.ts";
import { t } from "../../translations/t.ts";
import { List } from "../../ui/list.tsx";
import { LabelGroup } from "../../ui/label-group.tsx";
import { FilledIcon } from "../../ui/filled-icon.tsx";
import { RadioSwitcher } from "../../ui/radio-switcher.tsx";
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

export function NotificationsScreen() {
  const [store] = useState(() => new NotificationsStore());

  useBackButton(() => {
    screenStore.back();
  });
  useMainButton(t("save"), store.submit, () => store.isDirty);
  useProgress(() => store.userSettingsMutation.isPending);

  const { isEnabled, time, isLeaderboardEnabled } = store.form;

  return (
    <Screen title={t("settings_notifications")}>
      <LabelGroup description={t("settings_review_notifications_hint")}>
        <List
          items={[
            {
              icon: (
                <FilledIcon
                  className="bg-tile-sea"
                  icon={<BellIcon className="size-4.5" />}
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
                    <FilledIcon
                      className="bg-orange"
                      icon={<ClockIcon className="size-4.5" />}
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

      <div className="mt-3">
        <LabelGroup
          description={tNotifications("leaderboard_notifications_hint")}
        >
          <List
            items={[
              {
                icon: (
                  <FilledIcon
                    className="bg-tile-violet"
                    icon={<TrophyIcon className="size-4.5" />}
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
    </Screen>
  );
}
