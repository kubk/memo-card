import { type RouterOutput } from "api";
import { describe, expect, it } from "vitest";
import { deckListStore } from "../../store/deck-list-store.ts";
import { globalSearchStore } from "./global-search-store.ts";

type MyInfo = RouterOutput["me"]["info"];

const createDeck = (id: string, name: string, cardFront: string) =>
  ({
    id,
    name,
    description: null,
    deckCards: [{ id: 1, deckId: id, front: cardFront, back: "", example: "" }],
  }) as unknown as MyInfo["myDecks"][number];

describe("GlobalSearchStore", () => {
  it("shows the results of a query typed before the data has loaded", () => {
    globalSearchStore.searchQuery.onChange("paris");
    expect(globalSearchStore.activeTab).toBeNull();

    deckListStore.myInfoQuery.setData({
      user: {} as MyInfo["user"],
      plan: null,
      myDecks: [
        createDeck("cities", "Paris", "Louvre"),
        createDeck("capitals", "Capitals", "Paris"),
      ],
      folders: [],
      cardsToReview: [],
      dailyCardsLeft: null,
      publicDecks: [],
    });
    expect(globalSearchStore.activeTab).toBe("card");

    globalSearchStore.setActiveTab("folder");
    expect(globalSearchStore.activeTab).toBe("card");

    globalSearchStore.setActiveTab("deck");
    expect(globalSearchStore.activeTab).toBe("deck");

    globalSearchStore.searchQuery.onChange("pari");
    expect(globalSearchStore.activeTab).toBe("card");
  });
});
