import { useEffect, useRef } from "preact/compat";
import { CheckIcon, XIcon } from "lucide-react";
import type { LimitedCardUnderReviewStore } from "../shared/card/card.tsx";
import { Button } from "../../ui/button.tsx";
import { cn } from "../../ui/cn.ts";
import { t } from "../../translations/t.ts";
import { reviewOutcomeStyles } from "./shared/review-outcome-styles.ts";

const resultStyles = {
  correct: reviewOutcomeStyles.good,
  wrong: reviewOutcomeStyles.again,
};

type Props = {
  card: Pick<
    LimitedCardUnderReviewStore,
    "answers" | "answer" | "isOpened" | "openWithAnswer"
  >;
};

export function QuizOptions({ card }: Props) {
  const listRef = useRef<HTMLDivElement>(null);
  const selectedAnswer = card.isOpened ? card.answer : undefined;
  const isAnswered = !!selectedAnswer;

  // A long list scrolls, so the correct option can be out of sight
  useEffect(() => {
    const list = listRef.current;
    const option = list?.querySelector("[data-result=correct]");
    if (!isAnswered || !list || !option) {
      return;
    }
    const listRect = list.getBoundingClientRect();
    const optionRect = option.getBoundingClientRect();
    if (optionRect.top < listRect.top) {
      list.scrollTop -= listRect.top - optionRect.top;
    } else if (optionRect.bottom > listRect.bottom) {
      list.scrollTop += Math.min(
        optionRect.bottom - listRect.bottom,
        optionRect.top - listRect.top,
      );
    }
  }, [isAnswered]);

  return (
    <div
      ref={listRef}
      className="flex max-h-[calc(var(--app-viewport-height)_*_0.45)] w-full flex-col gap-1 overflow-y-auto overscroll-contain rounded-xl"
    >
      {card.answers.map((answer) => {
        const result = !selectedAnswer
          ? null
          : answer.isCorrect
            ? "correct"
            : answer.id === selectedAnswer.id
              ? "wrong"
              : null;
        const Icon = result === "correct" ? CheckIcon : XIcon;

        return (
          <Button
            key={answer.id}
            variant="outline"
            disabled={isAnswered}
            data-result={result}
            className={cn(
              "relative h-auto min-h-11.25 shrink-0 border border-transparent px-9 disabled:cursor-default disabled:opacity-100",
              result && resultStyles[result],
            )}
            onClick={() => {
              card.openWithAnswer(answer);
            }}
          >
            <span className="min-w-0 [overflow-wrap:anywhere]">
              {answer.text}
            </span>
            {result && (
              <>
                <Icon className="absolute end-2.5 size-5" />
                <span className="sr-only">
                  {t(
                    result === "correct"
                      ? "review_correct_label"
                      : "review_wrong_label",
                  )}
                </span>
              </>
            )}
          </Button>
        );
      })}
    </div>
  );
}
