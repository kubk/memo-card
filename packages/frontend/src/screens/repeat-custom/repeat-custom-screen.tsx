import { useReviewStore } from "../deck-review/store/review-store-context.tsx";
import { useState } from "preact/compat";
import { action } from "mobx";
import { RepeatCustomSelector } from "./repeat-custom-selector.tsx";
import { RepeatCustomSelectorStore } from "./repeat-custom-selector-store.ts";
import { useMount } from "../../lib/react/use-mount.ts";
import { RepeatReviewScreen } from "../deck-review/repeat-review-screen.tsx";

export function RepeatCustomScreen() {
  const reviewStore = useReviewStore();
  const [repeatCustomSelectorStore] = useState(
    () => new RepeatCustomSelectorStore(),
  );

  useMount(() => {
    return () => repeatCustomSelectorStore.dispose();
  });

  return (
    <RepeatReviewScreen
      idleContent={
        <RepeatCustomSelector
          store={repeatCustomSelectorStore}
          onClick={action(() => {
            reviewStore.startCustomReview(
              repeatCustomSelectorStore.customCardsToReview,
            );
          })}
        />
      }
    />
  );
}
