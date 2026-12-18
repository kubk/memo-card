import { RepeatCustomSelectorStore } from "./repeat-custom-selector-store.ts";
import { Screen } from "../shared/screen.tsx";
import { List } from "../../ui/list.tsx";
import { CircleCheckbox } from "../../ui/circle-checkbox.tsx";
import { deckListStore } from "../../store/deck-list-store.ts";
import { DeckRowWithCardsToReview } from "../shared/deck-row-with-cards-to-review/deck-row-with-cards-to-review.tsx";
import { CardsToReview } from "../../ui/cards-to-review.tsx";
import { LabelGroup } from "../../ui/label-group.tsx";
import { CardsToReviewCount } from "../shared/deck-row-with-cards-to-review/cards-to-review-count.tsx";
import { cn } from "../../ui/cn.ts";
import { t } from "../../translations/t.ts";
import { platform } from "../../lib/platform/platform.ts";
import { SelectAllToggle } from "./select-all-toggle.tsx";
import { usePullToRefresh } from "../../lib/react/use-pull-to-refresh.ts";
import { Button } from "../../ui/button.tsx";
import { useMount } from "../../lib/react/use-mount.ts";
import { bottomNavigationStore } from "../../store/bottom-navigation-store.ts";
import { TelegramPlatform } from "../../lib/platform/telegram/telegram-platform.ts";

type Props = {
  onClick: () => void;
  store: RepeatCustomSelectorStore;
};

export function RepeatCustomSelector({ onClick, store }: Props) {
  usePullToRefresh();
  useMount(() => {
    bottomNavigationStore.setReviewSelectorOpen(true);
    return () => bottomNavigationStore.setReviewSelectorOpen(false);
  });

  return (
    <Screen title={t("review_custom")}>
      <div className="flex flex-col gap-4">
        <LabelGroup title={t("review_card_type")}>
          <List
            items={[
              {
                icon: (
                  <CircleCheckbox
                    checkedClassName={"bg-review-repeat"}
                    checkClassName="text-bg"
                    checked={store.form.reviewTypes.includes("repeat")}
                    onChange={() => {}}
                  />
                ),
                text: (
                  <div
                    className={cn({
                      "text-gray-500":
                        !store.form.reviewTypes.includes("repeat"),
                    })}
                  >
                    {t("custom_due_cards")}
                  </div>
                ),
                onClick: () => {
                  store.toggleCardType("repeat");
                  platform.haptic("selection");
                },
                right: (
                  <CardsToReviewCount
                    items={deckListStore.cardsToReviewCount}
                    className="text-review-repeat"
                    isDisabled={!store.form.reviewTypes.includes("repeat")}
                  />
                ),
              },
              {
                onClick: () => {
                  store.toggleCardType("new");
                  platform.haptic("selection");
                },
                icon: (
                  <CircleCheckbox
                    checkedClassName={"bg-review-new"}
                    checkClassName="text-bg"
                    checked={store.form.reviewTypes.includes("new")}
                    onChange={() => {}}
                  />
                ),
                text: (
                  <div
                    className={cn({
                      "text-gray-500": !store.form.reviewTypes.includes("new"),
                    })}
                  >
                    {t("custom_new_cards")}
                  </div>
                ),
                right: (
                  <CardsToReviewCount
                    isDisabled={!store.form.reviewTypes.includes("new")}
                    items={deckListStore.newCardsCount}
                    className="text-review-new"
                  />
                ),
              },
            ]}
          />
        </LabelGroup>

        <LabelGroup
          title={t("decks")}
          slotRight={<SelectAllToggle store={store} />}
        >
          <div>
            {deckListStore.myDeckItems.map((listItem) => {
              return (
                <div key={listItem.id} className={"flex flex-col gap-2 pb-2"}>
                  <DeckRowWithCardsToReview
                    slotLeft={
                      <div className={"mr-2"}>
                        <CircleCheckbox
                          checkedClassName={"bg-button"}
                          checked={store.isListRootItemOn(listItem)}
                          onChange={() => {}}
                        />
                      </div>
                    }
                    onClick={() => {
                      platform.haptic("selection");
                      store.toggleListRoot(listItem);
                    }}
                    item={listItem}
                  />
                  {listItem.type === "folder" && (
                    <div className="ml-6">
                      <List
                        items={listItem.decks.map((deck) => {
                          return {
                            onClick: () => {
                              platform.haptic("selection");
                              store.toggleDeckId(deck.id);
                            },
                            text: deck.name,
                            icon: (
                              <CircleCheckbox
                                checkedClassName={"bg-button"}
                                checked={store.form.selectedDecksIds.includes(
                                  deck.id,
                                )}
                                onChange={() => {}}
                              />
                            ),
                            right: <CardsToReview item={deck} />,
                          };
                        })}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </LabelGroup>
      </div>
      {/* Telegram's own main button sits below the tab bar, so this screen draws its button above it */}
      {store.isReviewButtonVisible && (
        <>
          {platform instanceof TelegramPlatform && <div className="h-16" />}
          <div className="fixed bottom-safe-control inset-x-0 z-main-button mx-auto box-border w-full max-w-2xl px-4 md:px-0">
            <Button
              large
              variant="mainButton"
              className="shadow-lg"
              onClick={onClick}
            >
              {t("review_cards_label", {
                count: store.customCardsToReviewCount,
              })}
            </Button>
          </div>
        </>
      )}
    </Screen>
  );
}
