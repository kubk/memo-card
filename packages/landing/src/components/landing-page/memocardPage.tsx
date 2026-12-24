import { Footer, getFooterMarkdown } from "./footer";
import { YoutubeTutorial } from "./youtubeTutorial";
import { getTranslation } from "@/shared/translations";
import { Header } from "./header";
import { FeatureCard } from "./featureCard";
import { getProPlanMarkdown, ProPlanSection } from "./proPlanSection";
import { TryActionButton } from "./tryActionButton";
import { renderHighlightedText } from "./renderHighlightedText";
import { demoPreviews } from "./demoPreviews";
import { LandingLanguage, links } from "api";

export function getMemoCardMarkdown(language: LandingLanguage) {
  const { hero, features } = getTranslation(language);
  const withoutHighlights = (text: string) => text.replace(/[[\]]/g, "");

  return `# ${withoutHighlights(hero.title)}

${hero.description1} ${withoutHighlights(hero.description2)}

- [${hero.tryBrowser}](${links.appBrowser})
- [${hero.tryTelegram}](${links.appTelegram})

## ${features.title}

${features.list
  .map((feature) => `- ${feature.title}: ${feature.description}`)
  .join("\n")}

${getProPlanMarkdown(language)}

${getFooterMarkdown(language)}
`;
}

export function MemoCardPage(props: { language: LandingLanguage }) {
  const { language } = props;
  const translation = getTranslation(language);
  const videoId = language === "ru" ? "GPkoonk1LwI" : "nU1QG5KCh44";

  return (
    <div className="flex flex-col min-h-screen bg-white text-black">
      <Header language={language} page="home" />

      <main className="flex flex-col">
        <section className="pt-16 md:pt-24 text-center">
          <div className="container mx-auto px-4 max-w-(--breakpoint-lg) lg:max-w-5xl xl:max-w-6xl">
            <h1 className={"text-5xl md:text-7xl font-bold mb-4 mt-[24px]"}>
              {renderHighlightedText(translation.hero.title)}
            </h1>
            <p className="text-lg max-w-2xl mx-auto mb-6">
              {translation.hero.description1}{" "}
              {renderHighlightedText(
                translation.hero.description2,
                "font-semibold",
              )}
            </p>
            <div className={"my-10"}>
              <TryActionButton translation={translation} />
            </div>
          </div>
        </section>

        <section className="md:mt-2 flex justify-center flex-col md:flex-row gap-12 px-4 md:p-0">
          <div>
            <YoutubeTutorial videoId={videoId} />
          </div>
        </section>

        <section className="mt-4 md:mt-8 bg-white">
          <div className="container mx-auto px-4 max-w-(--breakpoint-lg) lg:max-w-5xl xl:max-w-6xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {translation.features.list.map((feature, index) => (
                <FeatureCard
                  key={index}
                  title={feature.title}
                  description={feature.description}
                  imageSrc={demoPreviews[index]}
                  imageAlt={"Preview " + feature.title}
                />
              ))}
            </div>
          </div>
        </section>

        <ProPlanSection language={language} />
      </main>

      <Footer language={language} translation={translation} />
    </div>
  );
}
