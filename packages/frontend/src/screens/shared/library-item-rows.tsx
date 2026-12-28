import { type LucideIcon } from "lucide-react";
import { ChevronIcon } from "../../ui/chevron-icon.tsx";
import { TransparentIcon } from "../../ui/filled-icon.tsx";
import { List } from "../../ui/list.tsx";

export type LibraryItemRow = {
  icon: LucideIcon;
  text: string;
  value?: number;
  // Adds something new, so it has the color of a link instead of an arrow
  isAdding?: boolean;
  onClick: () => void;
};

export function LibraryItemRows({ rows }: { rows: LibraryItemRow[] }) {
  if (rows.length === 0) {
    return null;
  }

  return (
    <List
      animateTap={false}
      items={rows.map(({ icon: Icon, text, value, isAdding, onClick }) => ({
        icon: <TransparentIcon icon={<Icon className="size-6 text-link" />} />,
        text,
        isLinkColor: isAdding,
        right: !isAdding && (
          <span className="flex items-center gap-2 text-hint">
            {value}
            <ChevronIcon direction="right" className="text-hint" />
          </span>
        ),
        onClick,
      }))}
    />
  );
}
