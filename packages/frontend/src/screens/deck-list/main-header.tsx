import { flushSync } from "preact/compat";
import { SearchIcon } from "lucide-react";
import { platform } from "../../lib/platform/platform.ts";
import { screenStore } from "../../store/screen-store.ts";
import { t } from "../../translations/t.ts";
import { AddMenu } from "./add-menu.tsx";

export function MainHeader() {
  return (
    <div className="flex items-center justify-between gap-2 ps-1">
      <h1 className="min-w-0 truncate text-xl font-bold">{t("my_decks")}</h1>
      <div className="flex shrink-0 items-center">
        <button
          type="button"
          title={t("global_search_placeholder")}
          className="flex size-11 items-center justify-center text-hint active:scale-90"
          onClick={() => {
            platform.haptic("selection");
            // iOS opens the keyboard only if the input is focused during the tap
            flushSync(() => {
              screenStore.push({ type: "globalSearch" });
            });
          }}
        >
          <SearchIcon className="size-6" />
        </button>
        <AddMenu />
      </div>
    </div>
  );
}
