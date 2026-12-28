import { useReviewStore } from "./store/review-store-context.tsx";
import { useEffect } from "preact/compat";
import { useMount } from "../../lib/react/use-mount.ts";
import { deckListStore } from "../../store/deck-list-store.ts";
import { screenStore } from "../../store/screen-store.ts";
import { RepeatReviewScreen } from "./repeat-review-screen.tsx";

export function RepeatAllScreen() {
  const reviewStore = useReviewStore();

  useMount(() => {
    const { screen } = screenStore;
    if (screen.type === "reviewAll" && screen.cardType === "new") {
      reviewStore.startAllNewReview(deckListStore.myDecks);
    } else {
      reviewStore.startAllRepeatReview(deckListStore.myDecks);
    }
  });

  // Nothing to repeat, and the home screen tells why
  const isIdle = !reviewStore.currentCardId && !reviewStore.isFinished;
  useEffect(() => {
    // The first render is idle too, the review starts right after it
    if (!reviewStore.currentCardId && !reviewStore.isFinished) {
      screenStore.replace({ type: "main" });
    }
  }, [isIdle, reviewStore]);

  return <RepeatReviewScreen />;
}
