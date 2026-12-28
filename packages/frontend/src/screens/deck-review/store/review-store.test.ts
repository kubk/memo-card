import { afterEach, describe, expect, it, vi } from "vitest";
import { CardUnderReviewStore } from "./card-under-review-store.ts";
import { ReviewStore } from "./review-store.ts";
import {
  DeckCardDbTypeWithType,
  DeckWithCardsWithReviewType,
} from "../../../store/deck-list-store.ts";
import { autorun, when } from "mobx";
import { voicePlayerCallbackQueue } from "../voice-player/voice-player-callback-queue.ts";
import { createInitialFsrsReviewState, reviewCard } from "api";

vi.mock(import("../../../lib/array/shuffle-in-place.ts"), () =>
  import("../../../lib/array/shuffle-in-place.mock.ts").then((m) => m.mock()),
);

function createMockCardWithReview(
  id: number,
  front: string,
  back: string,
  type: "new" | "repeat",
): DeckCardDbTypeWithType {
  const reviewState =
    type === "new"
      ? createInitialFsrsReviewState(new Date("2026-01-01T00:00:00.000Z"))
      : reviewCard(new Date("2025-12-31T00:00:00.000Z"), undefined, "good");

  return {
    id,
    deckId: "1",
    createdAt: "2023-10-06T02:13:20.985Z",
    example: null,
    front,
    back,
    type,
    ...reviewState,
    answerType: "remember",
    answers: null,
    options: null,
  };
}

vi.mock("mobx-persist-store", () => {
  return {
    makePersistable: () => {},
  };
});

const showConfirmMock = vi.hoisted(() => vi.fn());
vi.mock("../../../lib/platform/show-confirm.ts", () => ({
  showConfirm: showConfirmMock,
}));
vi.mock(import("../../../translations/t.ts"), () =>
  import("../../../translations/t.mock.ts").then((m) => m.mock()),
);

const createDeckWithCards = (cards: DeckCardDbTypeWithType[]) => {
  const deckMock: DeckWithCardsWithReviewType = {
    id: "1",
    name: "English",
    description: "English words",
    deckCards: cards,
    cardsToReview: cards,
    speakField: null,
    speakFrontAfterAnswer: false,
    speakLocale: null,
    authorId: 1,
    isPublic: false,
  };
  return deckMock;
};

const repeatCardsMock: DeckCardDbTypeWithType[] = [
  createMockCardWithReview(3, "time", "Время", "repeat"),
  createMockCardWithReview(4, "year", "Год", "repeat"),
  createMockCardWithReview(5, "way", "Дорога", "repeat"),
  createMockCardWithReview(6, "card 4", "card 4", "repeat"),
];

const newCardsMock: DeckCardDbTypeWithType[] = [
  createMockCardWithReview(3, "time", "Время", "new"),
  createMockCardWithReview(4, "year", "Год", "new"),
  createMockCardWithReview(5, "way", "Дорога", "new"),
  createMockCardWithReview(6, "card 4", "card 4", "new"),
];

const reviewCardsReviewMock = vi.hoisted(() => vi.fn());
const leaderboardInvalidateMock = vi.hoisted(() => vi.fn());

vi.mock("../../../api/trpc-api.ts", () => {
  return {
    api: {
      reviewCardsRequest: reviewCardsReviewMock,
      cardsReview: {
        mutate: reviewCardsReviewMock,
      },
    },
  };
});

vi.mock("../../leaderboard/leaderboard-store.ts", () => ({
  leaderboardStore: {
    leaderboardQuery: {
      invalidate: leaderboardInvalidateMock,
    },
  },
}));

vi.mock("./../store/deck-list-store.ts", () => {
  return {
    deckListStore: {
      load: () => {},
    },
  };
});

vi.mock(import("../../../lib/voice-playback/speak.ts"), () =>
  import("../../../lib/voice-playback/speak.mock.ts").then((m) => m.mock()),
);

const userStoreMock = vi.hoisted(() => ({
  isSkipReview: { value: false },
  isSpeakingCardsEnabled: false,
}));
vi.mock("../../../store/user-store.ts", () => {
  return {
    userStore: userStoreMock,
  };
});

vi.mock(import("../../shared/snackbar/snackbar.tsx"), () => {
  return {
    notifyError: vi.fn(),
    notifySuccess: vi.fn(),
  };
});

const cardToSnapshot = (card: CardUnderReviewStore) => ({
  back: card.back,
  deckName: card.deckName,
  example: card.example,
  front: card.front,
  id: card.id,
  isOpened: card.isOpened,
  state: card.state,
});

describe("card form store", () => {
  afterEach(() => {
    vi.clearAllMocks();
    userStoreMock.isSpeakingCardsEnabled = false;
  });

  it("waits for in-flight silent progress before final submit", async () => {
    let resolveProgress: () => void = () => {};
    reviewCardsReviewMock
      .mockReturnValueOnce(
        new Promise<void>((resolve) => {
          resolveProgress = resolve;
        }),
      )
      .mockResolvedValueOnce(undefined);

    const reviewStore = new ReviewStore();
    reviewStore.startDeckReview(
      createDeckWithCards([
        createMockCardWithReview(1, "card1", "card1", "repeat"),
        createMockCardWithReview(2, "card2", "card2", "repeat"),
        createMockCardWithReview(3, "card3", "card3", "repeat"),
        createMockCardWithReview(4, "card4", "card4", "repeat"),
      ]),
    );

    reviewStore.open();
    reviewStore.changeState("hard");
    reviewStore.open();
    reviewStore.changeState("hard");
    reviewStore.open();
    reviewStore.changeState("hard");
    reviewStore.open();
    reviewStore.changeState("hard");

    const onReviewSuccess = vi.fn();
    const submitPromise = reviewStore.submitFinished(onReviewSuccess);

    expect(reviewCardsReviewMock).toHaveBeenCalledTimes(1);
    expect(reviewCardsReviewMock.mock.calls[0]?.[0].cards).toEqual([
      { id: 1, outcome: "hard" },
      { id: 2, outcome: "hard" },
    ]);

    resolveProgress();
    await submitPromise;

    expect(reviewCardsReviewMock).toHaveBeenCalledTimes(2);
    expect(reviewCardsReviewMock.mock.calls[1]?.[0].cards).toEqual([
      { id: 3, outcome: "hard" },
      { id: 4, outcome: "hard" },
    ]);
    expect(leaderboardInvalidateMock).toHaveBeenCalledTimes(2);
    expect(onReviewSuccess).toHaveBeenCalledTimes(1);
  });

  it("avoids consecutive reverse pairs in repeat cards", () => {
    const reviewStore = new ReviewStore();
    reviewStore.startDeckReview(
      createDeckWithCards([
        createMockCardWithReview(1, "cat", "кот", "repeat"),
        createMockCardWithReview(2, "кот", "cat", "repeat"),
        createMockCardWithReview(3, "dog", "собака", "repeat"),
      ]),
    );

    expect(reviewStore.cardsToReview.map((card) => card.id)).toEqual([1, 3, 2]);
  });

  it("avoids consecutive reverse pairs in new cards", () => {
    const reviewStore = new ReviewStore();
    reviewStore.startDeckReview(
      createDeckWithCards([
        createMockCardWithReview(1, "cat", "кот", "new"),
        createMockCardWithReview(2, "кот", "cat", "new"),
        createMockCardWithReview(3, "dog", "собака", "new"),
        createMockCardWithReview(4, "собака", "dog", "new"),
      ]),
    );

    expect(reviewStore.cardsToReview.map((card) => card.id)).toEqual([
      1, 3, 2, 4,
    ]);
  });

  it("reviews only new cards of all decks", () => {
    const reviewStore = new ReviewStore();
    reviewStore.startAllNewReview([
      createDeckWithCards([
        createMockCardWithReview(3, "merci", "thanks", "new"),
        createMockCardWithReview(4, "time", "Время", "repeat"),
        createMockCardWithReview(5, "oui", "yes", "new"),
      ]),
    ]);

    expect(reviewStore.cardsToReview.map((card) => card.id)).toEqual([3, 5]);
  });

  it("keeps new cards in folder deck order and card order", () => {
    const reviewStore = new ReviewStore();
    const firstLesson = {
      ...createDeckWithCards(
        [
          createMockCardWithReview(12, "bonsoir", "good evening", "new"),
          createMockCardWithReview(11, "bonjour", "hello", "new"),
        ].map((card) => ({ ...card, deckId: "2" })),
      ),
      id: "2",
    };
    const secondLesson = createDeckWithCards([
      createMockCardWithReview(3, "merci", "thanks", "new"),
      createMockCardWithReview(4, "time", "Время", "repeat"),
    ]);

    reviewStore.startFolderReview([firstLesson, secondLesson]);

    expect(reviewStore.cardsToReview.map((card) => card.id)).toEqual([
      4, 11, 12, 3,
    ]);
  });

  it("preloads recordings only for the next few cards", () => {
    const queue = vi
      .spyOn(voicePlayerCallbackQueue, "add")
      .mockImplementation(() => {});
    const reviewStore = new ReviewStore();
    reviewStore.startDeckReview(
      createDeckWithCards(
        Array.from({ length: 20 }, (_, index) => ({
          ...createMockCardWithReview(
            index + 1,
            `front ${index}`,
            "back",
            "new",
          ),
          options: {
            voice: `https://media.test/${index}.mp3`,
            speakField: "back",
          },
        })),
      ),
    );
    expect(queue).toHaveBeenCalledTimes(6);

    reviewStore.open();
    reviewStore.changeState("good");
    expect(queue).toHaveBeenCalledTimes(7);
  });

  it.each([
    { speakFrontAfterAnswer: false, playsOnShow: 1, playsOnOpen: 0 },
    { speakFrontAfterAnswer: true, playsOnShow: 0, playsOnOpen: 1 },
  ])(
    "plays front audio when the card appears unless the deck waits for Show answer ($speakFrontAfterAnswer)",
    ({ speakFrontAfterAnswer, playsOnShow, playsOnOpen }) => {
      userStoreMock.isSpeakingCardsEnabled = true;
      vi.spyOn(voicePlayerCallbackQueue, "add").mockImplementation(() => {});
      const play = vi
        .spyOn(HTMLMediaElement.prototype, "play")
        .mockResolvedValue(undefined);
      const reviewStore = new ReviewStore();
      reviewStore.startDeckReview({
        ...createDeckWithCards([
          {
            ...createMockCardWithReview(1, "merci", "thanks", "new"),
            options: {
              voice: "https://media.test/merci.mp3",
              speakField: "front",
            },
          },
        ]),
        speakFrontAfterAnswer,
      });
      expect(play).toHaveBeenCalledTimes(playsOnShow);

      reviewStore.open();
      expect(play).toHaveBeenCalledTimes(playsOnShow + playsOnOpen);
    },
  );

  it("test silent progress send", async () => {
    reviewCardsReviewMock.mockResolvedValueOnce(() => Promise.resolve());
    const reviewStore = new ReviewStore();
    reviewStore.startDeckReview(
      createDeckWithCards([
        createMockCardWithReview(3, "time", "Время", "repeat"),
        createMockCardWithReview(4, "year", "Год", "repeat"),
        createMockCardWithReview(5, "way", "Дорога", "repeat"),
        createMockCardWithReview(6, "card 4", "card 4", "repeat"),
        createMockCardWithReview(7, "card 7", "card 7", "repeat"),
        createMockCardWithReview(8, "card 8", "card 8", "repeat"),
        createMockCardWithReview(9, "card 9", "card 9", "repeat"),
      ]),
    );
    expect(reviewStore.isFinished).toBeFalsy();

    reviewStore.open();
    reviewStore.changeState("good");
    reviewStore.open();
    reviewStore.changeState("good");

    expect(reviewCardsReviewMock).not.toHaveBeenCalled();
    expect(reviewStore.cardsToSend).toEqual([
      { id: 3, outcome: "good" },
      { id: 4, outcome: "good" },
    ]);

    reviewStore.open();
    reviewStore.changeState("never");
    await when(() => !reviewStore.reviewCardsInProgressMutation.isPending);

    expect(reviewCardsReviewMock.mock.calls[0]?.[0].cards).toEqual([
      { id: 3, outcome: "good" },
      { id: 4, outcome: "good" },
    ]);
    expect(reviewStore.cardsToSend).toEqual([{ id: 5, outcome: "never" }]);

    reviewStore.open();
    reviewStore.changeState("good");

    expect(reviewStore.cardsToSend).toEqual([
      { id: 5, outcome: "never" },
      { id: 6, outcome: "good" },
    ]);
    expect(reviewCardsReviewMock).toHaveBeenCalledTimes(1);
    reviewCardsReviewMock.mockResolvedValueOnce(() => Promise.resolve());

    reviewStore.open();
    reviewStore.changeState("good");
    await when(() => !reviewStore.reviewCardsInProgressMutation.isPending);

    expect(reviewCardsReviewMock).toHaveBeenCalledTimes(2);
    expect(reviewCardsReviewMock.mock.calls[1]?.[0].cards).toEqual([
      { id: 5, outcome: "never" },
      { id: 6, outcome: "good" },
    ]);
    expect(reviewStore.cardsToSend).toEqual([{ id: 7, outcome: "good" }]);

    reviewStore.open();
    reviewStore.changeState("good");
    await when(() => !reviewStore.reviewCardsInProgressMutation.isPending);

    expect(reviewCardsReviewMock).toHaveBeenCalledTimes(2);
    expect(reviewStore.cardsToSend).toEqual([
      { id: 7, outcome: "good" },
      { id: 8, outcome: "good" },
    ]);
  });

  it("undoes only the last answer", () => {
    const reviewStore = new ReviewStore();
    reviewStore.startDeckReview(createDeckWithCards(repeatCardsMock));
    expect(reviewStore.canUndo).toBe(false);

    reviewStore.open();
    reviewStore.changeState("good");
    const card = reviewStore.currentCard;
    const due = card?.due;
    reviewStore.open();
    reviewStore.changeState("again");
    expect(reviewStore.currentCard?.id).toBe(5);

    reviewStore.undo();

    expect(reviewStore.canUndo).toBe(false);
    expect(reviewStore.currentCard).toBe(card);
    expect(card).toMatchObject({ due, isOpened: true, isAgain: false });
    expect(reviewStore.cardsToReview.map(({ id }) => id)).toEqual([4, 5, 6]);
    expect(reviewStore.reviewedCardsCount).toBe(1);
    expect(reviewStore.reviewedCards.map(({ id }) => id)).toEqual([3]);
    expect(reviewStore.result.againIds).toEqual([]);

    reviewStore.changeState("easy");
    expect(reviewStore.cardsToSend).toEqual([
      { id: 3, outcome: "good" },
      { id: 4, outcome: "easy" },
    ]);
    expect(reviewStore.result.easyIds).toEqual([4]);
  });

  it("undoes an answer while the earlier ones are being sent", async () => {
    let resolveProgress: () => void = () => {};
    reviewCardsReviewMock.mockReturnValueOnce(
      new Promise<void>((resolve) => {
        resolveProgress = resolve;
      }),
    );
    const reviewStore = new ReviewStore();
    reviewStore.startDeckReview(createDeckWithCards(repeatCardsMock));
    for (let i = 0; i < 3; i++) {
      reviewStore.open();
      reviewStore.changeState("good");
    }

    reviewStore.undo();
    reviewStore.changeState("hard");
    resolveProgress();
    await reviewStore.pendingProgressPromise;

    expect(reviewCardsReviewMock.mock.calls[0]?.[0].cards).toEqual([
      { id: 3, outcome: "good" },
      { id: 4, outcome: "good" },
    ]);
    expect(reviewStore.cardsToSend).toEqual([{ id: 5, outcome: "hard" }]);
  });

  it("undoes a skip", async () => {
    showConfirmMock.mockResolvedValueOnce(true);
    const reviewStore = new ReviewStore();
    reviewStore.startDeckReview(createDeckWithCards(repeatCardsMock));
    await reviewStore.onSkipCard();

    reviewStore.undo();

    expect(reviewStore.currentCard).toMatchObject({ id: 3, isOpened: false });
    expect(reviewStore.reviewedCards).toEqual([]);
    expect(reviewStore.hasResult).toBeFalsy();
  });

  it("keeps same-card again and recovery as chronological events", () => {
    const reviewStore = new ReviewStore();
    reviewStore.startDeckReview(
      createDeckWithCards([
        createMockCardWithReview(1, "card1", "card1", "repeat"),
      ]),
    );

    reviewStore.open();
    reviewStore.changeState("again");
    reviewStore.open();
    reviewStore.changeState("good");

    expect(reviewStore.cardsToSend).toEqual([
      { id: 1, outcome: "again" },
      { id: 1, outcome: "good" },
    ]);
    expect(reviewStore.reviewedCards).toHaveLength(1);
    expect(reviewStore.reviewedCards[0].outcome).toEqual("again");
  });

  it("resets reviewed-card tracking when a review starts again", () => {
    const deck = createDeckWithCards([
      createMockCardWithReview(1, "card1", "card1", "repeat"),
    ]);
    const reviewStore = new ReviewStore();

    reviewStore.startDeckReview(deck);
    reviewStore.open();
    reviewStore.changeState("good");
    expect(reviewStore.reviewedCards).toHaveLength(1);

    reviewStore.startDeckReview(deck);
    expect(reviewStore.reviewedCards).toHaveLength(0);
    reviewStore.open();
    reviewStore.changeState("good");
    expect(reviewStore.reviewedCards).toHaveLength(1);
  });

  it("removes again membership when a card is hidden forever", () => {
    const reviewStore = new ReviewStore();
    reviewStore.startDeckReview(
      createDeckWithCards([
        createMockCardWithReview(1, "card1", "card1", "repeat"),
      ]),
    );

    reviewStore.open();
    reviewStore.changeState("again");
    expect(reviewStore.result.againIds).toEqual([1]);

    reviewStore.open();
    reviewStore.changeState("never");

    expect(reviewStore.result.againIds).toEqual([]);
    expect(reviewStore.result.neverIds).toEqual([1]);
  });

  it("starts review with only repeat cards when filtered by repeat", () => {
    const reviewStore = new ReviewStore();
    reviewStore.startDeckReview(
      createDeckWithCards([...repeatCardsMock, ...newCardsMock]),
      (card) => card.type === "repeat",
    );

    expect(reviewStore.cardsToReview.map((card) => card.id)).toEqual([
      3, 4, 5, 6,
    ]);
    expect(
      reviewStore.cardsToReview.every(
        (card) => card.cardReviewType === "repeat",
      ),
    ).toBe(true);
  });

  it("starts review with only new cards when filtered by new", () => {
    const reviewStore = new ReviewStore();
    reviewStore.startDeckReview(
      createDeckWithCards([...repeatCardsMock, ...newCardsMock]),
      (card) => card.type === "new",
    );

    expect(reviewStore.cardsToReview.map((card) => card.id)).toEqual([
      3, 4, 5, 6,
    ]);
    expect(
      reviewStore.cardsToReview.every((card) => card.cardReviewType === "new"),
    ).toBe(true);
  });

  it("does not start review when filtered cards are empty", () => {
    const reviewStore = new ReviewStore();
    reviewStore.startDeckReview(
      createDeckWithCards(repeatCardsMock),
      (card) => card.type === "new",
    );

    expect(reviewStore.cardsToReview).toHaveLength(0);
    expect(reviewStore.currentCardId).toBeUndefined();
  });

  it("preserves retry order when the review queue wraps", () => {
    const repeatCards = Array.from({ length: 7 }, (_, index) =>
      createMockCardWithReview(
        index + 1,
        `card ${index + 1}`,
        "back",
        "repeat",
      ),
    );
    const newCard = createMockCardWithReview(8, "new card", "back", "new");
    const reviewStore = new ReviewStore();
    reviewStore.startDeckReview(createDeckWithCards([...repeatCards, newCard]));
    const observedCurrentIds: number[] = [];
    const observedQueues: number[][] = [];
    const dispose = autorun(() => {
      const id = reviewStore.currentCard?.id;
      if (id !== undefined) {
        observedCurrentIds.push(id);
      }
    });
    const disposeQueue = autorun(() => {
      observedQueues.push(reviewStore.cardsToReview.map((card) => card.id));
    });

    try {
      repeatCards.forEach((card) => {
        expect(reviewStore.currentCard?.id).toEqual(card.id);
        reviewStore.open();
        reviewStore.changeState("again");
      });

      expect(reviewStore.currentCard?.id).toEqual(newCard.id);
      reviewStore.open();
      reviewStore.changeState("again");

      expect(reviewStore.cardsToReview.map((card) => card.id)).toEqual([
        1, 2, 8, 3, 4, 5, 6, 7,
      ]);
      expect(reviewStore.currentCard?.id).toEqual(1);
    } finally {
      dispose();
      disposeQueue();
    }
    expect(observedCurrentIds).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 1]);
    expect(observedQueues[observedQueues.length - 1]).toEqual([
      1, 2, 8, 3, 4, 5, 6, 7,
    ]);
  });

  it("basic", () => {
    reviewCardsReviewMock.mockResolvedValueOnce(() => Promise.resolve());
    const reviewStore = new ReviewStore();
    reviewStore.startDeckReview(createDeckWithCards(repeatCardsMock));
    expect(reviewStore.isFinished).toBeFalsy();

    expect(reviewStore.cardsToReview.map(cardToSnapshot))
      .toMatchInlineSnapshot(`
        [
          {
            "back": "Время",
            "deckName": "English",
            "example": null,
            "front": "time",
            "id": 3,
            "isOpened": false,
            "state": undefined,
          },
          {
            "back": "Год",
            "deckName": "English",
            "example": null,
            "front": "year",
            "id": 4,
            "isOpened": false,
            "state": undefined,
          },
          {
            "back": "Дорога",
            "deckName": "English",
            "example": null,
            "front": "way",
            "id": 5,
            "isOpened": false,
            "state": undefined,
          },
          {
            "back": "card 4",
            "deckName": "English",
            "example": null,
            "front": "card 4",
            "id": 6,
            "isOpened": false,
            "state": undefined,
          },
        ]
      `);

    reviewStore.open();
    expect(reviewStore.currentCard?.isOpened).toBeTruthy();
    reviewStore.changeState("good");

    expect(reviewStore.isFinished).toBeFalsy();
    expect(reviewStore.cardsToReview.map(cardToSnapshot))
      .toMatchInlineSnapshot(`
        [
          {
            "back": "Год",
            "deckName": "English",
            "example": null,
            "front": "year",
            "id": 4,
            "isOpened": false,
            "state": undefined,
          },
          {
            "back": "Дорога",
            "deckName": "English",
            "example": null,
            "front": "way",
            "id": 5,
            "isOpened": false,
            "state": undefined,
          },
          {
            "back": "card 4",
            "deckName": "English",
            "example": null,
            "front": "card 4",
            "id": 6,
            "isOpened": false,
            "state": undefined,
          },
        ]
      `);
    expect(reviewStore.currentCard?.id).toBe(4);

    reviewStore.open();
    reviewStore.changeState("again");

    expect(reviewStore.isFinished).toBeFalsy();
    expect(reviewStore.cardsToReview.map(cardToSnapshot))
      .toMatchInlineSnapshot(`
        [
          {
            "back": "Дорога",
            "deckName": "English",
            "example": null,
            "front": "way",
            "id": 5,
            "isOpened": false,
            "state": undefined,
          },
          {
            "back": "card 4",
            "deckName": "English",
            "example": null,
            "front": "card 4",
            "id": 6,
            "isOpened": false,
            "state": undefined,
          },
          {
            "back": "Год",
            "deckName": "English",
            "example": null,
            "front": "year",
            "id": 4,
            "isOpened": false,
            "state": "again",
          },
        ]
      `);

    reviewStore.open();
    reviewStore.changeState("good");
    expect(reviewStore.isFinished).toBeFalsy();
    expect(reviewStore.cardsToReview).toHaveLength(2);

    reviewStore.open();
    reviewStore.changeState("good");

    reviewStore.open();
    reviewStore.changeState("good");
    expect(reviewStore.isFinished).toBeTruthy();

    expect(reviewStore.result.againIds).toEqual([4]);
    expect(reviewStore.result.goodIds).toEqual([3, 5, 6]);
  });

  it("current next", () => {
    reviewCardsReviewMock.mockResolvedValueOnce(() => Promise.resolve());
    const reviewStore = new ReviewStore();
    reviewStore.startDeckReview(createDeckWithCards(repeatCardsMock));
    expect(reviewStore.isFinished).toBeFalsy();

    expect(reviewStore.currentCard?.id).toEqual(3);

    reviewStore.open();
    reviewStore.changeState("good");

    expect(reviewStore.currentCard?.id).toEqual(4);

    reviewStore.open();
    reviewStore.changeState("again");

    expect(reviewStore.currentCard?.id).toEqual(5);

    reviewStore.open();
    reviewStore.changeState("good");

    expect(reviewStore.currentCard?.id).toEqual(6);

    reviewStore.open();
    reviewStore.changeState("good");

    expect(reviewStore.currentCard?.id).toEqual(4);

    reviewStore.open();
    reviewStore.changeState("again");

    expect(reviewStore.currentCard?.id).toEqual(4);

    reviewStore.open();
    reviewStore.changeState("good");

    expect(reviewStore.currentCard).toBeFalsy();
  });

  it("hit wrong many times", () => {
    reviewCardsReviewMock.mockResolvedValueOnce(() => Promise.resolve());
    const reviewStore = new ReviewStore();
    reviewStore.startDeckReview(createDeckWithCards(repeatCardsMock));
    expect(reviewStore.isFinished).toBeFalsy();
    expect(reviewStore.currentCard?.id).toEqual(3);

    reviewStore.open();
    reviewStore.changeState("again");
    expect(reviewStore.currentCard?.id).toEqual(4);

    reviewStore.open();
    reviewStore.changeState("again");
    expect(reviewStore.currentCard?.id).toEqual(5);

    reviewStore.open();
    reviewStore.changeState("again");
    expect(reviewStore.currentCard?.id).toEqual(6);

    reviewStore.open();
    reviewStore.changeState("again");
    expect(reviewStore.currentCard?.id).toEqual(3);

    reviewStore.open();
    reviewStore.changeState("again");
    expect(reviewStore.currentCard?.id).toEqual(4);

    reviewStore.open();
    reviewStore.changeState("again");
    expect(reviewStore.currentCard?.id).toEqual(5);

    expect(reviewStore.result.againIds).toHaveLength(4);
    expect(reviewStore.result.goodIds).toHaveLength(0);

    reviewStore.open();
    reviewStore.changeState("good");

    reviewStore.open();
    reviewStore.changeState("good");

    reviewStore.open();
    reviewStore.changeState("good");

    expect(reviewStore.result.againIds).toHaveLength(4);
    expect(reviewStore.result.goodIds).toHaveLength(0);
    expect(reviewStore.currentCard?.id).toEqual(4);
  });

  it("use 'never show' option", () => {
    reviewCardsReviewMock.mockResolvedValueOnce(() => Promise.resolve());
    const reviewStore = new ReviewStore();
    reviewStore.startDeckReview(createDeckWithCards(repeatCardsMock));
    expect(reviewStore.isFinished).toBeFalsy();
    expect(reviewStore.currentCard?.id).toEqual(3);

    reviewStore.open();
    reviewStore.changeState("again");
    expect(reviewStore.currentCard?.id).toEqual(4);

    reviewStore.open();
    reviewStore.changeState("again");
    expect(reviewStore.currentCard?.id).toEqual(5);

    reviewStore.open();
    reviewStore.changeState("again");
    expect(reviewStore.currentCard?.id).toEqual(6);

    reviewStore.open();
    reviewStore.changeState("never");
    expect(reviewStore.currentCard?.id).toEqual(3);

    reviewStore.open();
    reviewStore.changeState("good");
    expect(reviewStore.currentCard?.id).toEqual(4);

    reviewStore.open();
    reviewStore.changeState("good");
    expect(reviewStore.currentCard?.id).toEqual(5);

    reviewStore.open();
    reviewStore.changeState("good");
    expect(reviewStore.isFinished).toBeTruthy();

    expect(reviewStore.result.againIds).toHaveLength(3);
    expect(reviewStore.result.goodIds).toHaveLength(0);
    expect(reviewStore.result.neverIds).toHaveLength(1);
  });

  it("hit wrong many times - prioritize forgotten new cards", () => {
    reviewCardsReviewMock.mockResolvedValueOnce(() => Promise.resolve());
    const reviewStore = new ReviewStore();
    reviewStore.startDeckReview(createDeckWithCards(newCardsMock));

    expect(reviewStore.isFinished).toBeFalsy();
    expect(reviewStore.currentCard?.id).toEqual(3);

    reviewStore.open();
    reviewStore.changeState("again");
    expect(reviewStore.currentCard?.id).toEqual(4);

    reviewStore.open();
    reviewStore.changeState("again");
    expect(reviewStore.currentCard?.id).toEqual(5);

    reviewStore.open();
    reviewStore.changeState("again");
    expect(reviewStore.currentCard?.id).toEqual(3);

    reviewStore.open();
    reviewStore.changeState("again");
    expect(reviewStore.currentCard?.id).toEqual(4);

    reviewStore.open();
    reviewStore.changeState("again");
    expect(reviewStore.currentCard?.id).toEqual(5);

    reviewStore.open();
    reviewStore.changeState("again");
    expect(reviewStore.currentCard?.id).toEqual(3);

    expect(reviewStore.result.againIds).toHaveLength(3);
    expect(reviewStore.result.goodIds).toHaveLength(0);

    reviewStore.open();
    reviewStore.changeState("good");

    reviewStore.open();
    reviewStore.changeState("good");

    reviewStore.open();
    reviewStore.changeState("good");

    expect(reviewStore.result.againIds).toHaveLength(3);
    expect(reviewStore.result.goodIds).toHaveLength(0);
    expect(reviewStore.currentCard?.id).toEqual(6);
  });

  it("skip card removes it from queue and shows in results", async () => {
    showConfirmMock.mockResolvedValueOnce(true);
    const reviewStore = new ReviewStore();
    reviewStore.startDeckReview(createDeckWithCards(repeatCardsMock));
    expect(reviewStore.currentCard?.id).toEqual(3);

    await reviewStore.onSkipCard();

    expect(reviewStore.currentCard?.id).toEqual(4);

    expect(reviewStore.reviewedCards).toHaveLength(1);
    expect(reviewStore.reviewedCards[0].outcome).toEqual("skip");
    expect(reviewStore.result.againIds).toHaveLength(0);
    expect(reviewStore.result.neverIds).toHaveLength(0);

    reviewStore.open();
    reviewStore.changeState("good");
    reviewStore.open();
    reviewStore.changeState("good");
    reviewStore.open();
    reviewStore.changeState("good");

    expect(reviewStore.isFinished).toBeTruthy();
    expect(reviewStore.reviewedCards).toHaveLength(4);
    expect(reviewStore.sortedReviewedCards[3].outcome).toEqual("skip");
  });

  it("keeps skip entries unique by card ID", async () => {
    showConfirmMock.mockResolvedValueOnce(true);
    const card = createMockCardWithReview(1, "card1", "card1", "repeat");
    const reviewStore = new ReviewStore();
    reviewStore.startDeckReview(createDeckWithCards([card, card]));

    await reviewStore.onSkipCard();
    reviewStore.open();
    reviewStore.changeState("good");

    expect(reviewStore.reviewedCards).toHaveLength(1);
    expect(reviewStore.reviewedCards[0].outcome).toEqual("skip");
  });
});
