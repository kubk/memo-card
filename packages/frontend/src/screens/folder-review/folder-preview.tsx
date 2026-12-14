import { usePullToRefresh } from "../../lib/react/use-pull-to-refresh.ts";
import { usePreviewPlatformButtons } from "../shared/use-preview-platform-buttons.ts";
import { screenStore } from "../../store/screen-store.ts";
import { Hint } from "../../ui/hint.tsx";
import { deckListStore } from "../../store/deck-list-store.ts";
import { DailyLimitReachedHint } from "../shared/daily-limit-reached-hint.tsx";
import { t } from "../../translations/t.ts";
import { useReviewStore } from "../deck-review/store/review-store-context.tsx";
import { LabelGroup } from "../../ui/label-group.tsx";
import { DeckFolderDescription } from "../shared/deck-folder-description.tsx";
import { Flex } from "../../ui/flex.tsx";
import { List } from "../../ui/list.tsx";
import { CardsToReview } from "../../ui/cards-to-review.tsx";
import { BrowserBackButton } from "../shared/browser-platform/browser-back-button.tsx";
import {
  ActionTileRow,
  type ActionTileRowItem,
} from "../../ui/action-tile.tsx";
import { PlusIcon } from "lucide-react";
import { type FolderScreenStore } from "./store/folder-screen-store.ts";
import { ErrorScreen } from "../error-screen/error-screen.tsx";
import { getFolderTileActions } from "../shared/folder-actions.tsx";
import { getCardsToReviewTileItems } from "../../ui/cards-to-review.tsx";

type Props = {
  store: FolderScreenStore;
};

export function FolderPreview(props: Props) {
  usePullToRefresh();
  const reviewStore = useReviewStore();
  const { store } = props;
  usePreviewPlatformButtons(store);

  if (store.detailsQuery.error) {
    return <ErrorScreen />;
  }

  const folder = store.folder;
  if (!folder) {
    return null;
  }

  const cardsTotal = folder.decks.reduce(
    (acc, cur) => cur.deckCards.length + acc,
    0,
  );

  const folderTileActions = getFolderTileActions(folder, store.canEdit);

  const items: ActionTileRowItem[] = [
    ...(store.canEdit
      ? [
          {
            type: "action" as const,
            icon: <PlusIcon className="size-6" />,
            text: t("add_deck_short"),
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
    ...getCardsToReviewTileItems(
      folder,
      store.isLoadingOrAdding,
      store.isInCollection
        ? (cardType) => {
            store.startReview(reviewStore, (card) => card.type === cardType);
          }
        : undefined,
    ),
    ...(folderTileActions ? [folderTileActions] : []),
  ];

  return (
    <Flex direction={"column"} pb={82}>
      <LabelGroup title={t("folder")}>
        <div className="flex flex-col gap-4 rounded-xl px-4 pb-4 pt-0 bg-bg">
          <div className="flex items-start gap-1.5">
            <BrowserBackButton className="mt-3" />
            <h3 className="min-w-0 flex-1 pt-3">{folder.name}</h3>
          </div>
          <div>
            <DeckFolderDescription deck={folder} />
          </div>
        </div>
      </LabelGroup>

      <ActionTileRow className="mt-2" items={items} />

      {folder.decks.length > 0 && (
        <Flex pt={16} direction={"column"} gap={8}>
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
        </Flex>
      )}

      {cardsTotal > 0 &&
      store.isInCollection &&
      folder.cardsToReview.length === 0 &&
      !store.isInitialLoading ? (
        <div className="mt-2">
          {deckListStore.isDailyLimitReached ? (
            <DailyLimitReachedHint />
          ) : (
            <Hint>{t("no_cards_to_review_in_deck")}</Hint>
          )}
        </div>
      ) : null}
    </Flex>
  );
}
