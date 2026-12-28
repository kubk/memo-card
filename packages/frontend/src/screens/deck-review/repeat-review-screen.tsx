import { type ReactNode } from "preact/compat";
import { useBackButton } from "../../lib/platform/use-back-button.ts";
import { screenStore } from "../../store/screen-store.ts";
import { deckListStore } from "../../store/deck-list-store.ts";
import { DeckFinished } from "./deck-finished.tsx";
import { Review } from "./review.tsx";
import { useReviewStore } from "./store/review-store-context.tsx";

export function RepeatReviewScreen({
  idleContent,
}: {
  idleContent?: ReactNode;
}) {
  const reviewStore = useReviewStore();

  useBackButton(() => {
    screenStore.back();
  });

  if (reviewStore.isFinished) {
    return (
      <DeckFinished
        type={"repeat_all"}
        newCardsCount={deckListStore.newCardsCount}
      />
    );
  }

  if (reviewStore.currentCardId) {
    return <Review />;
  }

  return <>{idleContent}</>;
}
