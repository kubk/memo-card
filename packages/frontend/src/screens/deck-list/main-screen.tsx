import { Fragment, useState } from "preact/compat";
import { PublicDeck } from "./public-deck.tsx";
import { DeckRowWithCardsToReview } from "../shared/deck-row-with-cards-to-review/deck-row-with-cards-to-review.tsx";
import { deckListStore } from "../../store/deck-list-store.ts";
import { Hint } from "../../ui/hint.tsx";
import { screenStore } from "../../store/screen-store.ts";
import { CardRowLoading } from "../shared/card-row-loading.tsx";
import { LabelGroup } from "../../ui/label-group.tsx";
import { range } from "../../lib/array/range.ts";
import { ViewMoreDecksToggle } from "./view-more-decks-toggle.tsx";
import { t } from "../../translations/t.ts";
import { getSharedPlanTitle, links } from "api";
import { Flex } from "../../ui/flex.tsx";
import { List } from "../../ui/list.tsx";
import { FilledIcon } from "../../ui/filled-icon.tsx";
import { CardsToReview } from "../../ui/cards-to-review.tsx";
import { platform } from "../../lib/platform/platform.ts";
import { YouTubeIcon } from "../shared/youtube/youtube.tsx";
import { TelegramIcon } from "../shared/telegram/telegram-icon.tsx";
import { boolNarrow } from "../../lib/typescript/bool-narrow.ts";
import { Button } from "../../ui/button.tsx";
import { DeckOrFolderChoose } from "./deck-or-folder-choose/deck-or-folder-choose.tsx";
import { BooleanToggle } from "mobx-form-lite";
import { RuEduVideoChoice } from "./ru-edu-video-choice.tsx";
import { userStore } from "../../store/user-store.ts";
import {
  GraduationCapIcon,
  PlusIcon,
  SearchIcon,
  VideoIcon,
} from "lucide-react";
import { getTelegramChannelLink } from "../shared/get-telegram-channel-link.ts";
import { getYouTubeChannelLink } from "../shared/get-youtube-channel-link.ts";
import { GlobalSearchTrigger } from "../global-search/global-search-trigger.tsx";
import { WeekHeatmap } from "./week-heatmap.tsx";
import { DailyLimitReachedHint } from "../shared/daily-limit-reached-hint.tsx";
import { usePullToRefresh } from "../../lib/react/use-pull-to-refresh.ts";
import { ProIcon, TeacherGradientIcon } from "../../ui/pro-icon.tsx";

export function MainScreen() {
  usePullToRefresh();
  const [deckFolderToggle] = useState(() => new BooleanToggle(false));
  const [ruEduVideoToggle] = useState(() => new BooleanToggle(false));

  return (
    <Flex direction={"column"} gap={12} pb={48}>
      <DeckOrFolderChoose toggle={deckFolderToggle} />
      <RuEduVideoChoice toggle={ruEduVideoToggle} />
      <Flex direction={"column"} gap={6}>
        <WeekHeatmap />
        <GlobalSearchTrigger />
      </Flex>

      <Flex direction={"column"} gap={16} mt={4}>
        <LabelGroup
          title={t("my_decks")}
          slotRight={
            deckListStore.shouldShowMyDecksToggle ? (
              <ViewMoreDecksToggle />
            ) : undefined
          }
        >
          <Flex direction={"column"} gap={6}>
            {deckListStore.myInfoQuery.isPending &&
              range(deckListStore.skeletonLoaderData.myDecksCount).map((i) => (
                <CardRowLoading key={i} />
              ))}
            {deckListStore.myInfo
              ? deckListStore.myDeckItemsVisible.map((listItem) => {
                  return (
                    <Fragment key={listItem.id}>
                      <DeckRowWithCardsToReview
                        onClick={() => {
                          platform.haptic("selection");
                          if (listItem.type === "deck") {
                            screenStore.push({
                              type: "deckPreview",
                              deckId: listItem.id,
                            });
                          }
                          if (listItem.type === "folder") {
                            screenStore.push({
                              type: "folderPreview",
                              folderId: listItem.id,
                            });
                          }
                        }}
                        item={listItem}
                      />
                      {listItem.type === "folder" &&
                      deckListStore.isMyDecksExpanded.value ? (
                        <div className="ml-6">
                          <List
                            items={listItem.decks.map((deck) => {
                              return {
                                onClick: () => {
                                  platform.haptic("selection");
                                  screenStore.push({
                                    type: "deckPreview",
                                    deckId: deck.id,
                                  });
                                },
                                text: deck.name,
                                right: <CardsToReview item={deck} />,
                              };
                            })}
                          />
                        </div>
                      ) : null}
                    </Fragment>
                  );
                })
              : null}

            {deckListStore.myInfo && !deckListStore.myDecks.length ? (
              <Hint>
                <div>
                  {t("browser_no_personal_decks_start")}
                  <br />

                  {t("browser_no_personal_decks_link")}
                  <span
                    className="text-link cursor-pointer"
                    onClick={() => {
                      if (userStore.language === "ru") {
                        ruEduVideoToggle.setTrue();
                      } else {
                        platform.openExternalLink(links.youtubeChannelEn);
                      }
                    }}
                  >
                    {userStore.language === "ru"
                      ? "обучающие видео"
                      : "YouTube"}
                  </span>

                  {t("browser_no_personal_decks_end")}
                </div>
              </Hint>
            ) : null}

            {deckListStore.myInfo ? (
              <Button
                variant="outline"
                icon={<PlusIcon className="size-6" />}
                onClick={() => {
                  platform.haptic("light");
                  if (deckListStore.myDecks.length > 0) {
                    deckFolderToggle.setTrue();
                  } else {
                    screenStore.push({ type: "deckForm" });
                  }
                }}
              >
                {t("add")}
              </Button>
            ) : null}

            {deckListStore.areAllDecksReviewed &&
              (deckListStore.isDailyLimitReached ? (
                <DailyLimitReachedHint />
              ) : (
                <Hint>{t("all_decks_reviewed")}</Hint>
              ))}
          </Flex>
        </LabelGroup>

        <LabelGroup title={t("public_decks")}>
          <Flex direction={"column"} gap={6}>
            {deckListStore.myInfo ? (
              <>
                {deckListStore.publicDecks.map((deck) => (
                  <PublicDeck key={deck.id} deck={deck} />
                ))}
                <div
                  className="pt-3 text-link flex items-center gap-1 cursor-pointer justify-center"
                  onClick={() => {
                    platform.haptic("light");
                    screenStore.push({ type: "deckCatalog" });
                  }}
                >
                  <SearchIcon className="size-4.5" />
                  {t("explore_public_decks")}
                </div>
              </>
            ) : null}

            {deckListStore.myInfoQuery.isPending &&
              range(deckListStore.skeletonLoaderData.publicCount).map((i) => (
                <CardRowLoading key={i} />
              ))}
          </Flex>
        </LabelGroup>

        {deckListStore.myInfo && (
          <>
            <LabelGroup title={t("news_and_updates")}>
              <List
                items={[
                  {
                    text: t("telegram_channel"),
                    icon: (
                      <FilledIcon
                        icon={<TelegramIcon />}
                        className="bg-tile-blue"
                      />
                    ),
                    onClick: () => {
                      platform.openInternalLink(getTelegramChannelLink());
                    },
                  },

                  userStore.language === "ru"
                    ? {
                        text: "Обучающие видео",
                        onClick: () => {
                          ruEduVideoToggle.setTrue();
                        },
                        icon: (
                          <FilledIcon
                            icon={<VideoIcon className="size-4.5" />}
                            className="bg-tile-turquoise"
                          />
                        ),
                      }
                    : {
                        text: t("youtube_channel"),
                        icon: (
                          <FilledIcon
                            icon={<YouTubeIcon />}
                            className="bg-danger"
                          />
                        ),
                        onClick: () => {
                          platform.openExternalLink(getYouTubeChannelLink());
                        },
                      },
                ].filter(boolNarrow)}
              />
            </LabelGroup>

            {userStore.isTeacherPaid || !userStore.isPaid ? (
              <LabelGroup title={t("profile_section")}>
                <List
                  items={[
                    userStore.isTeacherPaid
                      ? {
                          text: getSharedPlanTitle("teacher"),
                          icon: (
                            <TeacherGradientIcon
                              icon={<GraduationCapIcon className="size-4.5" />}
                            />
                          ),
                          onClick: () => {
                            screenStore.push({ type: "teacherStatistics" });
                          },
                        }
                      : null,
                    !userStore.isPaid
                      ? {
                          text: getSharedPlanTitle("pro"),
                          icon: <ProIcon />,
                          onClick: () => {
                            screenStore.push({
                              type: "plans",
                              planType: "pro",
                            });
                          },
                        }
                      : null,
                  ].filter(boolNarrow)}
                />
              </LabelGroup>
            ) : null}
          </>
        )}
      </Flex>
    </Flex>
  );
}
