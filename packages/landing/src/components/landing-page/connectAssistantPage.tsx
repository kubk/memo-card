import type { ReactNode } from "react";
import { LandingLanguage, links } from "api";
import { getSeoLinks, getShareMeta } from "@/shared/landingHead";
import { type AssistantPage, getLandingPath } from "@/shared/landingPaths";
import { getTranslation } from "@/shared/translations";
import { Footer, getFooterMarkdown } from "./footer";
import { Header } from "./header";

const en = (assistant: string) => ({
  metaDescription: `Create, improve and organize MemoCard flashcards from ${assistant}`,
  title: `Connect MemoCard to ${assistant}`,
  intro: `${assistant} creates, improves and organizes flashcards in your MemoCard library. Study them on the web or in Telegram`,
  usingAssistant: `Using ${assistant}?`,
  requirementsTitle: "Requirements",
  requirements: "A MemoCard account with MemoCard Pro",
  connectTitle: "Connect",
  connectSteps: [
    `Open the MemoCard plugin in ${assistant} and add it`,
    "Sign in with Telegram on the MemoCard page and allow access",
    `Ask ${assistant} to work with your cards`,
  ],
  openPlugin: `Open the ${assistant} plugin`,
  appHelp: "After you get Pro, the MemoCard app also helps you connect ChatGPT",
  capabilitiesTitle: `What ${assistant} can do`,
  capabilities: [
    "Create folders, decks and cards with examples",
    "Edit cards, decks and folders",
    "Move cards between decks while keeping their review history",
    "Delete cards, only when you explicitly ask",
  ],
  examplesTitle: "Example prompts",
  examples: [
    "Add a card “der Hund → the dog” to my German deck in MemoCard",
    "Create five Spanish restaurant flashcards in a new MemoCard deck",
    "Add example sentences to the cards in my Spanish deck",
    "Move the travel cards from my Spanish deck into a new deck",
  ],
  disconnectTitle: "Disconnect",
  disconnect: `You can disconnect MemoCard at any time in the ${assistant} settings`,
  privacyTitle: "Privacy",
  privacy: `MemoCard receives only what ${assistant} passes to the plugin`,
});

type AssistantTranslation = ReturnType<typeof en>;

const ru = (assistant: string): AssistantTranslation => ({
  metaDescription: `Создавайте, улучшайте и упорядочивайте карточки MemoCard через ${assistant}`,
  title: `Подключите MemoCard к ${assistant}`,
  intro: `${assistant} создаст, улучшит и упорядочит карточки в вашей библиотеке MemoCard. Учите их в браузере или в Telegram`,
  usingAssistant: `Пользуетесь ${assistant}?`,
  requirementsTitle: "Что нужно",
  requirements: "Аккаунт MemoCard с MemoCard Pro",
  connectTitle: "Подключение",
  connectSteps: [
    `Откройте плагин MemoCard в ${assistant} и добавьте его`,
    "Войдите через Telegram на странице MemoCard и разрешите доступ",
    `Попросите ${assistant} поработать с вашими карточками`,
  ],
  openPlugin: `Открыть плагин ${assistant}`,
  appHelp:
    "После оплаты Pro приложение MemoCard тоже поможет подключить ChatGPT",
  capabilitiesTitle: `Что умеет ${assistant}`,
  capabilities: [
    "Создавать папки, колоды и карточки с примерами",
    "Редактировать карточки, колоды и папки",
    "Переносить карточки между колодами с сохранением истории повторений",
    "Удалять карточки, только если вы явно попросите",
  ],
  examplesTitle: "Примеры запросов",
  examples: [
    "Добавь карточку «der Hund → собака» в мою немецкую колоду в MemoCard",
    "Создай пять карточек про ресторан на испанском в новой колоде MemoCard",
    "Добавь примеры предложений к карточкам в моей испанской колоде",
    "Перенеси карточки про путешествия из испанской колоды в новую колоду",
  ],
  disconnectTitle: "Отключение",
  disconnect: `Отключить MemoCard можно в любой момент в настройках ${assistant}`,
  privacyTitle: "Конфиденциальность",
  privacy: `MemoCard получает только то, что ${assistant} передаёт плагину`,
});

const es = (assistant: string): AssistantTranslation => ({
  metaDescription: `Crea, mejora y organiza tarjetas de MemoCard desde ${assistant}`,
  title: `Conecta MemoCard con ${assistant}`,
  intro: `${assistant} crea, mejora y organiza tarjetas en tu biblioteca de MemoCard. Estúdialas en la web o en Telegram`,
  usingAssistant: `¿Usas ${assistant}?`,
  requirementsTitle: "Requisitos",
  requirements: "Una cuenta de MemoCard con MemoCard Pro",
  connectTitle: "Conexión",
  connectSteps: [
    `Abre el plugin de MemoCard en ${assistant} y añádelo`,
    "Inicia sesión con Telegram en la página de MemoCard y permite el acceso",
    `Pide a ${assistant} que trabaje con tus tarjetas`,
  ],
  openPlugin: `Abrir el plugin de ${assistant}`,
  appHelp:
    "Cuando tengas Pro, la app MemoCard también te ayudará a conectar ChatGPT",
  capabilitiesTitle: `Qué puede hacer ${assistant}`,
  capabilities: [
    "Crear carpetas, mazos y tarjetas con ejemplos",
    "Editar tarjetas, mazos y carpetas",
    "Mover tarjetas entre mazos conservando su historial de repaso",
    "Eliminar tarjetas, solo cuando lo pidas explícitamente",
  ],
  examplesTitle: "Ejemplos de peticiones",
  examples: [
    "Añade una tarjeta «der Hund → el perro» a mi mazo de alemán en MemoCard",
    "Crea cinco tarjetas en español sobre el restaurante en un nuevo mazo de MemoCard",
    "Añade frases de ejemplo a las tarjetas de mi mazo de español",
    "Mueve las tarjetas de viaje de mi mazo de español a un nuevo mazo",
  ],
  disconnectTitle: "Desconexión",
  disconnect: `Puedes desconectar MemoCard en cualquier momento en los ajustes de ${assistant}`,
  privacyTitle: "Privacidad",
  privacy: `MemoCard recibe solo lo que ${assistant} envía al plugin`,
});

const ptBr = (assistant: string): AssistantTranslation => ({
  metaDescription: `Crie, melhore e organize cartões do MemoCard pelo ${assistant}`,
  title: `Conecte o MemoCard ao ${assistant}`,
  intro: `O ${assistant} cria, melhora e organiza cartões na sua biblioteca do MemoCard. Estude-os na web ou no Telegram`,
  usingAssistant: `Usa o ${assistant}?`,
  requirementsTitle: "Requisitos",
  requirements: "Uma conta do MemoCard com MemoCard Pro",
  connectTitle: "Conexão",
  connectSteps: [
    `Abra o plugin do MemoCard no ${assistant} e adicione-o`,
    "Entre com o Telegram na página do MemoCard e permita o acesso",
    `Peça ao ${assistant} para trabalhar com seus cartões`,
  ],
  openPlugin: `Abrir o plugin do ${assistant}`,
  appHelp:
    "Depois de assinar o Pro, o app MemoCard também ajuda você a conectar o ChatGPT",
  capabilitiesTitle: `O que o ${assistant} pode fazer`,
  capabilities: [
    "Criar pastas, baralhos e cartões com exemplos",
    "Editar cartões, baralhos e pastas",
    "Mover cartões entre baralhos mantendo o histórico de revisões",
    "Excluir cartões, somente quando você pedir explicitamente",
  ],
  examplesTitle: "Exemplos de pedidos",
  examples: [
    "Adicione um cartão «der Hund → o cachorro» ao meu baralho de alemão no MemoCard",
    "Crie cinco cartões de espanhol sobre restaurante em um novo baralho do MemoCard",
    "Adicione frases de exemplo aos cartões do meu baralho de espanhol",
    "Mova os cartões de viagem do meu baralho de espanhol para um novo baralho",
  ],
  disconnectTitle: "Desconexão",
  disconnect: `Você pode desconectar o MemoCard a qualquer momento nas configurações do ${assistant}`,
  privacyTitle: "Privacidade",
  privacy: `O MemoCard recebe apenas o que o ${assistant} envia ao plugin`,
});

const uk = (assistant: string): AssistantTranslation => ({
  metaDescription: `Створюйте, покращуйте та впорядковуйте картки MemoCard через ${assistant}`,
  title: `Підключіть MemoCard до ${assistant}`,
  intro: `${assistant} створить, покращить і впорядкує картки у вашій бібліотеці MemoCard. Вивчайте їх у браузері або в Telegram`,
  usingAssistant: `Користуєтеся ${assistant}?`,
  requirementsTitle: "Що потрібно",
  requirements: "Акаунт MemoCard з MemoCard Pro",
  connectTitle: "Підключення",
  connectSteps: [
    `Відкрийте плагін MemoCard у ${assistant} і додайте його`,
    "Увійдіть через Telegram на сторінці MemoCard і дозвольте доступ",
    `Попросіть ${assistant} попрацювати з вашими картками`,
  ],
  openPlugin: `Відкрити плагін ${assistant}`,
  appHelp:
    "Після оплати Pro застосунок MemoCard теж допоможе підключити ChatGPT",
  capabilitiesTitle: `Що вміє ${assistant}`,
  capabilities: [
    "Створювати папки, колоди та картки з прикладами",
    "Редагувати картки, колоди та папки",
    "Переносити картки між колодами зі збереженням історії повторень",
    "Видаляти картки, лише якщо ви явно попросите",
  ],
  examplesTitle: "Приклади запитів",
  examples: [
    "Додай картку «der Hund → собака» до моєї німецької колоди в MemoCard",
    "Створи п'ять карток про ресторан іспанською в новій колоді MemoCard",
    "Додай приклади речень до карток у моїй іспанській колоді",
    "Перенеси картки про подорожі з іспанської колоди в нову колоду",
  ],
  disconnectTitle: "Відключення",
  disconnect: `Відключити MemoCard можна будь-коли в налаштуваннях ${assistant}`,
  privacyTitle: "Конфіденційність",
  privacy: `MemoCard отримує лише те, що ${assistant} передає плагіну`,
});

const translations: Record<
  LandingLanguage,
  (assistant: string) => AssistantTranslation
> = {
  [LandingLanguage.en]: en,
  [LandingLanguage.ru]: ru,
  [LandingLanguage.es]: es,
  [LandingLanguage.ptBr]: ptBr,
  [LandingLanguage.uk]: uk,
};

const assistants: Record<
  AssistantPage,
  {
    name: string;
    pluginUrl: string;
    icon: string;
    iconClassName: string;
    otherPage: AssistantPage;
  }
> = {
  connectToChatGpt: {
    name: "ChatGPT",
    pluginUrl: links.chatGptPlugin,
    icon: "/img/pro/openai-blossom-white.svg",
    // The blossom file has wide empty margins around the logo
    iconClassName: "size-12 -m-3",
    otherPage: "connectToClaude",
  },
  connectToClaude: {
    name: "Claude",
    pluginUrl: links.claudePlugin,
    icon: "/img/pro/claude-white.svg",
    iconClassName: "size-6",
    otherPage: "connectToChatGpt",
  },
};

export function getConnectAssistantHead(
  language: LandingLanguage,
  page: AssistantPage,
) {
  const translation = translations[language](assistants[page].name);
  return {
    links: getSeoLinks(language, page),
    meta: [
      { title: translation.title },
      { name: "description", content: translation.metaDescription },
      ...getShareMeta({
        language,
        page,
        title: translation.title,
        description: translation.metaDescription,
      }),
    ],
  };
}

export function getConnectAssistantMarkdown(
  language: LandingLanguage,
  page: AssistantPage,
) {
  const { name, pluginUrl, otherPage } = assistants[page];
  const translation = translations[language](name);
  const otherTranslation = translations[language](assistants[otherPage].name);
  const bulletList = (items: string[]) =>
    items.map((item) => `- ${item}`).join("\n");

  return `# ${translation.title}

${translation.intro}

[${translation.openPlugin}](${pluginUrl})

${otherTranslation.usingAssistant} [${otherTranslation.title}](${links.landing}${getLandingPath(language, otherPage)})

## ${translation.requirementsTitle}

${translation.requirements}

## ${translation.connectTitle}

${translation.connectSteps.map((step, index) => `${index + 1}. ${step}`).join("\n")}
${page === "connectToChatGpt" ? `\n${translation.appHelp}\n` : ""}
## ${translation.capabilitiesTitle}

${bulletList(translation.capabilities)}

## ${translation.examplesTitle}

${bulletList(translation.examples)}

## ${translation.disconnectTitle}

${translation.disconnect}

## ${translation.privacyTitle}

${translation.privacy}

${getFooterMarkdown(language)}
`;
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="text-2xl font-bold mb-3">{title}</h2>
      {children}
    </section>
  );
}

export function ConnectAssistantPage({
  language,
  page,
}: {
  language: LandingLanguage;
  page: AssistantPage;
}) {
  const { name, pluginUrl, icon, iconClassName, otherPage } = assistants[page];
  const translation = translations[language](name);
  const otherTranslation = translations[language](assistants[otherPage].name);
  const landingTranslation = getTranslation(language);

  return (
    <div className="flex flex-col min-h-screen bg-white text-black">
      <Header language={language} page={page} />

      <main className="container mx-auto max-w-3xl px-4 pt-28 pb-16 text-lg">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          {translation.title}
        </h1>
        <p>{translation.intro}</p>
        <a
          href={pluginUrl}
          className="mt-6 inline-flex items-center gap-3 rounded-2xl bg-linear-to-r from-blue-500 to-blue-600 px-6 py-3 font-semibold text-white shadow-md transition duration-300 hover:from-blue-600 hover:to-blue-700"
        >
          <img src={icon} alt="" className={iconClassName} />
          {translation.openPlugin}
        </a>
        <p className="mt-4 text-base text-gray-600">
          {otherTranslation.usingAssistant}{" "}
          <a
            href={getLandingPath(language, otherPage)}
            className="text-blue-600 hover:underline"
          >
            {otherTranslation.title}
          </a>
        </p>

        <Section title={translation.requirementsTitle}>
          <p>{translation.requirements}</p>
        </Section>

        <Section title={translation.connectTitle}>
          <ol className="list-decimal pl-6 space-y-2">
            {translation.connectSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          {page === "connectToChatGpt" && (
            <p className="mt-3">{translation.appHelp}</p>
          )}
        </Section>

        <Section title={translation.capabilitiesTitle}>
          <ul className="list-disc pl-6 space-y-2">
            {translation.capabilities.map((capability) => (
              <li key={capability}>{capability}</li>
            ))}
          </ul>
        </Section>

        <Section title={translation.examplesTitle}>
          <ul className="list-disc pl-6 space-y-2">
            {translation.examples.map((example) => (
              <li key={example}>{example}</li>
            ))}
          </ul>
        </Section>

        <Section title={translation.disconnectTitle}>
          <p>{translation.disconnect}</p>
        </Section>

        <Section title={translation.privacyTitle}>
          <p>{translation.privacy}</p>
        </Section>
      </main>

      <Footer language={language} translation={landingTranslation} />
    </div>
  );
}
