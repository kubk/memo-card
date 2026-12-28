import { type DeckCardDbTypeWithType } from "../../../store/deck-list-store.ts";
import { CardsToReviewCount } from "./cards-to-review-count.tsx";
import { Flex } from "../../../ui/flex.tsx";
import { type ReactNode } from "preact/compat";
import { getCardsToReviewCounts } from "../../../ui/cards-to-review.tsx";

type Props = {
  item: {
    id: string;
    cardsToReview: DeckCardDbTypeWithType[];
    name: string;
  };
  slotLeft?: ReactNode;
  slotRight?: ReactNode;
  onClick: () => void;
};

export function DeckRowWithCardsToReview(props: Props) {
  const { item, onClick, slotLeft, slotRight } = props;
  const counts = getCardsToReviewCounts(item);

  return (
    <div
      onClick={onClick}
      className="flex justify-between items-center cursor-pointer gap-1 rounded-xl p-3 bg-bg"
    >
      <div className={"flex"} key={item.id}>
        {slotLeft}
        <div className="text-text font-medium">{item.name}</div>
      </div>
      <Flex justifyContent={"space-between"} gap={10}>
        <CardsToReviewCount
          items={counts.repeat}
          className="text-review-repeat"
        />
        <CardsToReviewCount items={counts.new} className="text-review-new" />
        {slotRight}
      </Flex>
    </div>
  );
}
