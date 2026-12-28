import { afterEach, describe, expect, it, vi } from "vitest";
import { DeckFormStore } from "./deck-form-store.ts";
import { DeckCardDbType } from "api";
import { type DeckWithCardsWithReviewType } from "../../../../store/deck-list-store.ts";
import { assert } from "api";
import type { api } from "../../../../api/trpc-api.ts";

const mocks = vi.hoisted(() => {
  const createMockDeckResponse = () => ({
    deckId: "1",
    library: {
      decks: [
        {
          id: "1",
          availableIn: null,
          description: null,
          createdAt: new Date().toISOString(),
          name: "Test",
          authorId: 9999,
          isPublic: false,
          speakLocale: null,
          speakField: null,
          deckCategory: null,
          categoryId: null,
          deckCards: [],
        },
      ],
      cardsToReview: [],
      folders: [],
    },
  });

  return {
    showConfirm: vi.fn(async () => false),
    deckCreate: vi.fn((_input: Parameters<typeof api.deck.create.mutate>[0]) =>
      Promise.resolve(createMockDeckResponse()),
    ),
    deckUpdate: vi.fn((_input: Parameters<typeof api.deck.update.mutate>[0]) =>
      Promise.resolve(createMockDeckResponse()),
    ),
  };
});

import { mockScreenStore } from "../../../../store/screen-store.mock.ts";

vi.mock("../../../../store/screen-store.ts", async () => {
  const mock = await import("../../../../store/screen-store.mock.ts");
  return { screenStore: mock.mockScreenStore };
});

vi.mock("../../../../store/deck-list-store.ts", () => {
  const deckCardsMock: DeckCardDbType[] = [
    {
      id: 3,
      deckId: "1",
      createdAt: "2023-10-06T02:13:20.985Z",
      example: null,
      front: "time",
      back: "Время",
      answerType: "remember",
      answers: null,
      options: null,
    },
    {
      id: 4,
      deckId: "1",
      createdAt: "2023-10-06T02:14:20.985Z",
      example: null,
      front: "year",
      back: "Год",
      answerType: "remember",
      answers: null,
      options: null,
    },
    {
      id: 5,
      deckId: "1",
      createdAt: "2023-10-06T02:15:20.985Z",
      example: null,
      front: "way",
      back: "Дорога",
      answerType: "remember",
      answers: null,
      options: null,
    },
  ];

  const cardsToReview = deckCardsMock.slice(0, 2).map((card) => ({
    ...card,
    type: "new" as const,
    due: new Date().toISOString(),
    stability: 0,
    difficulty: 0,
    elapsedDays: 0,
    scheduledDays: 0,
    learningSteps: 0,
    reps: 0,
    lapses: 0,
    fsrsState: 0,
    lastReviewDate: null,
  }));

  const myDecks = [
    {
      id: "1",
      cardsToReview: cardsToReview,
      deckCards: deckCardsMock,
      name: "Test",
    },
  ] as DeckWithCardsWithReviewType[];

  return {
    deckListStore: {
      applyLibraryPatch: () => {},
      searchDeckWithCardsById: (id: string) => {
        return myDecks.find((deck) => deck.id === id);
      },
      myDecks: myDecks,
    },
  };
});

vi.mock(import("../../../../lib/voice-playback/speak.ts"), () =>
  import("../../../../lib/voice-playback/speak.mock.ts").then((m) => m.mock()),
);

vi.mock("../../../../lib/platform/show-confirm.ts", () => ({
  showConfirm: mocks.showConfirm,
}));

vi.mock(import("../../../../lib/platform/show-alert.ts"), () =>
  import("../../../../lib/platform/show-alert.mock.ts").then((m) => m.mock()),
);

vi.mock(import("../../../shared/snackbar/snackbar.tsx"), () =>
  import("../../../shared/snackbar/snackbar.mock.tsx").then((m) => m.mock()),
);

vi.mock(import("../../../../translations/t.ts"), () =>
  import("../../../../translations/t.mock.ts").then((m) => m.mock()),
);

vi.mock("../../../../api/trpc-api.ts", () => {
  const activePlanQuery = vi.fn();

  return {
    api: {
      card: {
        add: { mutate: vi.fn() },
        update: { mutate: vi.fn() },
        delete: { mutate: vi.fn() },
      },
      deck: {
        create: { mutate: mocks.deckCreate },
        update: { mutate: mocks.deckUpdate },
      },
      activePlan: {
        query: activePlanQuery,
      },
    },
    apiProxy: {
      activePlan: {
        query: () => ({ key: "activePlan", query: activePlanQuery }),
      },
    },
  };
});

describe("deck form store", () => {
  afterEach(() => {
    vi.clearAllMocks();
    mockScreenStore.reset({
      type: "deckForm",
      deckId: "1",
      sortBy: "createdAt",
      sortDirection: "desc",
    });
  });

  it("deck save only saves metadata", async () => {
    const store = new DeckFormStore();
    store.loadForm();
    assert(store.deckForm);
    expect(store.deckForm.cards).toHaveLength(3);

    store.deckForm.title.onChange("Updated Title");
    store.deckForm.description.onChange("Updated description");

    await store.onDeckSave();

    expect(mocks.deckUpdate).toHaveBeenCalledTimes(1);
    expect(mocks.deckUpdate.mock.lastCall?.[0]).toMatchInlineSnapshot(`
      {
        "description": "Updated description",
        "folderId": undefined,
        "id": "1",
        "speakField": undefined,
        "speakFrontAfterAnswer": undefined,
        "speakLocale": undefined,
        "title": "Updated Title",
      }
    `);
  });

  it("handles save visibility for existing and new decks", async () => {
    const existingDeckStore = new DeckFormStore();
    existingDeckStore.loadForm();

    expect(existingDeckStore.isSaveVisible).toBe(false);

    mockScreenStore.reset({ type: "deckForm" });
    const newDeckStore = new DeckFormStore();
    newDeckStore.loadForm();
    assert(newDeckStore.deckForm);

    expect(newDeckStore.isSaveVisible).toBe(true);
    expect(newDeckStore.deckForm.title.isTouched).toBe(false);

    await newDeckStore.onDeckSave();

    expect(newDeckStore.deckForm.title.isTouched).toBe(true);
    expect(newDeckStore.deckForm.description.isTouched).toBe(true);
  });

  it("creates a deck together with its voice", async () => {
    mockScreenStore.reset({ type: "deckForm" });
    const store = new DeckFormStore();
    store.loadForm();
    assert(store.deckForm);
    store.deckForm.title.onChange("English");
    store.setVoiceLanguage("en-US");

    const onSuccess = vi.fn();
    await store.onDeckSave(onSuccess);

    expect(mocks.deckCreate).toHaveBeenCalledWith(
      expect.objectContaining({
        title: "English",
        speakLocale: "en-US",
        speakField: "front",
        speakFrontAfterAnswer: false,
      }),
    );
    expect(onSuccess).toHaveBeenCalledOnce();
  });

  it("forgets discarded changes", async () => {
    const store = new DeckFormStore();
    store.loadForm();
    assert(store.deckForm);
    store.deckForm.title.onChange("Discarded");

    mocks.showConfirm.mockResolvedValueOnce(true);
    const redirect = vi.fn();
    await store.executeViaConfirm(redirect);

    expect(redirect).toHaveBeenCalledOnce();
    expect(store.deckForm.title.value).toBe("Test");
  });
});
