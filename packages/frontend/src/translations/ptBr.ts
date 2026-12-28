import { selectPluralForm, type PlanDuration } from "api";
import { random } from "../lib/array/random.ts";
import type { ReviewInterval } from "../screens/deck-review/format-interval.ts";
import { encouragingMessages } from "./encouraging-messages/ptBr.ts";

export const ptBr = {
  encouraging_message: () => random(encouragingMessages),
  days_count: ({ days }: { days: number }) => {
    return days === 1 ? "1 dia" : `${days} dias`;
  },
  leaderboard_review_label: ({ count }: { count: number }) => {
    return selectPluralForm("pt-br", count, {
      one: "revisão",
      other: "revisões",
    });
  },
  study_new_cards_label: ({ count }: { count: number }) => {
    return count === 1
      ? `Estudar ${count} novo cartão`
      : `Estudar ${count} novos cartões`;
  },
  review_cards_label: ({ count }: { count: number }) => {
    return selectPluralForm("pt-br", count, {
      one: `Revisar ${count} carta`,
      other: `Revisar ${count} cartas`,
    });
  },
  frozen_cards_count: ({ cards }: { cards: number }) => {
    return selectPluralForm("pt-br", cards, {
      one: `${cards} cartão foi congelado`,
      other: `${cards} foram congelados`,
    });
  },
  new_cards_count: ({ count }: { count: number }) => {
    return selectPluralForm("pt-br", count, {
      one: `${count} novo cartão`,
      other: `${count} novos cartões`,
    });
  },
  review_again_interval: "<10 min",
  review_interval: ({ value, unit }: ReviewInterval) => {
    const units = {
      minute: "min",
      hour: "h",
      day: "d",
      week: "sem",
      month: "mês",
      year: "a",
    };
    return `${value} ${units[unit]}`;
  },
  pro_duration: ({ duration }: { duration: PlanDuration }) => {
    const labels = {
      1: "1 mês",
      6: "6 meses",
      12: "1 ano",
    };
    return labels[duration];
  },
  discount_label: ({ discount }: { discount: string }) => {
    return `Desconto ${discount}`;
  },
  navigation_catalog: "Catálogo",
  leaderboard: "Classificação",
  leaderboard_this_week: "Esta semana",
  leaderboard_top_ten: "Top 10",
  leaderboard_your_position: "Sua posição",
  leaderboard_rank_label: "posição",
  leaderboard_statistics: "Estatísticas",
  leaderboard_statistics_empty: "Ainda não há resultados",
  leaderboard_empty: "Ainda não há revisões esta semana",
  review_custom: "Selecionar baralhos",
  custom_new_cards: "Novas cartas",
  custom_due_cards: "Cartas para revisar",
  review_card_type: "Tipo de carta",
  settings_lang: "Idioma",
  font_size: "Tamanho do texto",
  font_size_normal: "Normal",
  font_size_medium: "Médio",
  font_size_large: "Grande",
  copied: "Copiado",
  copy_code: "Copiar código",
  html_column: "Coluna",
  html_row: "Linha",
  logout: "Sair",
  browser_no_personal_decks_start: "Você ainda não tem baralhos pessoais",
  browser_no_personal_decks_end: ". Boa sorte! 😊",
  browser_no_personal_decks_link: "Aprenda como usar o MemoCard em ",
  error_contact_support:
    "Ocorreu um erro. Por favor, entre em contato com o suporte para que possamos ajudar.",
  deck_not_found: "Não encontramos",
  deck_was_deleted: "Este baralho foi excluído pelo autor",
  think_error_contact_support:
    "Se você acha que isso é um erro, entre em contato com o suporte",
  upgrade_pro: "Comprar Pro",
  upgrade: "Melhorar plano",
  login_google: "Entrar com Google",
  login_telegram: "Entrar com Telegram",
  login_telegram_failed:
    "Não foi possível entrar com Telegram — tente novamente",
  youtube_channel: "Canal do YouTube",
  confirm_ok: "Confirmar",
  confirm_cancel: "Cancelar",
  error: "Erro",
  user_settings_updated: "Configurações atualizadas",
  error_solving: "Estamos resolvendo o problema",
  error_network: "Verifique sua conexão com a internet e tente novamente",
  folder_form_no_decks: "Não há baralhos na pasta",
  card_next: "Próxima",
  card_previous: "Anterior",
  yes_no: "Lembrar",
  card_answer_type: "Tipo de cartão",
  answer_type_explanation_choice: `Um cartão com opções de resposta`,
  answer_type_explanation_remember: "Você avalia o quanto se lembra do cartão",
  answer_type_choice: "Escolha",
  profile_section: "Perfil",
  folder_form_quit_card_confirm: "Sair sem salvar a pasta?",
  read_more: "Leia mais",
  review_idk: "Não sei",
  review_again: "De novo",
  review_hard: "Difícil",
  review_good: "Bom",
  review_easy: "Fácil",
  user_stats_empty_text: "Estude mais cartões para ver os dados",
  hide_card_forever: "Ocultar para sempre",
  mute_cards: "Silenciar som",
  unmute_cards: "Ativar som",
  hide_card_forever_confirm_title:
    "Tem certeza de que deseja ocultar este cartão para sempre? Você nunca mais o verá",
  next: "Próximo",
  payment_tos_and_pp_agree: "Ao comprar, você concorda com os ",
  payment_title: "Pagamento",
  payment_until_date: "Até [date]",
  payment_renews_on: "Renova em [date]",
  payment_cancel_subscription: "Cancelar assinatura",
  payment_cancel_subscription_confirm: "Cancelar assinatura?",
  payment_cancel_subscription_error: "Não foi possível cancelar a assinatura",
  payment_pp: "Política de Privacidade",
  privacy_policy: "Política de Privacidade",
  payment_tos: "Termos de Serviço",
  payment_and: " e ",
  payment_choose_duration: "Escolha a duração",
  payment_method_stars: "Estrelas do Telegram",
  payment_choose_subscription: "Assinatura",
  payment_choose_method: "Método de pagamento",
  payment_method_usd: "Cartão de crédito",
  wysiwyg_bold: "Negrito",
  wysiwyg_clear_formatting: "Limpar formatação",
  wysiwyg_text_color: "Cor do texto",
  repeat_cards_anyway: `Repetir mesmo assim`,
  wysiwyg_italic: "Itálico",
  wysiwyg_big_header: "Cabeçalho grande",
  wysiwyg_undo: "Desfazer",
  formatting: "Formatação",
  validation_answer_at_least_one_correct:
    "Selecione pelo menos uma resposta correta",
  add_answer: "Adicionar resposta",
  answer_text: "Texto da resposta",
  review_correct_label: "Correto",
  review_wrong_label: "Incorreto",
  validation_at_least_one_answer_required:
    "Pelo menos uma resposta deve ser fornecida",
  validation_at_least_one_deck: "Por favor, selecione pelo menos 1 baralho",
  card_preview: "Visualização",
  more: "Mais",
  review_folder: "Revisar pasta",
  deck: "Baralho",
  folder: "Pasta",
  new_deck: "Novo baralho",
  new_folder: "Nova pasta",
  no_decks_to_add: "Não há mais baralhos para adicionar",
  add_deck_to_folder: "Adicionar baralho à pasta",
  decks_in_other_folders: "Baralhos em outras pastas",
  edit_folder: "Editar pasta",
  decks: "Baralhos",
  my_decks: "Meus baralhos",
  show_all_decks: "Mostrar todos",
  hide_all_decks: "Ocultar",
  select_all: "Selecionar tudo",
  deselect_all: "Desselecionar tudo",
  select: "Selecionar",
  selected: "Selecionado",
  deck_form_remove_card_confirm: "Tem certeza de que deseja remover o cartão?",
  deck_form_remove_cards_confirm:
    "Tem certeza de que deseja remover todos os cartões selecionados?",
  add: "Adicionar",
  edit_deck: "Editar",
  edit_card: "Editar",
  edit: "Editar",
  view: "Visualizar",
  view_more: ({ count }: { count: number }) => `Ver mais (${count})`,
  all_decks_reviewed: `Ótimo trabalho! 🌟 Você já revisou todos os baralhos por enquanto. Volte posteriormente para mais.`,
  news_and_updates: "Notícias e atualizações",
  telegram_channel: "Canal do Telegram",
  settings: "Configurações",
  deck_has_been_added: "Este baralho está na sua lista",
  deck_catalog: "Catálogo de Baralhos",
  translated_to: "Traduzido para",
  any_language: "Qualquer idioma",
  category: "Categoria",
  any_category: "Qualquer",
  deck_search_not_found: "Nenhum baralho encontrado",
  card_search_not_found: "Nenhum cartão encontrado",
  deck_search_not_found_description:
    "Tente atualizar os filtros para ver mais baralhos",
  category_English: "Inglês",
  category_Other: "Outro",
  category_Thai: "Tailandês",
  category_Geography: "Geografia",
  category_History: "História",
  category_Chemistry: "Química",
  category_Spanish: "Espanhol",
  category_French: "Francês",
  save: "Salvar",
  add_card: "Adicionar cartão",
  add_card_short: "Cartão",
  card_front_title: "Lado da frente",
  card_back_title: "Lado de trás",
  card_front_side_hint: "A pergunta ou indicação",
  card_back_side_hint: "A resposta que você precisa fornecer",
  card_field_example_title: "Explanação",
  card_field_example_hint: "Informação adicional opcional",
  cards: "Cartões",
  search_card: "Buscar cartão",
  card_sort_by_date: "Data",
  card_sort_by_front: "Frente",
  card_sort_by_back: "Verso",
  sort_by: "Ordenar por",
  title: "Título",
  description: "Descrição",
  speaking_cards_enable: "Ativar a voz",
  voice_language: "Idioma da voz",
  speak_front_after_answer: "Voz após a resposta",
  show_example: "Mostrar um exemplo",
  speaking_card: "Voz",
  card_voice_recording: "Gravação de áudio",
  card_voiceover_deck_hint:
    "Configure o idioma da voz em [link:configurações do baralho]",
  card_speak_side: "Lado do cartão",
  card_speak_side_hint: "O lado escolhido será pronunciado automaticamente",
  front: "Frente",
  back: "Verso",
  card_speak_description:
    "Reproduzir áudio falado para cada flashcard para ouvir a pronúncia.",
  review_deck_finished: `Parabéns! Você terminou este baralho por enquanto. 🎉`,
  review_all_cards: `Você revisou todos os cartões para hoje 🎉`,
  review_finished_want_more: "Quer mais? Você tem",
  review_finished_to_review: "para estudar",
  review_deck: "Revisar baralho",
  add_to_collection: "Adicionar à sua coleção",
  make_copy: "Fazer uma cópia",
  copy_item_title: "Fazer uma cópia?",
  copy_item_public:
    "Este é um baralho público que outras pessoas usam. Faremos uma cópia para você",
  copy_item_original:
    "O original será removido da sua coleção, seu progresso de revisão será mantido",
  cards_to_repeat: "Para repetir",
  cards_new: "Novos cartões",
  cards_total: ({ count }: { count: number }) => `Total de cartões: ${count}`,
  delete_item_title_deck: "Excluir este baralho?",
  delete_item_remove_for_others_deck: "Remover para todos os usuários",
  delete_item_title_folder: "Excluir esta pasta?",
  delete_item_description_folder: "Esta pasta será removida da sua coleção",
  delete_item_remove_for_others_folder: "Remover para todos os usuários",
  delete: "Deletar",
  no_cards_to_review_in_folder:
    "Ótimo trabalho! 🌟 Você já revisou todos os cartões nesta pasta por enquanto. Volte posteriormente para mais.",
  no_cards_to_review_in_deck: `Ótimo trabalho! 🌟 Você já revisou todos os cartões neste baralho por enquanto. Volte posteriormente para mais.`,
  review_show_answer: "Mostrar resposta",
  share: "Compartilhar",
  share_link: "Link",
  share_preparing: "Preparando mensagem",
  warning_telegram_outdated_title: "Seu Telegram está desatualizado",
  warning_telegram_outdated_description:
    "Por favor, atualize seu Telegram para garantir o funcionamento estável deste aplicativo.",
  settings_notifications: "Notificações",
  settings_review_notifications_hint:
    "Lembretes diários ajudam você a lembrar de repetir os cartões",
  validation_deck_title: "O título do baralho é obrigatório",
  deck_form_quit_card_confirm: "Sair sem salvar o cartão?",
  deck_form_quit_deck_confirm: "Sair sem salvar o baralho?",
  deck_category: "Categoria do baralho",
  validation_required: "Este campo é obrigatório",
  settings_contact_support: "Suporte no Telegram",
  share_link_copied: "O link foi copiado para a área de transferência",
  go_back: "Voltar",
  user_stats_page: "Minha Estatística",
  user_stats_daily_page: "Revisões por dia",
  user_stats_card_reviews: "Revisões de cartões",
  user_stats_today: "Hoje",
  user_stats_7d: "7 d",
  user_stats_30d: "30 d",
  user_stats_memory: "Cartões",
  user_stats_to_review: "Para revisar",
  user_stats_remembered_cards: "Memorizados",
  user_stats_all_cards: "Todos",
  user_stats_streaks: "Sequências",
  user_stats_current_streak: "Sequência atual",
  user_stats_best_streak: "Melhor sequência",
  user_stats_see_all: "Ver tudo",
  user_stats_repeats: "Revisões",
  freeze_title: "Congelar cartões",
  freeze_come_back: "Os cartões voltam",
  freeze_tomorrow: "Amanhã",
  freeze_in_days: ({ days }: { days: number }) => `Em ${days} dias`,
  freeze_in_a_week: "Em uma semana",
  freeze_pick_date: "Escolher data",
  freeze_description:
    "Precisa de uma pausa? Pause as revisões e os lembretes até você voltar",
  freeze_confirm: ({ date }: { date: string }) =>
    `Congelar até ${date}? Não é possível desfazer`,
  validate_positive: "Por favor, insira um número positivo",
  daily_limit_title: "Limite diário",
  off: "Desligado",
  daily_limit_cards_per_day: "Cartões por dia",
  daily_limit_none: "Sem limite",
  daily_limit_cards: ({ count }: { count: number }) =>
    selectPluralForm("pt-br", count, {
      one: `${count} cartão`,
      other: `${count} cartões`,
    }),
  daily_limit_custom: "Personalizado",
  daily_limit_description:
    "Estude um número fixo de cartões por dia. Os demais ficarão ocultos",
  daily_limit_reached_title: "Você atingiu o limite de hoje 🎉",
  daily_limit_reached_message:
    "Ótimo trabalho! Descanse, os outros cartões vão esperar até amanhã",

  // Global Search
  global_search_placeholder: "Buscar baralhos, pastas, cartões",
  global_search_no_results: "Nenhum resultado encontrado",
  global_search_start_typing:
    "Comece a digitar para buscar baralhos, pastas e cartões",
  global_search_tabs_decks: "Baralhos",
  global_search_tabs_folders: "Pastas",
  global_search_context_deck: "Baralho",

  // About page
  about_title: "Sobre",
  about_paragraph_1:
    "O MemoCard foi criado para tornar a revisão de cartões simples e prática.",
  about_paragraph_2:
    "Durante o concurso de miniapps do Telegram, decidi criar o aplicativo de cartões com o qual sempre sonhei. Com o mínimo de configurações, lembretes inteligentes e uma interface limpa.",
  about_paragraph_3:
    "O aplicativo usa um algoritmo de repetição espaçada com base científica, fundamentado na curva do esquecimento de Ebbinghaus. Isso ajuda a memorizar idiomas, fatos ou qualquer informação de forma eficaz, mostrando os cartões exatamente quando é preciso revisá-los.",
  about_paragraph_4:
    "O MemoCard ganhou um prêmio no concurso. Hoje, milhares de pessoas o usam para aprender e memorizar melhor.",
  about_visit_website: "Visitar site",
  about_github_frontend: "Repositório do GitHub do frontend",

  // Wysiwyg Help
  wysiwyg_help_title: "Guia de formatação de texto",
  wysiwyg_help_step1: "Destaque o texto que você quer alterar",
  wysiwyg_help_step2: "Pressione qualquer botão da barra de ferramentas",
  wysiwyg_help_bold: "Texto em negrito",
  wysiwyg_help_italic: "Texto em itálico",
  wysiwyg_help_color: "Alterar cor do texto",
  wysiwyg_help_heading: "Tornar o texto maior (cabeçalho)",
  wysiwyg_help_table: "Inserir uma tabela",
  wysiwyg_help_clear: "Remover toda a formatação",
  wysiwyg_help_undo: "Desfazer última ação",

  card_created: "Cartão criado",

  // Move card to deck
  move_card_to_deck_title: "Mover",
  move_card_without_folder: "Sem pasta",
  move_card_open_deck: "Abrir baralho",

  // Image related
  image: "Imagem",

  // Anki import
  anki_import_entry_button: "Importar do Anki",
  anki_import_main_button: "Enviar arquivo .apkg",
  anki_import_heading: "Importar baralho do Anki",
  anki_import_step_1_title: "Passo 1",
  anki_import_step_1:
    "Abra o Anki e clique no [link:ícone de engrenagem] ao lado do baralho",
  anki_import_step_2_title: "Passo 2",
  anki_import_step_2: "Clique em [link:Exportar]",
  anki_import_step_3_title: "Passo 3",
  anki_import_step_3: "Escolha o formato .apkg e clique em [link:Exportar]",
  anki_import_screenshot_gear_alt:
    "Lista de baralhos do Anki com o ícone de engrenagem ao lado de um baralho",
  anki_import_screenshot_export_menu_alt:
    "Menu de opções do baralho do Anki com Exportar selecionado",
  anki_import_screenshot_export_dialog_alt:
    "Diálogo de exportação do Anki com opções de exportação do pacote",
  anki_import_invalid_file: "Escolha um arquivo .apkg",
  anki_import_success: "Baralho do Anki importado",

  // Skip card
  undo_last_answer: "Desfazer a última resposta",
  skip_card_for_now: "Pular por agora",
  skip_card_confirm:
    "Pular este cartão? Ele ficará oculto até a próxima revisão",
  review_skipped: "Pulado",

  // MCP / ChatGPT
  benefitCreateTitle: "Crie baralhos completos",
  benefitCreateDescription: "Pastas, baralhos e cartões em 1 solicitação",
  benefitImproveTitle: "Melhore seus cartões",
  benefitImproveDescription:
    "A IA ajusta os textos, adiciona exemplos e completa o vocabulário que falta",
  benefitManageTitle: "Gerencie toda a sua biblioteca",
  benefitManageDescription:
    "A IA organiza rapidamente os cartões em baralhos e pastas",
  benefitTranscriptionTitle: "Adicione transcrições fonéticas",
  benefitTranscriptionDescription: "A IA adicionará a pronúncia correta",
  proTitle: "Gerencie o MemoCard com ChatGPT",
  proDescription: "Crie, edite e melhore seus baralhos com ChatGPT",
  proBenefitsTitle: "Menos rotina, mais aprendizado",
  proInputPlaceholder: "Pergunte ao ChatGPT",
  proShowExampleTitle: "Mostrar exemplo",
  proNewChatTitle: "Novo chat",
  proMoreTitle: "Mais",
  proAddTitle: "Adicionar",
  proVoiceInputTitle: "Entrada de voz",
  proVoiceModeTitle: "Iniciar modo de voz",
  proCreatePrompt: "Crie 20 cartões com vocabulário em inglês sobre viagens",
  proCreateResponse: "Pronto — adicionei 20 cartões novos",
  proCreateDetail: "Seu baralho «Inglês · Viagens» agora tem 148 cartões",
  proReviewPrompt:
    "Revise meu baralho «Família» e adicione as palavras que estão faltando",
  proReviewResponse: "Encontrei 6 palavras que faltavam e as adicionei",
  proReviewDetail: "Seu baralho «Família» agora tem 12 cartões",
  proOrganizePrompt: "Organize meus baralhos de idiomas em pastas",
  proOrganizeResponse: "Pronto — organizei tudo em 3 pastas",
  proOrganizeDetail: "Todos os cartões mantiveram o histórico de revisão",
  introTitle: "Conecte o ChatGPT ao MemoCard",
  introDescription:
    "O ChatGPT vai criar baralhos, adicionar exemplos e corrigir seus cartões",
  openChatGpt: "Abrir o ChatGPT",
  tryAgentTitle: "Pergunte ao ChatGPT",
  decksCountPrompt: "Quantos baralhos tenho no MemoCard?",
  createCardsPrompt: "Gerar 10 cartões com capitais do mundo no MemoCard",
  configuredTitle: "O ChatGPT está conectado",
} as const;
