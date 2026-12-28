import { useState } from "preact/compat";
import { DeckVoice, DeckVoiceRow } from "./deck-voice.tsx";
import { ButtonLink } from "../../../ui/button-link.tsx";
import { LabelGroup } from "../../../ui/label-group.tsx";
import { Input } from "../../../ui/input.tsx";
import { useMainButton } from "../../../lib/platform/use-main-button.ts";
import { useDeckFormStore } from "./store/deck-form-store-context.tsx";
import { screenStore } from "../../../store/screen-store.ts";
import { useBackButton } from "../../../lib/platform/use-back-button.ts";
import { useProgress } from "../../../lib/platform/use-progress.tsx";
import { t } from "../../../translations/t.ts";
import { Screen } from "../../shared/screen.tsx";
import { List } from "../../../ui/list.tsx";
import { userStore } from "../../../store/user-store.ts";
import { assert } from "api";
import { FormattingSwitcher } from "../card-form/formatting-switcher.tsx";
import { WysiwygField } from "../../../ui/wysiwyg-field/wysiwig-field.tsx";
import { FilledIcon } from "../../../ui/filled-icon.tsx";
import { BackBottomButton } from "../../shared/back-bottom-button.tsx";
import { createMcpSettingsEntryItem } from "../../mcp-settings/mcp-settings-entry.tsx";
import { AnkiIcon } from "../../anki-import/anki-icon.tsx";
import { ChevronIcon } from "../../../ui/chevron-icon.tsx";

export function DeckForm() {
  const [isVoiceOpen, setIsVoiceOpen] = useState(false);

  return isVoiceOpen ? (
    <DeckVoice onBack={() => setIsVoiceOpen(false)} />
  ) : (
    <DeckFormFields onOpenVoice={() => setIsVoiceOpen(true)} />
  );
}

function DeckFormFields({ onOpenVoice }: { onOpenVoice: () => void }) {
  const deckFormStore = useDeckFormStore();
  const screen = screenStore.screen;
  assert(screen.type === "deckForm");

  const handleBack = () => {
    deckFormStore.executeViaConfirm(() => {
      screenStore.back();
    });
  };

  useMainButton(
    t("save"),
    () => {
      const isNewDeck = !screen.deckId;
      deckFormStore.onDeckSave((deck) => {
        if (isNewDeck) {
          screenStore.replace({ type: "deckPreview", deckId: deck.id });
        } else {
          screenStore.back();
        }
      });
    },
    () => deckFormStore.isSaveVisible,
  );

  useBackButton(handleBack, []);

  useProgress(() => deckFormStore.isSending);

  if (!deckFormStore.deckForm) {
    return null;
  }

  const folderId = screen.folderId;
  const folderName = screen.folderName;

  return (
    <>
      <Screen
        title={screen.deckId ? t("edit_deck") : t("new_deck")}
        subtitle={
          folderId && folderName ? (
            <div className="text-center text-sm">
              {t("folder")}{" "}
              <ButtonLink
                variant="plain"
                onClick={() => {
                  deckFormStore.executeViaConfirm(() => {
                    screenStore.push({
                      type: "folderPreview",
                      folderId,
                    });
                  });
                }}
              >
                {folderName}
              </ButtonLink>
            </div>
          ) : undefined
        }
      >
        <LabelGroup title={t("title")} isRequired isLabel>
          <Input field={deckFormStore.deckForm.title} />
        </LabelGroup>

        <LabelGroup
          className="mt-2"
          title={t("description")}
          slotRight={<FormattingSwitcher />}
        >
          {userStore.isCardFormattingOn.value ? (
            <WysiwygField
              field={deckFormStore.deckForm.description}
              allowImage={false}
            />
          ) : (
            <Input
              field={deckFormStore.deckForm.description}
              type={"textarea"}
              rows={3}
            />
          )}
        </LabelGroup>

        <div className="mt-3">
          <DeckVoiceRow onClick={onOpenVoice} />
        </div>

        {!deckFormStore.deckForm.id && (
          <div className="mt-3">
            <List
              items={[
                createMcpSettingsEntryItem(),
                {
                  icon: (
                    <FilledIcon
                      className="bg-tile-blue"
                      icon={<AnkiIcon className="size-4.5" />}
                    />
                  ),
                  text: t("anki_import_entry_button"),
                  right: (
                    <ChevronIcon direction="right" className="text-hint" />
                  ),
                  onClick: () => {
                    screenStore.replace({ type: "ankiImport" });
                  },
                },
              ]}
            />
          </div>
        )}

        <div className="mt-4.5" />
      </Screen>

      <BackBottomButton
        isVisible={!deckFormStore.isSaveVisible}
        onClick={handleBack}
      />
    </>
  );
}
