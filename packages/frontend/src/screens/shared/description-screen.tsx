import { assert } from "api";
import { useState } from "preact/compat";
import { isTrpcNotFoundError } from "../../api/is-trpc-not-found-error.ts";
import { useBackButton } from "../../lib/platform/use-back-button.ts";
import { useProgress } from "../../lib/platform/use-progress.tsx";
import { screenStore } from "../../store/screen-store.ts";
import { t } from "../../translations/t.ts";
import { DeckScreenStore } from "../deck-review/store/deck-screen-store.ts";
import { DeckNotFoundScreen } from "../error-screen/deck-not-found-screen.tsx";
import { ErrorScreen } from "../error-screen/error-screen.tsx";
import { FolderScreenStore } from "../folder-review/store/folder-screen-store.ts";
import { BackBottomButton } from "./back-bottom-button.tsx";
import { LibraryItemDescription } from "./library-item-description.tsx";
import { Screen } from "./screen.tsx";

export function DescriptionScreen() {
  const route = screenStore.screen;
  assert(route.type === "description");
  const [store] = useState(() =>
    route.itemType === "deck"
      ? new DeckScreenStore(route.itemId)
      : new FolderScreenStore(route.itemId),
  );
  const item = store instanceof DeckScreenStore ? store.deck : store.folder;
  const { error } = store.detailsQuery;

  const onBack = () => screenStore.back();
  useBackButton(onBack);
  useProgress(() => store.isInitialLoading);

  if (!item) {
    if (!error) return null;
    return isTrpcNotFoundError(error) ? (
      <DeckNotFoundScreen />
    ) : (
      <ErrorScreen />
    );
  }

  return (
    <Screen title={t("description")}>
      <h2 className="text-xl font-semibold break-words">{item.name}</h2>
      <LibraryItemDescription description={item.description} />
      <BackBottomButton onClick={onBack} />
    </Screen>
  );
}
