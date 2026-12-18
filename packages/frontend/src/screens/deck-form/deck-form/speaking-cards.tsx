import { Screen } from "../../shared/screen.tsx";
import { t } from "../../../translations/t.ts";
import { List } from "../../../ui/list.tsx";
import { LabelGroup } from "../../../ui/label-group.tsx";
import { ListRightText } from "../../../ui/list-right-text.tsx";
import { RadioSwitcher } from "../../../ui/radio-switcher.tsx";
import { CircleCheckbox } from "../../../ui/circle-checkbox.tsx";
import { enumEntries } from "../../../lib/typescript/enum-values.ts";
import { languageKeyToHuman } from "../../../lib/voice-playback/speak.ts";
import { type DeckCardDbType, SpeakLanguage } from "api";
import { useBackButton } from "../../../lib/platform/use-back-button.ts";
import { useMainButton } from "../../../lib/platform/use-main-button.ts";
import { useDeckFormStore } from "./store/deck-form-store-context.tsx";
import { useProgress } from "../../../lib/platform/use-progress.tsx";
import { DeckFormStore } from "./store/deck-form-store.ts";
import { CardPreviewStore } from "../../deck-review/store/card-preview-store.ts";
import { CardFieldView } from "../../shared/card/card-field-view.tsx";
import { CardSpeaker } from "../../shared/card/card-speaker.tsx";
import { TextField } from "mobx-form-lite";
import { reaction } from "mobx";
import { useEffect, useState } from "preact/compat";
import { RotateCcwIcon } from "lucide-react";
import { cn } from "../../../ui/cn.ts";

const languageOptions = enumEntries(SpeakLanguage).map(([name, value]) => ({
  value,
  label: languageKeyToHuman(name),
}));

export function SpeakingCards() {
  const deckFormStore = useDeckFormStore();

  useBackButton(() => {
    deckFormStore.quitSpeakingCardsScreen();
  });

  useMainButton(t("save"), () => {
    deckFormStore.saveSpeakingCards();
  });

  useProgress(() => deckFormStore.isSending);

  const deckForm = deckFormStore.deckForm;
  if (!deckForm) {
    return null;
  }

  const {
    speakingCardsLocale,
    speakingCardsField,
    speakingCardsFrontAfterAnswer,
  } = deckForm;
  const isSpeakingCardsEnabled = deckFormStore.isSpeakingCardsEnabled;
  const isFrontSide = speakingCardsField.value === "front";

  return (
    <Screen title={t("speaking_cards")}>
      <List
        items={[
          {
            text: t("voice_language"),
            right: (
              <LanguageSelect
                value={
                  isSpeakingCardsEnabled ? speakingCardsLocale.value : null
                }
                onChange={deckFormStore.setVoiceLanguage}
              />
            ),
          },
        ]}
      />

      {isSpeakingCardsEnabled && (
        <div className="mt-3">
          <LabelGroup title={t("card_speak_side")}>
            <List
              items={[
                {
                  text: t("front"),
                  onClick: () => {
                    speakingCardsField.onChange("front");
                  },
                  right: (
                    <CircleCheckbox
                      checked={isFrontSide}
                      checkedClassName={"bg-button"}
                      onChange={() => {}}
                    />
                  ),
                },
                {
                  text: t("back"),
                  onClick: () => {
                    speakingCardsField.onChange("back");
                  },
                  right: (
                    <CircleCheckbox
                      checked={!isFrontSide}
                      checkedClassName={"bg-button"}
                      onChange={() => {}}
                    />
                  ),
                },
              ]}
            />
          </LabelGroup>
        </div>
      )}

      {deckForm.cards.length > 0 && (
        <SpeakingCardsPreview deckFormStore={deckFormStore} />
      )}

      {/* Below the preview, so it comes and goes with Front without moving the card */}
      {isSpeakingCardsEnabled && isFrontSide && (
        <div className="mt-3">
          <List
            items={[
              {
                text: t("speak_front_after_answer"),
                onClick: speakingCardsFrontAfterAnswer.toggle,
                right: (
                  <div className="flex h-6 items-center">
                    <RadioSwitcher
                      isOn={speakingCardsFrontAfterAnswer.value}
                      onToggle={speakingCardsFrontAfterAnswer.toggle}
                    />
                  </div>
                ),
              },
            ]}
          />
        </div>
      )}
    </Screen>
  );
}

// The deck's first card voiced with the settings on screen, so its own voice settings are left out
function createPreviewCard({ deckForm }: DeckFormStore) {
  const card = deckForm?.cards[0];
  if (!deckForm || !card) {
    return null;
  }

  return new CardPreviewStore({
    cardForm: {
      ...card,
      options: new TextField<DeckCardDbType["options"]>(null),
    },
    speakingCardsLocale: deckForm.speakingCardsLocale.value,
    speakingCardsField: deckForm.speakingCardsField.value,
    speakingCardsFrontAfterAnswer: deckForm.speakingCardsFrontAfterAnswer.value,
  });
}

// Every settings change shows the card again and plays what a review would play when it appears
function SpeakingCardsPreview({
  deckFormStore,
}: {
  deckFormStore: DeckFormStore;
}) {
  const [card, setCard] = useState(() => createPreviewCard(deckFormStore));

  useEffect(
    () =>
      reaction(
        () => {
          const deckForm = deckFormStore.deckForm;
          return [
            deckForm?.speakingCardsLocale.value,
            deckForm?.speakingCardsField.value,
            deckForm?.speakingCardsFrontAfterAnswer.value,
          ].join();
        },
        () => {
          const nextCard = createPreviewCard(deckFormStore);
          setCard(nextCard);
          nextCard?.speakOnShow();
        },
      ),
    [deckFormStore],
  );

  if (!card || !deckFormStore.isSpeakingCardsEnabled) {
    return null;
  }

  // Both halves keep their place, so showing the answer only fills the lower one
  return (
    <div
      onClick={card.isOpened ? undefined : card.open}
      className={cn(
        "relative mt-3 box-border grid min-h-46 grid-rows-[1fr_auto_1fr] rounded-xl bg-bg px-11 text-center text-lg font-semibold text-text",
        !card.isOpened && "cursor-pointer",
      )}
    >
      {card.isOpened && (
        <button
          type="button"
          className="absolute top-1.5 end-1.5 flex size-10 cursor-pointer items-center justify-center text-hint"
          onClick={() => {
            card.revert();
            card.speakOnShow();
          }}
        >
          <RotateCcwIcon className="size-5" />
        </button>
      )}
      <div className="flex items-end justify-center pb-3.5">
        <div className="card-field-with-speaker break-words">
          <CardFieldView text={card.front} />
          <CardSpeaker
            card={card}
            type="front"
            reserveSpace={card.deckSpeakField === "front"}
          />
        </div>
      </div>
      <div
        className={cn("-mx-7 h-px bg-divider", !card.isOpened && "invisible")}
      />
      <div className="flex items-start justify-center pt-3.5">
        {card.isOpened ? (
          <div className="card-field-with-speaker break-words">
            <CardFieldView text={card.back} />
            <CardSpeaker card={card} type="back" />
          </div>
        ) : (
          <span className="font-normal text-link">
            {t("review_show_answer")}
          </span>
        )}
      </div>
    </div>
  );
}

function LanguageSelect({
  value,
  onChange,
}: {
  value: SpeakLanguage | null;
  onChange: (value: SpeakLanguage | null) => void;
}) {
  const label = value
    ? (languageOptions.find((option) => option.value === value)?.label ?? "")
    : t("off");

  return (
    <div className="flex items-center gap-1">
      <ListRightText text={label} chevron />
      <select
        className="absolute inset-0 cursor-pointer appearance-none border-none bg-transparent opacity-0 outline-none"
        value={value ?? ""}
        onChange={(event) => {
          const nextValue = event.currentTarget.value;
          onChange(nextValue ? (nextValue as SpeakLanguage) : null);
        }}
      >
        <option value="">{t("off")}</option>
        {languageOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
