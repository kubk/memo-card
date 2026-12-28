import { PencilIcon, PlusIcon } from "lucide-react";
import { usePullToRefresh } from "../../lib/react/use-pull-to-refresh.ts";
import { deckListStore } from "../../store/deck-list-store.ts";
import { screenStore } from "../../store/screen-store.ts";
import { t } from "../../translations/t.ts";
import {
  CardsToReview,
  CardsToReviewTiles,
} from "../../ui/cards-to-review.tsx";
import { Hint } from "../../ui/hint.tsx";
import { LabelGroup } from "../../ui/label-group.tsx";
import { List } from "../../ui/list.tsx";
import { useReviewStore } from "../deck-review/store/review-store-context.tsx";
import { ErrorScreen } from "../error-screen/error-screen.tsx";
import { DailyLimitReachedHint } from "../shared/daily-limit-reached-hint.tsx";
import { LibraryItemHeader } from "../shared/library-item-header.tsx";
import {
  type LibraryItemRow,
  LibraryItemRows,
} from "../shared/library-item-rows.tsx";
import { Screen } from "../shared/screen.tsx";
import { usePreviewPlatformButtons } from "../shared/use-preview-platform-buttons.ts";
import { type FolderScreenStore } from "./store/folder-screen-store.ts";

type Props = {
  store: FolderScreenStore;
};

export function FolderPreview({ store }: Props) {
  usePullToRefresh();
  const reviewStore = useReviewStore();
  usePreviewPlatformButtons(store);

  if (store.detailsQuery.error) {
    return <ErrorScreen />;
  }

  const folder = store.folder;
  if (!folder) {
    return null;
  }

  const { onEdit } = store;
  const hasCards = folder.decks.some((deck) => deck.deckCards.length > 0);
  const rows: LibraryItemRow[] = [
    ...(onEdit ? [{ icon: PencilIcon, text: t("edit"), onClick: onEdit }] : []),
    ...(store.canEdit
      ? [
          {
            icon: PlusIcon,
            text: t("new_deck"),
            isAdding: true,
            onClick: () => {
              screenStore.push({
                type: "deckForm",
                folderId: folder.id,
                folderName: folder.name,
              });
            },
          },
        ]
      : []),
  ];

  return (
    <Screen title={t("folder")}>
      <div className="flex flex-col gap-3">
        <LibraryItemHeader
          type="folder"
          item={folder}
          isInCollection={store.isInCollection}
          onEdit={onEdit}
        />

        <CardsToReviewTiles
          item={folder}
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

        {hasCards &&
        store.isInCollection &&
        folder.cardsToReview.length === 0 &&
        !store.isInitialLoading ? (
          deckListStore.isDailyLimitReached ? (
            <DailyLimitReachedHint />
          ) : (
            <Hint>{t("no_cards_to_review_in_folder")}</Hint>
          )
        ) : null}

        <LibraryItemRows rows={rows} />

        {folder.decks.length > 0 && (
          <LabelGroup title={t("decks")}>
            <List
              items={folder.decks.map((deck) => ({
                onClick: () => {
                  screenStore.push({
                    type: "deckPreview",
                    deckId: deck.id,
                  });
                },
                text: deck.name,
                right: (
                  <div className="relative -mr-3">
                    <CardsToReview item={deck} />
                  </div>
                ),
              }))}
            />
          </LabelGroup>
        )}
      </div>
    </Screen>
  );
}
