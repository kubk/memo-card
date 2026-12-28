import type { ReactNode } from "preact/compat";
import { useUserSettingsStore } from "./store/user-settings-store-context.tsx";
import { getRemindTime } from "../notifications/remind-time.ts";
import { useMainButton } from "../../lib/platform/use-main-button.ts";
import { useProgress } from "../../lib/platform/use-progress.tsx";
import { RadioSwitcher } from "../../ui/radio-switcher.tsx";
import { DropdownOrVault } from "../../ui/dropdown-or-vault.tsx";
import { RadioBoxEmpty } from "../../ui/radio-list/radio-box-empty.tsx";
import { RadioBoxFilled } from "../../ui/radio-list/radio-box-filled.tsx";
import { useBackButton } from "../../lib/platform/use-back-button.ts";
import { screenStore } from "../../store/screen-store.ts";
import { LabelGroup } from "../../ui/label-group.tsx";
import { t } from "../../translations/t.ts";
import { Screen } from "../shared/screen.tsx";
import { links, sharedProTitle } from "api";
import { List } from "../../ui/list.tsx";
import { TransparentIcon } from "../../ui/filled-icon.tsx";
import { platform } from "../../lib/platform/platform.ts";
import { BrowserPlatform } from "../../lib/platform/browser/browser-platform.ts";
import { userStore } from "../../store/user-store.ts";
import { ProIcon } from "../../ui/pro-icon.tsx";
import { ChevronIcon } from "../../ui/chevron-icon.tsx";
import { NewsSection } from "../shared/news-section.tsx";
import { assert } from "api";
import { languageSharedToHuman, languagesShared } from "api";
import {
  BellIcon,
  SnowflakeIcon,
  GaugeIcon,
  MicIcon,
  HeadsetIcon,
  ShieldIcon,
  LogOutIcon,
  LanguagesIcon,
  InfoIcon,
  TypeIcon,
} from "lucide-react";
import {
  type FontSize,
  fontSizes,
  fontSizeStore,
} from "../../lib/font-size/font-size-store.ts";

function getFontSizeLabel(fontSize: FontSize) {
  switch (fontSize) {
    case "normal":
      return t("font_size_normal");
    case "medium":
      return t("font_size_medium");
    case "large":
      return t("font_size_large");
  }
}

function RowValue({ children }: { children: ReactNode }) {
  return (
    <span className="flex items-center gap-0.5 text-hint">
      {children}
      <ChevronIcon direction="right" />
    </span>
  );
}

export function UserSettingsScreen() {
  const userSettingsStore = useUserSettingsStore();

  useMainButton(
    t("save"),
    () => userSettingsStore.submit(),
    () => userSettingsStore.isDirty,
  );

  useBackButton(() => {
    screenStore.back();
  });
  useProgress(() => userSettingsStore.userSettingsMutation.isPending);

  const { isSpeakingCardsEnabled, language } = userSettingsStore.form;
  const chevron = <ChevronIcon direction="right" className="text-hint" />;

  return (
    <Screen title={t("settings")}>
      <div className="flex flex-col gap-4">
        <LabelGroup description={t("proTitle")}>
          <List
            items={[
              {
                icon: <ProIcon />,
                text: sharedProTitle,
                right: chevron,
                onClick: () => {
                  screenStore.push({ type: "plans", planType: "pro" });
                },
              },
            ]}
          />
        </LabelGroup>

        <List
          items={[
            {
              icon: (
                <TransparentIcon
                  icon={<BellIcon className="size-6 text-link" />}
                />
              ),
              text: t("settings_notifications"),
              right: (
                <RowValue>
                  {userStore.user?.isRemindEnabled
                    ? getRemindTime(userStore.user.lastRemindedDate)
                    : t("off")}
                </RowValue>
              ),
              onClick: () => {
                screenStore.push({ type: "notifications" });
              },
            },
            {
              icon: (
                <TransparentIcon
                  icon={<GaugeIcon className="size-6 text-link" />}
                />
              ),
              text: t("daily_limit_title"),
              right: (
                <RowValue>
                  {userStore.user?.dailyCardLimit ?? t("off")}
                </RowValue>
              ),
              onClick: () => {
                screenStore.push({ type: "dailyCardLimit" });
              },
            },
            {
              icon: (
                <TransparentIcon
                  icon={<SnowflakeIcon className="size-6 text-link" />}
                />
              ),
              text: t("freeze_title"),
              right: chevron,
              onClick: () => {
                screenStore.push({ type: "freezeCards" });
              },
            },
          ]}
        />

        <LabelGroup description={t("card_speak_description")}>
          <List
            animateTap={false}
            items={[
              {
                icon: (
                  <TransparentIcon
                    icon={<MicIcon className="size-6 text-link" />}
                  />
                ),
                text: t("speaking_card"),
                right: (
                  <span className="relative top-0.75">
                    <RadioSwitcher
                      isOn={isSpeakingCardsEnabled.value}
                      onToggle={isSpeakingCardsEnabled.toggle}
                    />
                  </span>
                ),
              },
            ]}
          />
        </LabelGroup>

        <List
          items={[
            {
              icon: (
                <TransparentIcon
                  icon={<LanguagesIcon className="size-6 text-link" />}
                />
              ),
              text: t("settings_lang"),
              right: (
                <DropdownOrVault
                  trigger={
                    <RowValue>{languageSharedToHuman(language.value)}</RowValue>
                  }
                  triggerClassName="text-left text-base"
                  options={languagesShared.map((lang) => ({
                    icon:
                      language.value === lang ? (
                        <RadioBoxFilled />
                      ) : (
                        <RadioBoxEmpty />
                      ),
                    text: languageSharedToHuman(lang),
                    onClick: () => language.onChange(lang),
                  }))}
                />
              ),
            },
            {
              icon: (
                <TransparentIcon
                  icon={<TypeIcon className="size-6 text-link" />}
                />
              ),
              text: t("font_size"),
              right: (
                <DropdownOrVault
                  trigger={
                    <RowValue>
                      {getFontSizeLabel(fontSizeStore.fontSize)}
                    </RowValue>
                  }
                  triggerClassName="text-left text-base"
                  options={fontSizes.map((fontSize) => ({
                    icon:
                      fontSizeStore.fontSize === fontSize ? (
                        <RadioBoxFilled />
                      ) : (
                        <RadioBoxEmpty />
                      ),
                    text: getFontSizeLabel(fontSize),
                    onClick: () => fontSizeStore.setFontSize(fontSize),
                  }))}
                />
              ),
            },
          ]}
        />

        <NewsSection />

        <List
          items={[
            {
              icon: (
                <TransparentIcon
                  icon={<HeadsetIcon className="size-6 text-link" />}
                />
              ),
              text: t("settings_contact_support"),
              isLinkColor: true,
              onClick: () => {
                platform.openInternalLink(links.supportChat);
              },
            },
            {
              icon: (
                <TransparentIcon
                  icon={<ShieldIcon className="size-6 text-link" />}
                />
              ),
              text: t("privacy_policy"),
              right: chevron,
              onClick: () => {
                platform.openExternalLink(links.privacyPolicyPath);
              },
            },
            {
              icon: (
                <TransparentIcon
                  icon={<InfoIcon className="size-6 text-link" />}
                />
              ),
              text: t("about_title"),
              right: chevron,
              onClick: () => {
                screenStore.push({ type: "about" });
              },
            },
          ]}
        />

        {platform instanceof BrowserPlatform && (
          <List
            items={[
              {
                icon: (
                  <TransparentIcon
                    icon={<LogOutIcon className="size-6 text-link" />}
                  />
                ),
                text: t("logout"),
                onClick: () => {
                  assert(platform instanceof BrowserPlatform);
                  platform.logout();
                },
              },
            ]}
          />
        )}
      </div>
    </Screen>
  );
}
