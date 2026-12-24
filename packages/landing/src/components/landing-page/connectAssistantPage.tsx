import type { ReactNode } from "react";
import { LandingLanguage, links } from "api";
import { getSeoLinks, getShareMeta } from "@/shared/landingHead";
import type { AssistantPage } from "@/shared/landingPaths";
import { getTranslation } from "@/shared/translations";
import { Footer } from "./footer";
import { Header } from "./header";

const en = (assistant: string) => ({
  metaDescription: `Create, find, improve and organize MemoCard flashcards from ${assistant}`,
  title: `Connect MemoCard to ${assistant}`,
  intro: `Ask ${assistant} to create, find, improve and organize flashcards in your MemoCard library, then study them in MemoCard on the web or in Telegram`,
  requirementsTitle: "Requirements",
  requirements:
    "A MemoCard account with MemoCard Pro. You sign in with Telegram",
  connectTitle: "Connect",
  connectSteps: [
    `Open the MemoCard plugin in ${assistant} and add it`,
    "Sign in with Telegram on the MemoCard page and allow access",
    `Ask ${assistant} to work with your cards`,
  ],
  openPlugin: "Open the MemoCard plugin",
  appHelp: "After you get Pro, the MemoCard app also helps you connect ChatGPT",
  capabilitiesTitle: `What ${assistant} can do`,
  capabilities: [
    "Find your folders, decks and cards",
    "Create folders, decks and cards with examples",
    "Edit cards, decks and folders",
    "Move cards between decks while keeping their review history",
    "Delete cards, only when you explicitly ask",
  ],
  studying: "Studying and review scheduling stay in the MemoCard app",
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
  metaDescription: `Создавайте, находите, улучшайте и упорядочивайте карточки MemoCard через ${assistant}`,
  title: `Подключите MemoCard к ${assistant}`,
  intro: `Просите ${assistant} создавать, находить, улучшать и упорядочивать карточки в вашей библиотеке MemoCard, а учите их в MemoCard в браузере или в Telegram`,
  requirementsTitle: "Что нужно",
  requirements: "Аккаунт MemoCard с MemoCard Pro. Вход через Telegram",
  connectTitle: "Подключение",
  connectSteps: [
    `Откройте плагин MemoCard в ${assistant} и добавьте его`,
    "Войдите через Telegram на странице MemoCard и разрешите доступ",
    `Попросите ${assistant} поработать с вашими карточками`,
  ],
  openPlugin: "Открыть плагин MemoCard",
  appHelp:
    "После оплаты Pro приложение MemoCard тоже поможет подключить ChatGPT",
  capabilitiesTitle: `Что умеет ${assistant}`,
  capabilities: [
    "Находить ваши папки, колоды и карточки",
    "Создавать папки, колоды и карточки с примерами",
    "Редактировать карточки, колоды и папки",
    "Переносить карточки между колодами с сохранением истории повторений",
    "Удалять карточки, только если вы явно попросите",
  ],
  studying: "Изучение и расписание повторений остаются в приложении MemoCard",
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
  metaDescription: `Crea, busca, mejora y organiza tarjetas de MemoCard desde ${assistant}`,
  title: `Conecta MemoCard con ${assistant}`,
  intro: `Pide a ${assistant} que cree, busque, mejore y organice tarjetas en tu biblioteca de MemoCard, y estúdialas en MemoCard en la web o en Telegram`,
  requirementsTitle: "Requisitos",
  requirements:
    "Una cuenta de MemoCard con MemoCard Pro. Inicias sesión con Telegram",
  connectTitle: "Conexión",
  connectSteps: [
    `Abre el plugin de MemoCard en ${assistant} y añádelo`,
    "Inicia sesión con Telegram en la página de MemoCard y permite el acceso",
    `Pide a ${assistant} que trabaje con tus tarjetas`,
  ],
  openPlugin: "Abrir el plugin de MemoCard",
  appHelp:
    "Cuando tengas Pro, la app MemoCard también te ayudará a conectar ChatGPT",
  capabilitiesTitle: `Qué puede hacer ${assistant}`,
  capabilities: [
    "Buscar tus carpetas, mazos y tarjetas",
    "Crear carpetas, mazos y tarjetas con ejemplos",
    "Editar tarjetas, mazos y carpetas",
    "Mover tarjetas entre mazos conservando su historial de repaso",
    "Eliminar tarjetas, solo cuando lo pidas explícitamente",
  ],
  studying: "El estudio y la programación de repasos siguen en la app MemoCard",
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
  metaDescription: `Crie, encontre, melhore e organize cartões do MemoCard pelo ${assistant}`,
  title: `Conecte o MemoCard ao ${assistant}`,
  intro: `Peça ao ${assistant} para criar, encontrar, melhorar e organizar cartões na sua biblioteca do MemoCard e estude-os no MemoCard na web ou no Telegram`,
  requirementsTitle: "Requisitos",
  requirements:
    "Uma conta do MemoCard com MemoCard Pro. O login é pelo Telegram",
  connectTitle: "Conexão",
  connectSteps: [
    `Abra o plugin do MemoCard no ${assistant} e adicione-o`,
    "Entre com o Telegram na página do MemoCard e permita o acesso",
    `Peça ao ${assistant} para trabalhar com seus cartões`,
  ],
  openPlugin: "Abrir o plugin do MemoCard",
  appHelp:
    "Depois de assinar o Pro, o app MemoCard também ajuda você a conectar o ChatGPT",
  capabilitiesTitle: `O que o ${assistant} pode fazer`,
  capabilities: [
    "Encontrar suas pastas, baralhos e cartões",
    "Criar pastas, baralhos e cartões com exemplos",
    "Editar cartões, baralhos e pastas",
    "Mover cartões entre baralhos mantendo o histórico de revisões",
    "Excluir cartões, somente quando você pedir explicitamente",
  ],
  studying: "Os estudos e o agendamento de revisões continuam no app MemoCard",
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
  metaDescription: `Створюйте, знаходьте, покращуйте та впорядковуйте картки MemoCard через ${assistant}`,
  title: `Підключіть MemoCard до ${assistant}`,
  intro: `Просіть ${assistant} створювати, знаходити, покращувати та впорядковувати картки у вашій бібліотеці MemoCard, а вивчайте їх у MemoCard у браузері або в Telegram`,
  requirementsTitle: "Що потрібно",
  requirements: "Акаунт MemoCard з MemoCard Pro. Вхід через Telegram",
  connectTitle: "Підключення",
  connectSteps: [
    `Відкрийте плагін MemoCard у ${assistant} і додайте його`,
    "Увійдіть через Telegram на сторінці MemoCard і дозвольте доступ",
    `Попросіть ${assistant} попрацювати з вашими картками`,
  ],
  openPlugin: "Відкрити плагін MemoCard",
  appHelp:
    "Після оплати Pro застосунок MemoCard теж допоможе підключити ChatGPT",
  capabilitiesTitle: `Що вміє ${assistant}`,
  capabilities: [
    "Знаходити ваші папки, колоди та картки",
    "Створювати папки, колоди та картки з прикладами",
    "Редагувати картки, колоди та папки",
    "Переносити картки між колодами зі збереженням історії повторень",
    "Видаляти картки, лише якщо ви явно попросите",
  ],
  studying: "Навчання та розклад повторень залишаються в застосунку MemoCard",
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

const assistants: Record<AssistantPage, { name: string; pluginUrl: string }> = {
  connectToChatGpt: { name: "ChatGPT", pluginUrl: links.chatGptPlugin },
  connectToClaude: { name: "Claude", pluginUrl: links.claudePlugin },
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
  const { name, pluginUrl } = assistants[page];
  const translation = translations[language](name);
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
          className="mt-6 inline-flex rounded-2xl bg-linear-to-r from-blue-500 to-blue-600 px-6 py-3 font-semibold text-white shadow-md transition duration-300 hover:from-blue-600 hover:to-blue-700"
        >
          {translation.openPlugin}
        </a>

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
          <p className="mt-3">{translation.studying}</p>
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
