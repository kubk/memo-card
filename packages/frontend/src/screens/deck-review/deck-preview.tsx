import { usePullToRefresh } from "../../lib/react/use-pull-to-refresh.ts";
import { usePreviewPlatformButtons } from "../shared/use-preview-platform-buttons.ts";
import { useReviewStore } from "./store/review-store-context.tsx";
import { DailyLimitReachedHint } from "../shared/daily-limit-reached-hint.tsx";
import { deckListStore } from "../../store/deck-list-store.ts";
import { Hint } from "../../ui/hint.tsx";
import { t } from "../../translations/t.ts";
import { Button } from "../../ui/button.tsx";
import { Flex } from "../../ui/flex.tsx";
import { Screen } from "../shared/screen.tsx";
import { screenStore } from "../../store/screen-store.ts";
import { LabelGroup } from "../../ui/label-group.tsx";
import { LayersIcon, PencilIcon, PlusIcon, RefreshCwIcon } from "lucide-react";
import { type DeckScreenStore } from "./store/deck-screen-store.ts";
import { ErrorScreen } from "../error-screen/error-screen.tsx";
import { DeckNotFoundScreen } from "../error-screen/deck-not-found-screen.tsx";
import {
  CardListRowsReadonly,
  CardListRowsReadonlyLoading,
} from "./preview-readonly/card-list-readonly.tsx";
import { LibraryItemHeader } from "../shared/library-item-header.tsx";
import {
  type LibraryItemRow,
  LibraryItemRows,
} from "../shared/library-item-rows.tsx";
import { isTrpcNotFoundError } from "../../api/is-trpc-not-found-error.ts";
import { CardsToReviewTiles } from "../../ui/cards-to-review.tsx";

type Props = {
  store: DeckScreenStore;
};

export function DeckPreview(props: Props) {
  usePullToRefresh();
  const reviewStore = useReviewStore();
  const { store } = props;
  usePreviewPlatformButtons(store);

  if (isTrpcNotFoundError(store.detailsQuery.error)) {
    return <DeckNotFoundScreen />;
  }

  if (store.detailsQuery.error) {
    return <ErrorScreen />;
  }

  const deck = store.deck;
  if (!deck) {
    return null;
  }

  const previewCards = deck.deckCards.slice(0, 3);
  const { onEdit } = store;
  const rows: LibraryItemRow[] = [
    ...(onEdit ? [{ icon: PencilIcon, text: t("edit"), onClick: onEdit }] : []),
    ...(deck.deckCards.length > 0
      ? [
          {
            icon: LayersIcon,
            text: t("cards"),
            value: deck.deckCards.length,
            onClick: store.openCardList,
          },
        ]
      : []),
    ...(store.canEdit
      ? [
          {
            icon: PlusIcon,
            text: t("add_card"),
            isAdding: true,
            onClick: () => {
              screenStore.push({
                type: "deckForm",
                deckId: deck.id,
                cardId: "new",
              });
            },
          },
        ]
      : []),
  ];

  return (
    <Screen title={t("deck")}>
      <div className="flex flex-col gap-3">
        <LibraryItemHeader
          type="deck"
          item={deck}
          isInCollection={store.isInCollection}
          onEdit={onEdit}
        />

        <CardsToReviewTiles
          item={deck}
          isLoading={store.isLoadingOrAdding}
          onClick={
            store.isInCollection
              ? (cardType) => {
                  store.startReview(
                    reviewStore,
                    (card) => card.type === cardType,
                  );
                }
              : undefined
          }
        />

        {!store.isInitialLoading &&
        deck.cardsToReview.length === 0 &&
        deck.deckCards.length > 0 ? (
          store.isInCollection && deckListStore.isDailyLimitReached ? (
            <DailyLimitReachedHint />
          ) : (
            <Hint>
              <Flex direction={"column"} gap={10} mb={4}>
                <div>{t("no_cards_to_review_in_deck")}</div>
                <Button
                  variant="outline"
                  icon={<RefreshCwIcon className="size-6" />}
                  onClick={() => {
                    reviewStore.startDeckReviewAnyway(store.deck);
                  }}
                >
                  {t("repeat_cards_anyway")}
                </Button>
              </Flex>
            </Hint>
          )
        ) : null}

        {store.isInCollection ? (
          <LibraryItemRows rows={rows} />
        ) : store.isInitialLoading || previewCards.length > 0 ? (
          <div className="pb-5">
            <LabelGroup title={t("cards")}>
              {store.isInitialLoading ? (
                <CardListRowsReadonlyLoading />
              ) : (
                <CardListRowsReadonly
                  cards={previewCards}
                  onClick={(card) => {
                    store.openCard(card.id);
                  }}
                  additionalItems={
                    deck.deckCards.length > previewCards.length
                      ? [
                          {
                            text: t("view_more", {
                              count: deck.deckCards.length,
                            }),
                            isLinkColor: true,
                            alignCenter: true,
                            onClick: store.openCardList,
                          },
                        ]
                      : undefined
                  }
                />
              )}
            </LabelGroup>
          </div>
        ) : null}
      </div>
    </Screen>
  );
}
