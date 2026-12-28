import { ListChecksIcon } from "lucide-react";
import { platform } from "../../lib/platform/platform.ts";
import { deckListStore } from "../../store/deck-list-store.ts";
import { screenStore } from "../../store/screen-store.ts";
import { t } from "../../translations/t.ts";
import { Button } from "../../ui/button.tsx";

function ReviewButtons() {
  const repeatCount = deckListStore.cardsToReviewCount;

  return (
    // Floats over the decks, and taps beside the buttons reach them
    <div className="pointer-events-none sticky bottom-0 z-20 mt-auto flex items-center gap-2 py-4 *:pointer-events-auto">
      <Button
        large
        variant="mainButton"
        className="min-w-0 flex-1"
        onClick={() =>
          screenStore.push(
            repeatCount > 0
              ? { type: "reviewAll" }
              : { type: "reviewAll", cardType: "new" },
          )
        }
      >
        {repeatCount > 0
          ? t("review_cards_label", { count: repeatCount })
          : t("study_new_cards_label", { count: deckListStore.newCardsCount })}
      </Button>
      {deckListStore.myDecks.length > 1 && (
        <button
          type="button"
          title={t("review_custom")}
          className="flex size-13.25 shrink-0 items-center justify-center rounded-full bg-button-tint text-button active:scale-90"
          onClick={() => {
            platform.haptic("selection");
            screenStore.push({ type: "reviewCustom" });
          }}
        >
          <ListChecksIcon className="size-6" />
        </button>
      )}
    </div>
  );
}

// The review button, or the reason why there is nothing to review
export function ReviewFooter() {
  if (deckListStore.myDecks.length === 0) {
    return null;
  }

  if (!deckListStore.areAllDecksReviewed) {
    return <ReviewButtons />;
  }

  return (
    <div className="sticky bottom-0 z-20 mt-auto bg-secondary-bg py-4 text-center text-sm text-hint">
      {deckListStore.isDailyLimitReached ? (
        <>
          <div>{t("daily_limit_reached_title")}</div>
          <div>{t("daily_limit_reached_message")}</div>
        </>
      ) : (
        t("all_decks_reviewed")
      )}
    </div>
  );
}
