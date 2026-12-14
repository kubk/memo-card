import { useEffect, useRef, useState } from "preact/compat";
import { Screen } from "../shared/screen.tsx";
import { useBackButton } from "../../lib/platform/use-back-button.ts";
import { useMainButton } from "../../lib/platform/use-main-button.ts";
import { useProgress } from "../../lib/platform/use-progress.tsx";
import { screenStore } from "../../store/screen-store.ts";
import { platform } from "../../lib/platform/platform.ts";
import { t } from "../../translations/t.ts";
import { List } from "../../ui/list.tsx";
import { LabelGroup } from "../../ui/label-group.tsx";
import { RadioBoxEmpty } from "../../ui/radio-list/radio-box-empty.tsx";
import { RadioBoxFilled } from "../../ui/radio-list/radio-box-filled.tsx";
import { cn } from "../../ui/cn.ts";
import {
  type DailyCardLimitChoice,
  dailyCardLimitPresets,
  DailyCardLimitStore,
} from "./store/daily-card-limit-store.ts";

const choices: DailyCardLimitChoice[] = [
  "off",
  ...dailyCardLimitPresets,
  "custom",
];

const getChoiceLabel = (choice: DailyCardLimitChoice) => {
  if (choice === "off") {
    return t("daily_limit_none");
  }
  if (choice === "custom") {
    return t("daily_limit_custom");
  }
  return t("daily_limit_cards", { count: choice });
};

export function DailyCardLimitScreen() {
  const [store] = useState(() => new DailyCardLimitStore());
  const customInputRef = useRef<HTMLInputElement>(null);
  const shouldFocusCustom = useRef(false);

  useEffect(() => {
    store.load();
  }, [store]);

  useBackButton(() => {
    screenStore.back();
  });
  useMainButton(
    t("save"),
    () => store.submit(),
    () => store.isDirty,
  );
  useProgress(() => store.dailyCardLimitMutation.isPending);

  const form = store.form;
  const choice = form?.choice.value;

  useEffect(() => {
    if (choice === "custom" && shouldFocusCustom.current) {
      shouldFocusCustom.current = false;
      customInputRef.current?.focus();
    }
  }, [choice]);

  if (!form) {
    return null;
  }

  const description = store.customError ? (
    <span className="text-danger">{store.customError}</span>
  ) : choice === "off" ? undefined : (
    t("daily_limit_hint")
  );

  return (
    <Screen title={t("daily_limit_title")}>
      <LabelGroup
        title={t("daily_limit_cards_per_day")}
        description={description}
      >
        <List
          items={choices.map((item) => {
            const isSelected = choice === item;
            return {
              icon: (
                <span className="flex">
                  {isSelected ? <RadioBoxFilled /> : <RadioBoxEmpty />}
                </span>
              ),
              text: getChoiceLabel(item),
              onClick: () => {
                platform.haptic("selection");
                shouldFocusCustom.current = item === "custom";
                store.setChoice(item);
              },
              right:
                item === "custom" && isSelected ? (
                  <input
                    ref={customInputRef}
                    className={cn(
                      "w-20 rounded-lg border-2 bg-secondary-bg px-2 py-1 text-end text-base text-text outline-hidden transition-colors",
                      store.customError
                        ? "border-danger"
                        : "border-transparent focus:border-button",
                    )}
                    inputMode="numeric"
                    placeholder="30"
                    value={form.custom.value}
                    onInput={(event) => {
                      store.setCustom(event.currentTarget.value);
                      event.currentTarget.value = form.custom.value;
                    }}
                  />
                ) : undefined,
            };
          })}
        />
      </LabelGroup>
    </Screen>
  );
}
