import { Screen } from "../shared/screen.tsx";
import { useBackButton } from "../../lib/platform/use-back-button.ts";
import { screenStore } from "../../store/screen-store.ts";
import { platform } from "../../lib/platform/platform.ts";
import { landingLanguages, links } from "api";
import { t } from "../../translations/t.ts";
import { userStore } from "../../store/user-store.ts";
import { CodeIcon, GlobeIcon, MailIcon } from "lucide-react";
import { List } from "../../ui/list.tsx";
import { TransparentIcon } from "../../ui/filled-icon.tsx";
import { ChevronIcon } from "../../ui/chevron-icon.tsx";
import { copyToClipboard } from "../../lib/copy-to-clipboard/copy-to-clipboard.ts";
import { notifySuccess } from "../shared/snackbar/snackbar.tsx";

export function AboutScreen() {
  useBackButton(() => {
    screenStore.back();
  });

  const chevron = <ChevronIcon direction="right" className="text-hint" />;

  return (
    <Screen title={t("about_title")}>
      <div className="space-y-4 text-base leading-relaxed">
        <p>{t("about_paragraph_1")}</p>
        <p>{t("about_paragraph_2")}</p>
        <p>{t("about_paragraph_3")}</p>
        <p>{t("about_paragraph_4")}</p>

        <div className="mt-6">
          <List
            items={[
              {
                icon: (
                  <TransparentIcon
                    icon={<GlobeIcon className="size-6 text-link" />}
                  />
                ),
                text: t("about_visit_website"),
                right: chevron,
                onClick: () => {
                  let link = links.landing;
                  if (
                    landingLanguages.some(
                      (language) => language === userStore.language,
                    )
                  ) {
                    link += `/${userStore.language}`;
                  }
                  platform.openExternalLink(link);
                },
              },
              {
                icon: (
                  <TransparentIcon
                    icon={<CodeIcon className="size-6 text-link" />}
                  />
                ),
                text: t("about_github_frontend"),
                right: chevron,
                onClick: () => {
                  platform.openExternalLink(links.github);
                },
              },
              {
                icon: (
                  <TransparentIcon
                    icon={<MailIcon className="size-6 text-link" />}
                  />
                ),
                text: links.supportEmail,
                right: chevron,
                onClick: () => {
                  copyToClipboard(links.supportEmail);
                  notifySuccess(t("copied"));
                },
              },
            ]}
          />
        </div>
      </div>
    </Screen>
  );
}
