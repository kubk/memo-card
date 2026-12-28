import { useState } from "preact/compat";
import { CardSideText } from "../../shared/card/card-side-text.tsx";
import { screenStore } from "../../../store/screen-store.ts";
import { useBackButton } from "../../../lib/platform/use-back-button.ts";
import { Input } from "../../../ui/input.tsx";
import { Button } from "../../../ui/button.tsx";
import { t } from "../../../translations/t.ts";
import { Screen } from "../../shared/screen.tsx";
import { CardNumber } from "../../../ui/card-number.tsx";
import { SearchIcon } from "lucide-react";
import { BottomSheet } from "../../../ui/bottom-sheet/bottom-sheet.tsx";
import { RadioList } from "../../../ui/radio-list/radio-list.tsx";
import { CardListStore } from "./store/card-list-store.ts";
import {
  type CardSortBy,
  type CardSortDirection,
} from "../../../store/routing/card-query.ts";
import { CircleCheckbox } from "../../../ui/circle-checkbox.tsx";
import { CardSelectionBar } from "./card-selection-bar.tsx";
import { MoveToDeckSelector } from "./move-to-deck-selector.tsx";
import { useProgress } from "../../../lib/platform/use-progress.tsx";
import { ErrorScreen } from "../../error-screen/error-screen.tsx";
import { DeckNotFoundScreen } from "../../error-screen/deck-not-found-screen.tsx";
import { isTrpcNotFoundError } from "../../../api/is-trpc-not-found-error.ts";
import { usePullToRefresh } from "../../../lib/react/use-pull-to-refresh.ts";

const sortOptions: Array<{
  id: string;
  sortBy: CardSortBy;
  direction: CardSortDirection;
  label: () => string;
}> = [
  {
    id: "createdAt-desc",
    sortBy: "createdAt",
    direction: "desc",
    label: () => `${t("card_sort_by_date")} ↓`,
  },
  {
    id: "createdAt-asc",
    sortBy: "createdAt",
    direction: "asc",
    label: () => `${t("card_sort_by_date")} ↑`,
  },
  {
    id: "frontAlpha-desc",
    sortBy: "frontAlpha",
    direction: "desc",
    label: () => `${t("card_sort_by_front")} ↓`,
  },
  {
    id: "frontAlpha-asc",
    sortBy: "frontAlpha",
    direction: "asc",
    label: () => `${t("card_sort_by_front")} ↑`,
  },
  {
    id: "backAlpha-desc",
    sortBy: "backAlpha",
    direction: "desc",
    label: () => `${t("card_sort_by_back")} ↓`,
  },
  {
    id: "backAlpha-asc",
    sortBy: "backAlpha",
    direction: "asc",
    label: () => `${t("card_sort_by_back")} ↑`,
  },
];

export function CardList() {
  const [cardListStore] = useState(() => new CardListStore());
  usePullToRefresh(() => !cardListStore.isSelectionMode.value);

  useBackButton(() => {
    screenStore.back();
  });

  useProgress(() => cardListStore.detailsQuery.isPending);

  if (isTrpcNotFoundError(cardListStore.detailsQuery.error)) {
    return <DeckNotFoundScreen />;
  }

  if (cardListStore.detailsQuery.error) {
    return <ErrorScreen />;
  }

  const deck = cardListStore.deck;
  if (!deck) {
    return null;
  }

  const readOnly = cardListStore.isReadOnly;
  const isSelecting = !readOnly && cardListStore.isSelectionMode.value;

  return (
    <Screen
      title={t("cards")}
      subtitle={
        <div className="text-center text-sm text-hint">
          {t("cards_total", { count: deck.deckCards.length })}
        </div>
      }
    >
      {deck.deckCards.length > 1 && (
        <Input
          field={
            {
              value: cardListStore.cardQuery.searchText,
              onChange: cardListStore.updateSearchText,
              onBlur: () => {},
              isTouched: false,
              error: undefined,
            } as Parameters<typeof Input>[0]["field"]
          }
          mainIcon={<SearchIcon className="size-4.5" />}
          placeholder={t("search_card")}
        />
      )}
      {isSelecting && <CardSelectionBar store={cardListStore} />}
      {!isSelecting &&
        cardListStore.filteredCards.length > 0 &&
        deck.deckCards.length > 1 && (
          <div className="flex justify-between items-center pr-2">
            <div
              onClick={() => cardListStore.isSortSheetOpen.setTrue()}
              className="ml-3 cursor-pointer text-base"
            >
              {t("sort_by")}:{" "}
              <span className="text-link">
                {sortOptions
                  .find((opt) => opt.id === cardListStore.currentSortId)
                  ?.label()}
              </span>
            </div>
            {!readOnly && (
              <div
                className="text-link cursor-pointer"
                onClick={cardListStore.isSelectionMode.setTrue}
              >
                {t("select")}
              </div>
            )}
          </div>
        )}
      {cardListStore.filteredCards.map((card, i) => {
        const isSelected = cardListStore.selectedCardIds.has(card.id);

        return (
          <div
            onClick={() => {
              cardListStore.openCard(card.id);
            }}
            key={card.id}
            className="cursor-pointer bg-bg rounded-xl p-3 max-h-30 overflow-hidden relative"
          >
            {isSelecting && (
              <div className="absolute top-3 end-3">
                <CircleCheckbox
                  checked={isSelected}
                  onChange={() => {}}
                  checkedClassName="bg-button"
                />
              </div>
            )}
            <div>
              <CardNumber number={i + 1} />
              <CardSideText text={card.front} />
            </div>
            <div className="text-hint">
              <CardSideText text={card.back} />
            </div>
          </div>
        );
      })}
      {cardListStore.isEmptySearchResults && (
        <div className="text-center text-hint py-4">
          {t("card_search_not_found")}
        </div>
      )}
      {!readOnly &&
        !cardListStore.isSelectionMode.value &&
        !cardListStore.isEmptySearchResults && (
          <Button
            onClick={() => {
              cardListStore.navigateToNewCard();
            }}
          >
            {t("add_card")}
          </Button>
        )}

      <BottomSheet
        title={t("sort_by")}
        isOpen={cardListStore.isSortSheetOpen.value}
        onClose={() => cardListStore.isSortSheetOpen.setFalse()}
      >
        <RadioList
          selectedId={cardListStore.currentSortId}
          options={sortOptions.map((opt) => ({
            id: opt.id,
            title: opt.label(),
          }))}
          onChange={(id) => {
            const selected = sortOptions.find((opt) => opt.id === id);
            if (selected) {
              cardListStore.setSortByIdAndDirection(
                selected.sortBy,
                selected.direction,
              );
            }
            cardListStore.isSortSheetOpen.setFalse();
          }}
        />
      </BottomSheet>

      {!readOnly && (
        <MoveToDeckSelector store={cardListStore.moveToDeckStore} />
      )}
    </Screen>
  );
}
