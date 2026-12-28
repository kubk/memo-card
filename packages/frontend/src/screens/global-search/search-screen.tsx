import { globalSearchStore } from "./global-search-store.ts";
import { SearchResults } from "./search-results.tsx";
import { Input } from "../../ui/input.tsx";
import { CircleXIcon, SearchIcon } from "lucide-react";
import { Flex } from "../../ui/flex.tsx";
import { screenStore } from "../../store/screen-store.ts";
import { useBackButton } from "../../lib/platform/use-back-button.ts";
import { SearchTabs } from "../../ui/search-tabs.tsx";
import { Badge } from "../../ui/badge.tsx";
import { userStore } from "../../store/user-store.ts";
import { cn } from "../../ui/cn.ts";
import { t } from "../../translations/t.ts";
import { BackBottomButton } from "../shared/back-bottom-button.tsx";
import { usePullToRefresh } from "../../lib/react/use-pull-to-refresh.ts";

const searchInputId = "global-search-input";

export function SearchScreen() {
  usePullToRefresh();
  const handleBack = () => {
    screenStore.back();
    globalSearchStore.clearSearch();
  };

  useBackButton(handleBack);

  return (
    <Flex direction="column" pb={48}>
      <div className="sticky top-0 bg-secondary-bg z-10 pb-1">
        <div className="flex items-center pb-3 gap-2">
          <div className="flex-1">
            <Input
              id={searchInputId}
              field={globalSearchStore.searchQuery}
              mainIcon={<SearchIcon className="size-4.5" />}
              autoFocus={screenStore.screenNavigationDirection !== "back"}
              secondaryIcon={
                globalSearchStore.isSearchActive ? (
                  <button
                    onClick={() => {
                      globalSearchStore.clearSearch();
                      document.getElementById(searchInputId)?.focus();
                    }}
                  >
                    <CircleXIcon className="size-4.5 text-hint" />
                  </button>
                ) : null
              }
              placeholder={t("search_card")}
            />
          </div>
        </div>
        {globalSearchStore.isSearchActive && globalSearchStore.hasResults && (
          <SearchTabs
            tabs={globalSearchStore.tabs.map((tab) => ({
              ...tab,
              title: (
                <div
                  className={cn(
                    "flex items-center gap-2",
                    userStore.isRtl && "flex-row-reverse",
                  )}
                >
                  <span>{tab.title}</span>
                  <Badge
                    variant={
                      tab.value === globalSearchStore.activeTab
                        ? "default"
                        : tab.disabled
                          ? "disabled"
                          : "secondary"
                    }
                  >
                    {tab.count}
                  </Badge>
                </div>
              ),
            }))}
            value={globalSearchStore.activeTab || undefined}
            onChange={globalSearchStore.setActiveTab}
            className="mb-2"
          />
        )}
      </div>

      <SearchResults />

      {!globalSearchStore.isSearchActive && (
        <div className="text-center text-hint">
          {t("global_search_start_typing")}
        </div>
      )}
      <BackBottomButton onClick={handleBack} />
    </Flex>
  );
}
