import { useState } from "preact/compat";
import { BackBottomButton } from "../../shared/back-bottom-button.tsx";
import { Screen } from "../../shared/screen.tsx";
import { useBackButton } from "../../../lib/platform/use-back-button.ts";
import { TransparentIcon } from "../../../ui/filled-icon.tsx";
import { CardPreview } from "../card-form/card-preview.tsx";
import { t } from "../../../translations/t.ts";
import { List } from "../../../ui/list.tsx";
import { LabelGroup } from "../../../ui/label-group.tsx";
import { ListRightText } from "../../../ui/list-right-text.tsx";
import { RadioSwitcher } from "../../../ui/radio-switcher.tsx";
import { RadioBoxEmpty } from "../../../ui/radio-list/radio-box-empty.tsx";
import { RadioBoxFilled } from "../../../ui/radio-list/radio-box-filled.tsx";
import { enumEntries } from "../../../lib/typescript/enum-values.ts";
import { languageKeyToHuman } from "../../../lib/voice-playback/speak.ts";
import { type DeckCardDbType, SpeakLanguage } from "api";
import { useDeckFormStore } from "./store/deck-form-store-context.tsx";
import { DeckFormStore } from "./store/deck-form-store.ts";
import { TextField } from "mobx-form-lite";
import { EyeIcon, MicIcon } from "lucide-react";
import { ChevronIcon } from "../../../ui/chevron-icon.tsx";
import type { CardPreviewFormData } from "../card-form/store/card-preview-types.ts";

const languageOptions = enumEntries(SpeakLanguage).map(([name, value]) => ({
  value,
  label: languageKeyToHuman(name),
}));

const getLanguageLabel = (value: SpeakLanguage | null) =>
  languageOptions.find((option) => option.value === value)?.label ?? t("off");

export function DeckVoiceRow({ onClick }: { onClick: () => void }) {
  const { deckForm } = useDeckFormStore();
  if (!deckForm) {
    return null;
  }

  return (
    <List
      items={[
        {
          icon: (
            <TransparentIcon icon={<MicIcon className="size-6 text-link" />} />
          ),
          text: t("speaking_card"),
          right: (
            <ListRightText
              text={getLanguageLabel(deckForm.speakingCardsLocale.value)}
              chevron
            />
          ),
          onClick,
        },
      ]}
    />
  );
}

// Changes the form it was opened from, which saves the voice with the rest of the deck
export function DeckVoice({ onBack }: { onBack: () => void }) {
  const deckFormStore = useDeckFormStore();
  const [previewForm, setPreviewForm] = useState<CardPreviewFormData | null>(
    null,
  );

  if (previewForm) {
    return (
      <CardPreview
        form={previewForm}
        isSpokenOnShow
        onBack={() => setPreviewForm(null)}
      />
    );
  }

  return (
    <DeckVoiceSettings
      onBack={onBack}
      onShowExample={() => setPreviewForm(createPreviewForm(deckFormStore))}
    />
  );
}

function DeckVoiceSettings({
  onBack,
  onShowExample,
}: {
  onBack: () => void;
  onShowExample: () => void;
}) {
  const deckFormStore = useDeckFormStore();
  useBackButton(onBack);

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
    <Screen title={t("speaking_card")}>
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
              items={(["front", "back"] as const).map((side) => ({
                icon: (
                  <span className="flex">
                    {speakingCardsField.value === side ? (
                      <RadioBoxFilled />
                    ) : (
                      <RadioBoxEmpty />
                    )}
                  </span>
                ),
                text: t(side),
                onClick: () => speakingCardsField.onChange(side),
              }))}
            />
          </LabelGroup>
        </div>
      )}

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

      {isSpeakingCardsEnabled && deckForm.cards.length > 0 && (
        <div className="mt-3">
          <List
            items={[
              {
                icon: <EyeIcon className="size-6 text-button" />,
                text: t("show_example"),
                onClick: onShowExample,
                right: <ChevronIcon direction="right" className="text-hint" />,
              },
            ]}
          />
        </div>
      )}
      <BackBottomButton isVisible onClick={onBack} />
    </Screen>
  );
}

// The deck's first card with the settings on screen, saved or not. Its own voice settings would hide them
function createPreviewForm({
  deckForm,
}: DeckFormStore): CardPreviewFormData | null {
  const card = deckForm?.cards[0];
  if (!deckForm || !card) {
    return null;
  }

  return {
    cardForm: {
      ...card,
      options: new TextField<DeckCardDbType["options"]>(null),
    },
    speakingCardsLocale: deckForm.speakingCardsLocale.value,
    speakingCardsField: deckForm.speakingCardsField.value,
    speakingCardsFrontAfterAnswer: deckForm.speakingCardsFrontAfterAnswer.value,
  };
}

function LanguageSelect({
  value,
  onChange,
}: {
  value: SpeakLanguage | null;
  onChange: (value: SpeakLanguage | null) => void;
}) {
  return (
    <div className="flex items-center gap-1">
      <ListRightText text={getLanguageLabel(value)} chevron />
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
