import { BooleanToggle } from "mobx-form-lite";
import { links } from "api";
import { platform } from "../../lib/platform/platform.ts";
import { BottomSheet } from "../../ui/bottom-sheet/bottom-sheet.tsx";
import { ChevronIcon } from "../../ui/chevron-icon.tsx";
import { List, type ListItemType } from "../../ui/list.tsx";

type Props = { toggle: BooleanToggle };

const createVideoItem = (
  title: string,
  description: string,
  onClick: () => void,
): ListItemType => ({
  text: (
    <span className="flex flex-col">
      <span>{title}</span>
      <span className="text-sm text-hint">{description}</span>
    </span>
  ),
  right: <ChevronIcon direction="right" className="text-hint" />,
  onClick,
});

export function RuEduVideoChoice({ toggle }: Props) {
  return (
    <BottomSheet
      title="Где смотреть уроки"
      background="secondary"
      isOpen={toggle.value}
      onClose={() => toggle.setFalse()}
    >
      <List
        items={[
          createVideoItem("YouTube", "Если нет проблем с YouTube", () => {
            toggle.setFalse();
            platform.openExternalLink(links.youtubeChannelRu);
          }),
          createVideoItem("Telegram", "Если проблемы с YouTube", () => {
            toggle.setFalse();
            platform.openInternalLink(links.telegramRuVideosFirst);
          }),
        ]}
      />
    </BottomSheet>
  );
}
