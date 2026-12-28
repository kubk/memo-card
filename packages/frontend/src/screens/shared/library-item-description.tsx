import { useState } from "preact/compat";
import { useIsOverflowing } from "../../lib/react/use-is-overflowing.ts";
import { sanitizeTextForCard } from "../../lib/sanitize-html/sanitize-text-for-card.ts";
import { toViewerMediaUrls } from "../../lib/urls/proxy-urls.ts";
import { t } from "../../translations/t.ts";
import { cn } from "../../ui/cn.ts";
import { wysiwygTableStyle } from "../../ui/wysiwyg-table-style.ts";

export function LibraryItemDescription({
  description,
}: {
  description: string | null;
}) {
  return (
    <div
      className={cn("whitespace-pre-wrap break-words", wysiwygTableStyle)}
      dangerouslySetInnerHTML={{
        __html: toViewerMediaUrls(sanitizeTextForCard(description || "")),
      }}
    />
  );
}

// The first lines of a long description, the rest is on its own screen
export function LibraryItemDescriptionPreview({
  description,
  onReadMore,
}: {
  description: string;
  onReadMore: () => void;
}) {
  const [isOverflowing, setIsOverflowing] = useState(false);
  const { ref } = useIsOverflowing(isOverflowing, setIsOverflowing);

  return (
    <div>
      <div ref={ref} className="max-h-36 overflow-y-hidden">
        <LibraryItemDescription description={description} />
      </div>
      {isOverflowing && (
        <div className="cursor-pointer pt-1 text-link" onClick={onReadMore}>
          {t("read_more")}
        </div>
      )}
    </div>
  );
}
