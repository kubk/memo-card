import { type DeckCardDbTypeWithType } from "../store/deck-list-store.ts";
import { Flex } from "./flex.tsx";
import { CardsToReviewCount } from "../screens/shared/deck-row-with-cards-to-review/cards-to-review-count.tsx";
import { StatTile } from "./action-tile.tsx";
import { t } from "../translations/t.ts";

type CardsToReviewItem = { cardsToReview: DeckCardDbTypeWithType[] };

export function getCardsToReviewCounts(item: CardsToReviewItem) {
  return {
    repeat: item.cardsToReview.filter((card) => card.type === "repeat").length,
    new: item.cardsToReview.filter((card) => card.type === "new").length,
  };
}

export function CardsToReviewTiles({
  item,
  isLoading,
  onClick,
}: {
  item: CardsToReviewItem;
  isLoading: boolean;
  onClick?: (cardType: "repeat" | "new") => void;
}) {
  const counts = getCardsToReviewCounts(item);

  return (
    <div className="flex gap-3">
      <StatTile
        isLoading={isLoading}
        value={counts.repeat}
        text={t("cards_to_repeat")}
        colorClassName="text-review-repeat"
        onClick={onClick && (() => onClick("repeat"))}
      />
      <StatTile
        isLoading={isLoading}
        value={counts.new}
        text={t("cards_new")}
        colorClassName="text-review-new"
        onClick={onClick && (() => onClick("new"))}
      />
    </div>
  );
}

type Props = {
  item: CardsToReviewItem;
};

export function CardsToReview(props: Props) {
  const { item } = props;
  const counts = getCardsToReviewCounts(item);

  return (
    <Flex mr={20} justifyContent={"space-between"} gap={10}>
      <CardsToReviewCount
        items={counts.repeat}
        className="text-review-repeat"
      />
      <CardsToReviewCount items={counts.new} className="text-review-new" />
    </Flex>
  );
}
