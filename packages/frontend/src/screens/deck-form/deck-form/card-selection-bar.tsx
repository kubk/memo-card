import {
  CheckCheckIcon,
  FolderInputIcon,
  type LucideIcon,
  TrashIcon,
  XIcon,
} from "lucide-react";
import { t } from "../../../translations/t.ts";
import { cn } from "../../../ui/cn.ts";
import { type CardListStore } from "./store/card-list-store.ts";

function BarButton({
  icon: Icon,
  title,
  isDisabled,
  className,
  onClick,
}: {
  icon: LucideIcon;
  title: string;
  isDisabled?: boolean;
  className?: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      title={title}
      disabled={isDisabled}
      className={cn(
        "flex size-11 shrink-0 cursor-pointer items-center justify-center text-hint active:scale-90 disabled:cursor-not-allowed disabled:opacity-35",
        className,
      )}
      onClick={onClick}
    >
      <Icon className="size-6" />
    </button>
  );
}

// Stays in sight while the cards scroll below it
export function CardSelectionBar({ store }: { store: CardListStore }) {
  const count = store.selectedCardIds.size;
  const canMove = store.moveToDeckStore.availableDecksGrouped.length > 1;

  return (
    <div className="sticky top-0 z-10 flex items-center bg-secondary-bg">
      <BarButton
        icon={XIcon}
        title={t("deselect_all")}
        onClick={store.clearSelection}
      />
      <span className="min-w-0 flex-1 truncate font-medium">
        {t("selected")}: {count}
      </span>
      <BarButton
        icon={CheckCheckIcon}
        title={t("select_all")}
        isDisabled={store.areAllCardsSelected}
        onClick={store.toggleSelectAll}
      />
      {canMove && (
        <BarButton
          icon={FolderInputIcon}
          title={t("move_card_to_deck_title")}
          isDisabled={count === 0}
          onClick={store.openMoveSheet}
        />
      )}
      <BarButton
        icon={TrashIcon}
        title={t("delete")}
        isDisabled={count === 0}
        className="text-danger"
        onClick={store.deleteSelectedCards}
      />
    </div>
  );
}
