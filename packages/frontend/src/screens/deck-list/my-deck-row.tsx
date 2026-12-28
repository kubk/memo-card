import { platform } from "../../lib/platform/platform.ts";
import { type DeckListItem } from "../../store/deck-list-store.ts";
import { screenStore } from "../../store/screen-store.ts";
import { t } from "../../translations/t.ts";
import { CardsToReview } from "../../ui/cards-to-review.tsx";
import { ChevronIcon } from "../../ui/chevron-icon.tsx";
import { List } from "../../ui/list.tsx";
import { DeckRowWithCardsToReview } from "../shared/deck-row-with-cards-to-review/deck-row-with-cards-to-review.tsx";
import { collapsedFoldersStore } from "./collapsed-folders-store.ts";

const openDeck = (deckId: string) => {
  platform.haptic("selection");
  screenStore.push({ type: "deckPreview", deckId });
};

export function MyDeckRow({ item }: { item: DeckListItem }) {
  if (item.type === "deck") {
    return (
      <DeckRowWithCardsToReview onClick={() => openDeck(item.id)} item={item} />
    );
  }

  const isCollapsed = collapsedFoldersStore.folderIds.includes(item.id);

  return (
    <>
      <DeckRowWithCardsToReview
        onClick={() => {
          platform.haptic("selection");
          screenStore.push({ type: "folderPreview", folderId: item.id });
        }}
        item={item}
        slotRight={
          item.decks.length > 0 && (
            <button
              type="button"
              title={t(isCollapsed ? "show_all_decks" : "hide_all_decks")}
              className="-my-3 -me-3 flex size-12 shrink-0 items-center justify-center text-hint"
              onClick={(event) => {
                event.stopPropagation();
                platform.haptic("selection");
                collapsedFoldersStore.toggle(item.id);
              }}
            >
              <ChevronIcon
                className="size-5"
                direction={isCollapsed ? "bottom" : "top"}
              />
            </button>
          )
        }
      />
      {!isCollapsed && item.decks.length > 0 && (
        <div className="ms-6">
          <List
            items={item.decks.map((deck) => ({
              onClick: () => openDeck(deck.id),
              text: deck.name,
              right: <CardsToReview item={deck} />,
            }))}
          />
        </div>
      )}
    </>
  );
}
