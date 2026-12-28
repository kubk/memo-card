import { act } from "preact/test-utils";
import { createRoot } from "preact/compat/client";
import { BooleanField, TextField } from "mobx-form-lite";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import type { CardPreviewFormData } from "../card-form/store/card-preview-types.ts";
import { DeckForm } from "./deck-form.tsx";

const mocks = vi.hoisted(() => ({
  store: {} as Record<string, unknown>,
  previewForm: null as unknown,
}));

vi.mock("./store/deck-form-store-context.tsx", () => ({
  useDeckFormStore: () => mocks.store,
}));
vi.mock("../../../translations/t.ts", () => ({ t: (key: string) => key }));
vi.mock("../../../store/user-store.ts", () => ({
  userStore: { isCardFormattingOn: { value: false } },
}));
vi.mock("../../../store/screen-store.ts", () => ({
  screenStore: { screen: { type: "deckForm", deckId: "1" } },
}));
vi.mock("../card-form/formatting-switcher.tsx", () => ({
  FormattingSwitcher: () => null,
}));
vi.mock("../../../ui/wysiwyg-field/wysiwig-field.tsx", () => ({
  WysiwygField: () => null,
}));
vi.mock("../../mcp-settings/mcp-settings-entry.tsx", () => ({
  createMcpSettingsEntryItem: () => ({ text: "mcp" }),
}));
vi.mock("../../anki-import/anki-icon.tsx", () => ({ AnkiIcon: () => null }));
vi.mock("../../shared/back-bottom-button.tsx", () => ({
  BackBottomButton: () => null,
}));
vi.mock("../../../lib/platform/use-back-button.ts", () => ({
  useBackButton: () => undefined,
}));
vi.mock("../../../lib/platform/use-main-button.ts", () => ({
  useMainButton: () => undefined,
}));
vi.mock("../../../lib/platform/use-progress.tsx", () => ({
  useProgress: () => undefined,
}));
vi.mock("../../../lib/voice-playback/speak.ts", () => ({
  languageKeyToHuman: (key: string) => key,
}));
vi.mock("../../../ui/chevron-icon.tsx", () => ({ ChevronIcon: () => null }));
vi.mock("../../shared/screen.tsx", () => ({
  Screen: ({ children }: { children: preact.ComponentChildren }) => (
    <div>{children}</div>
  ),
}));
vi.mock("../card-form/card-preview.tsx", () => ({
  CardPreview: ({
    form,
    onBack,
  }: {
    form: CardPreviewFormData;
    onBack: () => void;
  }) => {
    mocks.previewForm = form;
    return <button onClick={onBack}>close preview</button>;
  },
}));

let container: HTMLDivElement;
let root: ReturnType<typeof createRoot>;

beforeEach(() => {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(async () => {
  await act(async () => root.unmount());
  container.remove();
});

const tap = async (text: string) => {
  const element = [...container.querySelectorAll("span, button")].find(
    (item) => item.textContent === text,
  );
  expect(element, text).toBeDefined();
  await act(async () => {
    element?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  });
};

it("shows the example with unsaved settings and keeps them after it", async () => {
  const speakingCardsField = new TextField<"front" | "back" | null>("front");
  mocks.store = {
    isSpeakingCardsEnabled: true,
    deckForm: {
      id: "1",
      title: new TextField("English"),
      description: new TextField(""),
      cards: [
        {
          front: new TextField("Fierce"),
          options: new TextField({ speakField: "front" }),
        },
      ],
      speakingCardsLocale: new TextField("en-US"),
      speakingCardsField,
      speakingCardsFrontAfterAnswer: new BooleanField(false),
    },
  };
  await act(async () => root.render(<DeckForm />));

  await tap("speaking_card");
  await tap("back");
  await tap("show_example");

  const form = mocks.previewForm as CardPreviewFormData;
  expect(form.speakingCardsField).toBe("back");
  expect(form.cardForm?.options.value).toBeNull();

  await tap("close preview");
  expect(container.textContent).toContain("show_example");
  expect(speakingCardsField.value).toBe("back");
});
