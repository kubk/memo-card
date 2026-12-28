import { createInitialFsrsReviewState } from "api";
import { makeAutoObservable } from "mobx";
import { api } from "../../../api/trpc-api.ts";
import { makeQuery } from "mobx-query-lite";
import {
  type DeckCardDbTypeWithType,
  type DeckListFolder,
  type DeckWithCardsWithReviewType,
  deckListStore,
} from "../../../store/deck-list-store.ts";
import { type DeckListDeck } from "../../../store/deck-types.ts";
import { screenStore } from "../../../store/screen-store.ts";
import { type ReviewStore } from "../../deck-review/store/review-store.ts";
import { copyItemModalStore } from "../../shared/copy-item-modal-store.ts";
import { t } from "../../../translations/t.ts";

const getDeckWithNewCards = (
  deck: DeckListDeck,
): DeckWithCardsWithReviewType => ({
  ...deck,
  cardsToReview: deck.deckCards.map((card) => ({
    ...card,
    type: "new",
    ...createInitialFsrsReviewState(new Date()),
  })),
});

export class FolderScreenStore {
  detailsQuery;

  constructor(private folderId: string) {
    this.detailsQuery = makeQuery({
      key: `folder.details:${folderId}`,
      query: async () => {
        const { folder } = await api.folder.folderWithDecksCards.query({
          folderId,
        });
        return folder;
      },
    });
    makeAutoObservable<this, "folderId">(
      this,
      { folderId: false },
      { autoBind: true },
    );
  }

  get ownedFolder(): DeckListFolder | null {
    const folder = deckListStore.myFoldersAsDecks.find(
      (item) => item.id === this.folderId,
    );
    return folder?.type === "folder" ? folder : null;
  }

  get previewFolder() {
    const folder = screenStore.screen.state?.folder;
    return folder?.id === this.folderId ? folder : null;
  }

  get folder(): DeckListFolder | null {
    if (this.ownedFolder) {
      return this.ownedFolder;
    }

    const folder = this.detailsQuery.data ?? this.previewFolder;
    if (!folder) {
      return null;
    }

    const decks =
      "decks" in folder ? folder.decks.map(getDeckWithNewCards) : [];

    return {
      type: "folder",
      id: folder.id,
      name: folder.title,
      description: folder.description,
      authorId: folder.authorId,
      isPublic: folder.isPublic,
      decks,
      cardsToReview: decks.reduce<DeckCardDbTypeWithType[]>(
        (cards, deck) => cards.concat(deck.cardsToReview),
        [],
      ),
    };
  }

  get isInitialLoading() {
    if (this.ownedFolder) {
      return false;
    }

    return this.detailsQuery.isPending;
  }

  get canEdit() {
    return !!this.ownedFolder && deckListStore.isFolderOwner(this.ownedFolder);
  }

  get onEdit() {
    const folder = this.folder;
    if (!folder) return undefined;
    if (this.canEdit) {
      return () =>
        screenStore.push({ type: "folderForm", folderId: folder.id });
    }
    // Someone else's folder is edited as a copy
    return folder.isPublic && deckListStore.canRemoveFolder(folder)
      ? () => copyItemModalStore.open({ type: "folder", folderId: folder.id })
      : undefined;
  }

  get isInCollection() {
    return deckListStore.isItemInCollection({
      type: "folder",
      id: this.folderId,
    });
  }

  get isLoadingOrAdding() {
    return (
      this.isInitialLoading ||
      deckListStore.isAddProgressVisible({ type: "folder", id: this.folderId })
    );
  }

  get mainButtonText() {
    return this.isInCollection ? t("review_folder") : t("add_to_collection");
  }

  get isMainButtonVisible() {
    return this.isInCollection ? this.canReview : !!this.folder;
  }

  onMainButtonClick(reviewStore: ReviewStore) {
    if (this.isInCollection) {
      this.startReview(reviewStore);
    } else {
      deckListStore.addToCollection({ type: "folder", id: this.folderId });
    }
  }

  get canReview() {
    return this.isInCollection && (this.folder?.cardsToReview.length ?? 0) > 0;
  }

  startReview(
    reviewStore: ReviewStore,
    filter?: (card: DeckCardDbTypeWithType) => boolean,
  ) {
    const folder = this.folder;
    if (!folder || !this.canReview) {
      return;
    }

    reviewStore.startFolderReview(folder.decks, filter);
  }
}
