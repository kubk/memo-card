import { useState } from "preact/compat";
import { deckListStore } from "../../store/deck-list-store.ts";
import { Hint } from "../../ui/hint.tsx";
import { screenStore } from "../../store/screen-store.ts";
import { CardRowLoading } from "../shared/card-row-loading.tsx";
import { LabelGroup } from "../../ui/label-group.tsx";
import { range } from "../../lib/array/range.ts";
import { t } from "../../translations/t.ts";
import { getSharedPlanTitle, links } from "api";
import { Flex } from "../../ui/flex.tsx";
import { List } from "../../ui/list.tsx";
import { platform } from "../../lib/platform/platform.ts";
import { BooleanToggle } from "mobx-form-lite";
import { MainHeader } from "./main-header.tsx";
import { MyDeckRow } from "./my-deck-row.tsx";
import { ReviewFooter } from "./review-footer.tsx";
import { Button } from "../../ui/button.tsx";
import { RuEduVideoChoice } from "./ru-edu-video-choice.tsx";
import { userStore } from "../../store/user-store.ts";
import { PlusIcon } from "lucide-react";
import { NewsSection } from "../shared/news-section.tsx";
import { ChevronIcon } from "../../ui/chevron-icon.tsx";
import { WeekHeatmap } from "./week-heatmap.tsx";
import { usePullToRefresh } from "../../lib/react/use-pull-to-refresh.ts";
import { ProIcon } from "../../ui/pro-icon.tsx";

export function MainScreen() {
  usePullToRefresh();
  const [ruEduVideoToggle] = useState(() => new BooleanToggle(false));

  return (
    <div className="flex min-h-full flex-col gap-3">
      <RuEduVideoChoice toggle={ruEduVideoToggle} />
      <MainHeader />
      <WeekHeatmap />

      <Flex direction={"column"} gap={16}>
        <Flex direction={"column"} gap={6}>
          {deckListStore.myInfoQuery.isPending &&
            range(3).map((i) => <CardRowLoading key={i} />)}
          {deckListStore.myInfo &&
            deckListStore.myDeckItems.map((item) => (
              <MyDeckRow key={item.id} item={item} />
            ))}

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
                  {userStore.language === "ru" ? "обучающие видео" : "YouTube"}
                </span>

                {t("browser_no_personal_decks_end")}
              </div>
            </Hint>
          ) : null}

          {deckListStore.myInfo && !deckListStore.myDecks.length ? (
            <Button
              variant="outline"
              icon={<PlusIcon className="size-6" />}
              onClick={() => {
                platform.haptic("light");
                screenStore.push({ type: "deckForm" });
              }}
            >
              {t("new_deck")}
            </Button>
          ) : null}
        </Flex>

        {deckListStore.myInfo && (
          <>
            <NewsSection />

            {!userStore.isPaid ? (
              <LabelGroup title={t("profile_section")}>
                <List
                  items={[
                    {
                      text: getSharedPlanTitle("pro"),
                      icon: <ProIcon />,
                      right: (
                        <ChevronIcon direction="right" className="text-hint" />
                      ),
                      onClick: () => {
                        screenStore.push({ type: "plans", planType: "pro" });
                      },
                    },
                  ]}
                />
              </LabelGroup>
            ) : null}
          </>
        )}
      </Flex>
      <ReviewFooter />
    </div>
  );
}
