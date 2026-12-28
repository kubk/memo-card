import { useBackButton } from "../../../lib/platform/use-back-button.ts";
import { CardReviewWithControls } from "../../deck-review/card-review-with-controls.tsx";
import { useState } from "preact/compat";
import { useMount } from "../../../lib/react/use-mount.ts";
import { CardPreviewStore } from "../../deck-review/store/card-preview-store.ts";
import { platform } from "../../../lib/platform/platform.ts";
import { BrowserPlatform } from "../../../lib/platform/browser/browser-platform.ts";
import { BrowserBackButton } from "../../shared/browser-platform/browser-back-button.tsx";
import { RotateCcwIcon } from "lucide-react";
import { CardPreviewFormData } from "./store/card-preview-types.ts";
import { BackBottomButton } from "../../shared/back-bottom-button.tsx";
import { ReviewScreenLayout } from "../../deck-review/review-screen-layout.tsx";

type Props = {
  form: CardPreviewFormData;
  onBack: () => void;
  // Plays what a review would play when the card appears
  isSpokenOnShow?: boolean;
};

export function CardPreview(props: Props) {
  const { form, onBack, isSpokenOnShow } = props;
  const [cardPreviewStore] = useState(() => new CardPreviewStore(form));

  useBackButton(onBack);

  useMount(() => {
    if (isSpokenOnShow) {
      cardPreviewStore.speakOnShow();
    }
  });

  return (
    <ReviewScreenLayout
      header={
        platform instanceof BrowserPlatform && (
          <div className="-mt-1">
            <BrowserBackButton className="ml-2" />
          </div>
        )
      }
    >
      <CardReviewWithControls
        onAgain={() => {}}
        onHard={() => {}}
        onGood={() => {}}
        onEasy={() => {}}
        onShowAnswer={() => {
          cardPreviewStore.open();
        }}
        cardOpenedRow={<BackBottomButton onClick={onBack} />}
        cardTopRight={
          cardPreviewStore.isOpened && (
            <button
              type="button"
              className="absolute top-1.5 end-1.5 flex size-10 cursor-pointer items-center justify-center text-hint"
              onClick={() => {
                cardPreviewStore.revert();
                if (isSpokenOnShow) {
                  cardPreviewStore.speakOnShow();
                }
              }}
            >
              <RotateCcwIcon className="size-5" />
            </button>
          )
        }
        card={cardPreviewStore}
        onReviewCardWithAnswers={() => {}}
      />
    </ReviewScreenLayout>
  );
}
