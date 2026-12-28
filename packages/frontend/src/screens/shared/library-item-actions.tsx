import {
  EllipsisIcon,
  LinkIcon,
  PencilIcon,
  ShareIcon,
  TrashIcon,
} from "lucide-react";
import { deckListStore } from "../../store/deck-list-store.ts";
import { t } from "../../translations/t.ts";
import { cn } from "../../ui/cn.ts";
import { DropdownOrVault } from "../../ui/dropdown-or-vault.tsx";
import { type DropdownItem } from "../../ui/dropdown.tsx";
import { deleteItemModalStore } from "./delete-item-modal-store.ts";
import {
  canShareMessage,
  copyMemoCardLink,
  shareMemoCardUrl,
} from "./share-memo-card-url.tsx";

type TargetProps = {
  type: "deck" | "folder";
  target: { id: string; authorId: number | null };
};

function getTargetActions(props: TargetProps) {
  const { type, target } = props;
  const canShare =
    type === "deck"
      ? deckListStore.isDeckOwner(target)
      : deckListStore.isFolderOwner(target);
  const canRemove =
    type === "deck"
      ? deckListStore.canRemoveDeck(target)
      : deckListStore.canRemoveFolder(target);

  const actions = [
    ...(canShare
      ? [
          {
            type: "share" as const,
            Icon: ShareIcon,
            text: t("share"),
            onClick: () => {
              shareMemoCardUrl({
                type,
                id: target.id,
              });
            },
          },
          ...(canShareMessage()
            ? [
                {
                  type: "link" as const,
                  Icon: LinkIcon,
                  text: t("share_link"),
                  onClick: () => {
                    copyMemoCardLink(target.id);
                  },
                },
              ]
            : []),
        ]
      : []),
    ...(canRemove
      ? [
          {
            type: "delete" as const,
            Icon: TrashIcon,
            text: t("delete"),
            onClick: () => {
              deleteItemModalStore.open(
                type === "deck"
                  ? { type: "deck", deckId: target.id }
                  : { type: "folder", folderId: target.id },
              );
            },
          },
        ]
      : []),
  ];

  return { actions };
}

function getLibraryItemActions({
  onEdit,
  ...props
}: TargetProps & { onEdit?: () => void }): DropdownItem[] {
  const { actions } = getTargetActions(props);

  return [
    ...(onEdit
      ? [
          {
            icon: <PencilIcon className="size-5 text-hint" />,
            text: t("edit"),
            onClick: onEdit,
          },
        ]
      : []),
    ...actions.map((action) => ({
      icon: (
        <action.Icon
          className={cn(
            "size-5",
            action.type === "delete" ? "text-danger" : "text-hint",
          )}
        />
      ),
      text:
        action.type === "delete" ? (
          <span className="text-danger">{action.text}</span>
        ) : (
          action.text
        ),
      onClick: action.onClick,
    })),
  ];
}

export function LibraryItemMenu(props: TargetProps & { onEdit?: () => void }) {
  const options = getLibraryItemActions(props);

  if (options.length === 0) {
    return null;
  }

  return (
    <DropdownOrVault
      className="relative shrink-0"
      trigger={(openMenu) => (
        <button
          type="button"
          title={t("more")}
          className="flex size-11 cursor-pointer items-center justify-center text-hint active:scale-90"
          onClick={openMenu}
        >
          <EllipsisIcon className="size-6" />
        </button>
      )}
      options={options}
    />
  );
}
