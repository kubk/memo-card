import { screenStore } from "../../store/screen-store.ts";
import { LibraryItemMenu } from "./library-item-actions.tsx";
import { LibraryItemDescriptionPreview } from "./library-item-description.tsx";

type Props = {
  type: "deck" | "folder";
  item: {
    id: string;
    name: string;
    description: string | null;
    authorId: number | null;
  };
  isInCollection: boolean;
  onEdit?: () => void;
};

export function LibraryItemHeader({
  type,
  item,
  isInCollection,
  onEdit,
}: Props) {
  return (
    <div className="flex flex-col gap-1 pb-1">
      <div className="flex items-start gap-1.5">
        <h2 className="min-w-0 flex-1 py-1.5 text-xl font-semibold break-words">
          {item.name}
        </h2>
        {isInCollection && (
          // The space around the dots, so that they end where the content does
          <div className="-me-3">
            <LibraryItemMenu type={type} target={item} onEdit={onEdit} />
          </div>
        )}
      </div>
      {item.description && (
        <LibraryItemDescriptionPreview
          description={item.description}
          onReadMore={() =>
            screenStore.push({
              type: "description",
              itemType: type,
              itemId: item.id,
            })
          }
        />
      )}
    </div>
  );
}
