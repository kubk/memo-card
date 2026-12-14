import { useReviewStore } from "./store/review-store-context.tsx";
import { useMount } from "../../lib/react/use-mount.ts";
import { screenStore } from "../../store/screen-store.ts";
import { useMainButton } from "../../lib/platform/use-main-button.ts";
import { useProgress } from "../../lib/platform/use-progress.tsx";
import { t } from "../../translations/t.ts";
import { WantMoreCardsButton } from "./want-more-cards-button.tsx";
import { deckListStore } from "../../store/deck-list-store.ts";
import { Flex } from "../../ui/flex.tsx";
import { ReviewedCardsList } from "./reviewed-cards-list.tsx";
import * as m from "motion/react-m";
import { weekHeatmapQuery } from "../deck-list/week-heatmap.tsx";
import { useState } from "preact/compat";

type Props = {
  type: "deck" | "repeat_all";
  newCardsCount?: number;
};

export function DeckFinished(props: Props) {
  const { type, newCardsCount } = props;
  const reviewStore = useReviewStore();
  // Read before the session's reviews refresh the count, so the message is right at once
  const [dailyCardsLeftBefore] = useState(() => deckListStore.dailyCardsLeft);
  const studiedCardsCount = reviewStore.reviewedCards.filter(
    (card) => card.outcome !== "skip",
  ).length;
  const isDailyLimitReached =
    deckListStore.isDailyLimitReached ||
    (dailyCardsLeftBefore !== null &&
      studiedCardsCount >= dailyCardsLeftBefore);

  useMount(() => {
    reviewStore.submitFinished(() => {
      deckListStore.myInfoQuery.invalidate();
      weekHeatmapQuery.invalidate();
    });
  });

  const onBack = () => {
    screenStore.push({ type: "main" });
  };

  useMainButton(t("go_back"), onBack);
  useProgress(() => reviewStore.reviewCardsMutation.isPending);

  return (
    <Flex direction={"column"} className="gap-4">
      <m.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0, duration: 0.4 }}
        className="w-full flex flex-col p-6 bg-bg rounded-xl"
      >
        <span className="mb-2">
          {isDailyLimitReached
            ? t("daily_limit_reached_title")
            : type === "deck"
              ? t("review_deck_finished")
              : t("review_all_cards")}
        </span>
        {isDailyLimitReached ? (
          <p>{t("daily_limit_reached_message")}</p>
        ) : type === "repeat_all" ? (
          <p>
            <WantMoreCardsButton newCardsCount={newCardsCount} />
          </p>
        ) : (
          <p>{t("encouraging_message")}</p>
        )}
      </m.div>
      <div className="mb-25">
        <ReviewedCardsList reviewedCards={reviewStore.sortedReviewedCards} />
      </div>
    </Flex>
  );
}
