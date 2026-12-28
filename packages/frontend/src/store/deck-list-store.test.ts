import { beforeEach, describe, expect, it, vi } from "vitest";
import { type RouterOutput } from "api";

type MyInfoResponse = RouterOutput["me"]["info"];
import { appLoaderStore } from "./app-loader-store.ts";
import { deckDetailsStore } from "./deck-details-store.ts";
import { deckListStore } from "./deck-list-store.ts";
import { screenStore } from "./screen-store.ts";

const mocks = vi.hoisted(() => ({
  getByShareIdQuery: vi.fn(),
  notFoundError: {},
  reportHandledError: vi.fn(),
}));

vi.mock("../api/trpc-api.ts", () => ({
  api: {
    deck: { addToMine: { mutate: vi.fn() } },
    folder: { addToMine: { mutate: vi.fn() } },
    getByShareId: { query: mocks.getByShareIdQuery },
    me: { info: { query: vi.fn() } },
  },
}));

vi.mock("../api/is-trpc-not-found-error.ts", () => ({
  isTrpcNotFoundError: (error: unknown) => error === mocks.notFoundError,
}));

vi.mock("../lib/rollbar/rollbar.tsx", () => ({
  reportHandledError: mocks.reportHandledError,
}));

vi.mock("./user-store.ts", () => ({
  userStore: {
    myId: 1,
    setUser: vi.fn(),
  },
}));

vi.mock("../lib/platform/platform.ts", () => ({
  platform: { haptic: vi.fn() },
}));

vi.mock("../lib/platform/show-confirm.ts", () => ({
  showConfirm: vi.fn(),
}));

describe("DeckListStore", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    deckListStore.isStartParamHandled = false;
    screenStore.replace({ type: "main" });
    deckListStore.myInfoQuery.setData({
      user: {} as MyInfoResponse["user"],
      plan: null,
      myDecks: [],
      folders: [],
      cardsToReview: [],
      dailyCardsLeft: null,
      publicDecks: [
        {
          id: "travel",
          name: "Travel English",
          authorId: 2,
          description: "Airport and hotel phrases",
          isPublic: true,
          speakLocale: null,
          speakField: null,
          speakFrontAfterAnswer: false,
          deckCards: [],
          deckCategory: { name: "Travel", logo: "🇬🇧" },
        },
      ],
    });
  });

  it("preserves list-only category data when replacing public deck cards", () => {
    deckListStore.applyLibraryPatch({
      decks: [
        {
          id: "travel",
          createdAt: "2026-01-01T00:00:00.000Z",
          name: "Travel English",
          authorId: 1,
          description: "Updated description",
          isPublic: true,
          speakLocale: null,
          speakField: null,
          speakFrontAfterAnswer: false,
          availableIn: "en",
          categoryId: null,
          deckCards: [],
        },
      ],
      folders: [],
      cardsToReview: [],
      dailyCardsLeft: null,
    });

    expect(deckListStore.myInfo?.publicDecks[0]).toMatchObject({
      description: "Updated description",
      deckCategory: { name: "Travel", logo: "🇬🇧" },
    });
    expect(deckDetailsStore.getQuery("travel").data?.description).toBe(
      "Updated description",
    );
  });

  it("does not allow removing a public deck that has not been added", () => {
    expect(deckListStore.canRemoveDeck({ id: "travel" })).toBe(false);
  });

  it("allows removing a non-owned deck after it has been added", () => {
    const publicDeck = deckListStore.myInfo?.publicDecks[0];
    expect(publicDeck).toBeDefined();
    deckListStore.myInfo?.myDecks.push(
      publicDeck as MyInfoResponse["myDecks"][number],
    );

    expect(deckListStore.canRemoveDeck({ id: "travel" })).toBe(true);
  });

  it("allows folder removal only after it has been added", () => {
    expect(deckListStore.canRemoveFolder({ id: "travel-folder" })).toBe(false);

    deckListStore.myInfo?.folders.push({
      folder_id: "travel-folder",
      folder_title: "Travel",
      folder_description: null,
      folder_author_id: 2,
      folder_is_public: false,
      deck_id: null,
    });

    expect(deckListStore.canRemoveFolder({ id: "travel-folder" })).toBe(true);
  });

  it("stays on the home screen when a reminder is opened with nothing to repeat", async () => {
    await deckListStore.handleStartParam("repeat_all");
    await vi.waitFor(() => expect(appLoaderStore.isAppLoading).toBe(false));
    expect(screenStore.screen).toEqual({ type: "main" });
  });

  it("shows the deleted deck screen for a missing share link", async () => {
    mocks.getByShareIdQuery.mockRejectedValueOnce(mocks.notFoundError);

    await deckListStore.handleStartParam("deleted");

    await vi.waitFor(() => {
      expect(screenStore.screen).toEqual({ type: "sharedDeckNotFound" });
    });
    expect(mocks.reportHandledError).not.toHaveBeenCalled();
  });
});
