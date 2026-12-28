import { useRef, useState } from "preact/compat";
import { addDays } from "date-fns";
import { FeatureScreen } from "../shared/feature-screen.tsx";
import { useBackButton } from "../../lib/platform/use-back-button.ts";
import { screenStore } from "../../store/screen-store.ts";
import { useMainButton } from "../../lib/platform/use-main-button.ts";
import { useProgress } from "../../lib/platform/use-progress.tsx";
import { platform } from "../../lib/platform/platform.ts";
import { t } from "../../translations/t.ts";
import { List } from "../../ui/list.tsx";
import { LabelGroup } from "../../ui/label-group.tsx";
import { RadioBoxEmpty } from "../../ui/radio-list/radio-box-empty.tsx";
import { RadioBoxFilled } from "../../ui/radio-list/radio-box-filled.tsx";
import { FeatureHeader } from "../../ui/feature-header.tsx";
import { SnowflakeIcon } from "lucide-react";
import {
  type ComeBackChoice,
  comeBackPresets,
  formatComeBackDate,
  FreezeCardsStore,
} from "./store/freeze-cards-store.ts";

const choices: ComeBackChoice[] = [...comeBackPresets, "date"];

const getChoiceLabel = (choice: ComeBackChoice) => {
  if (choice === "date") {
    return t("freeze_pick_date");
  }
  if (choice === 1) {
    return t("freeze_tomorrow");
  }
  if (choice === 7) {
    return t("freeze_in_a_week");
  }
  return t("freeze_in_days", { days: choice });
};

export function FreezeCardsScreen() {
  const [store] = useState(() => new FreezeCardsStore());
  const dateInputRef = useRef<HTMLInputElement>(null);

  useBackButton(() => {
    screenStore.back();
  });

  useMainButton(t("freeze_title"), store.freeze, undefined, [], {
    isDisabled: () => !store.comeBackDate,
  });
  useProgress(() => store.cardsFreezeMutation.isPending);

  const openDatePicker = () => {
    try {
      dateInputRef.current?.showPicker();
    } catch {
      dateInputRef.current?.focus();
    }
  };

  return (
    <FeatureScreen
      header={
        <FeatureHeader
          icon={
            <SnowflakeIcon
              className="size-14 text-tile-turquoise"
              strokeWidth={1.6}
            />
          }
          title={t("freeze_title")}
          description={t("freeze_description")}
        />
      }
    >
      <LabelGroup title={t("freeze_come_back")}>
        <List
          items={choices.map((choice) => {
            const isSelected = store.choice === choice;
            const isDate = choice === "date";
            return {
              icon: (
                <span className="flex">
                  {isSelected ? <RadioBoxFilled /> : <RadioBoxEmpty />}
                </span>
              ),
              text: getChoiceLabel(choice),
              onClick: () => {
                platform.haptic("selection");
                store.setChoice(choice);
                if (isDate) {
                  openDatePicker();
                }
              },
              right: isDate ? (
                <span
                  className={
                    isSelected && store.comeBackDate
                      ? "relative text-link whitespace-nowrap"
                      : "absolute size-0 overflow-hidden"
                  }
                >
                  {isSelected &&
                    store.comeBackDate &&
                    formatComeBackDate(store.comeBackDate, "short")}
                  <input
                    ref={dateInputRef}
                    type="date"
                    className="absolute inset-0 opacity-0"
                    min={store.minDate}
                    max={store.maxDate}
                    value={store.pickedDate}
                    onInput={(event) =>
                      store.setPickedDate(event.currentTarget.value)
                    }
                  />
                </span>
              ) : (
                <span className="text-hint whitespace-nowrap">
                  {formatComeBackDate(addDays(new Date(), choice), "weekday")}
                </span>
              ),
            };
          })}
        />
      </LabelGroup>
    </FeatureScreen>
  );
}
