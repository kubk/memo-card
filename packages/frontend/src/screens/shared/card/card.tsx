import { CardUnderReviewStore } from "../../deck-review/store/card-under-review-store.ts";
import { HorizontalDivider } from "../../../ui/horizontal-divider.tsx";
import { CardSpeaker } from "./card-speaker.tsx";
import { CardFieldView } from "./card-field-view.tsx";
import { cn } from "../../../ui/cn.ts";
import { type ReactNode } from "preact/compat";
import { removeAllTags } from "../../../lib/sanitize-html/remove-all-tags.ts";

export type LimitedCardUnderReviewStore = Pick<
  CardUnderReviewStore,
  | "id"
  | "cardReviewType"
  | "due"
  | "stability"
  | "difficulty"
  | "elapsedDays"
  | "scheduledDays"
  | "learningSteps"
  | "reps"
  | "lapses"
  | "fsrsState"
  | "lastReviewDate"
  | "isOpened"
  | "deckSpeakField"
  | "speak"
  | "front"
  | "back"
  | "example"
  | "answerType"
  | "answers"
  | "answer"
  | "openWithAnswer"
  | "open"
  | "isAgain"
  | "isCardSpeakerVisible"
  | "voicePlayer"
>;

type Props = {
  card: LimitedCardUnderReviewStore;
  topRight?: ReactNode;
};

export function Card(props: Props) {
  const { card, topRight } = props;
  // The options of a quiz can be the whole answer
  const hasAnswer =
    card.answerType === "remember" ||
    !!card.back.trim() ||
    !!card.example ||
    card.isCardSpeakerVisible("back");

  return (
    <div
      className={cn(
        "relative",
        card.answerType === "remember"
          ? "min-h-[calc(var(--app-viewport-height)_-_var(--app-safe-area-top)_-_var(--app-route-bottom-inset)_-_var(--app-top-offset)_-_16rem)] w-full box-border rounded-xl text-text flex items-center justify-center p-2.5 bg-bg overflow-x-auto"
          : "text-text",
      )}
    >
      {topRight}
      <span className="text-center font-semibold text-text">
        <div className="card-field-with-speaker break-words mt-1">
          <CardFieldView text={card.front} />
          <CardSpeaker
            card={card}
            type={"front"}
            isLarge={!removeAllTags({ text: card.front, fallback: false })}
          />
        </div>
        {card.isOpened && hasAnswer ? <HorizontalDivider /> : null}
        {card.isOpened ? (
          <div className="card-field-with-speaker mt-1">
            <CardFieldView text={card.back} />
            <CardSpeaker card={card} type={"back"} />
          </div>
        ) : null}
        {card.isOpened && card.example ? (
          <div className="font-normal text-sm pt-2">
            <CardFieldView text={card.example} />
          </div>
        ) : null}
      </span>
    </div>
  );
}
