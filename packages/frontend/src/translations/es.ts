import { selectPluralForm, type PlanDuration } from "api";
import { random } from "../lib/array/random.ts";
import type { ReviewInterval } from "../screens/deck-review/format-interval.ts";
import { encouragingMessages } from "./encouraging-messages/es.ts";

export const es = {
  encouraging_message: () => random(encouragingMessages),
  days_count: ({ days }: { days: number }) => {
    return `${days} ${selectPluralForm("es", days, {
      one: "día",
      other: "días",
    })}`;
  },
  leaderboard_review_label: ({ count }: { count: number }) => {
    return selectPluralForm("es", count, {
      one: "repaso",
      other: "repasos",
    });
  },
  study_new_cards_label: ({ count }: { count: number }) => {
    return count === 1
      ? `Estudiar ${count} nueva tarjeta`
      : `Estudiar ${count} nuevas tarjetas`;
  },
  review_cards_label: ({ count }: { count: number }) => {
    return selectPluralForm("es", count, {
      one: `Revisar ${count} tarjeta`,
      other: `Revisar ${count} tarjetas`,
    });
  },
  frozen_cards_count: ({ cards }: { cards: number }) => {
    return selectPluralForm("es", cards, {
      one: `${cards} tarjeta ha sido congelada`,
      other: `${cards} han sido congeladas`,
    });
  },
  new_cards_count: ({ count }: { count: number }) => {
    return selectPluralForm("es", count, {
      one: `${count} nueva tarjeta`,
      other: `${count} nuevas tarjetas`,
    });
  },
  review_again_interval: "<10 min",
  review_interval: ({ value, unit }: ReviewInterval) => {
    const units = {
      minute: "min",
      hour: "h",
      day: "d",
      week: "sem",
      month: "mes",
      year: "a",
    };
    return `${value} ${units[unit]}`;
  },
  pro_duration: ({ duration }: { duration: PlanDuration }) => {
    const labels = {
      1: "1 mes",
      6: "6 meses",
      12: "1 año",
    };
    return labels[duration];
  },
  discount_label: ({ discount }: { discount: string }) => {
    return `Descuento ${discount}`;
  },
  navigation_catalog: "Catálogo",
  leaderboard: "Clasificación",
  leaderboard_this_week: "Esta semana",
  leaderboard_top_ten: "Top 10",
  leaderboard_your_position: "Tu posición",
  leaderboard_rank_label: "puesto",
  leaderboard_statistics: "Estadísticas",
  leaderboard_statistics_empty: "Aún no hay resultados",
  leaderboard_empty: "Aún no hay repasos esta semana",
  review_custom: "Elegir mazos",
  review_card_type: "Tipo de tarjeta",
  custom_due_cards: "Tarjetas por revisar",
  custom_new_cards: "Tarjetas nuevas",
  settings_lang: "Idioma",
  font_size: "Tamaño del texto",
  font_size_normal: "Normal",
  font_size_medium: "Mediano",
  font_size_large: "Grande",
  html_row: "Fila",
  html_column: "Columna",
  copied: "Copiado",
  copy_code: "Copiar código",
  logout: "Cerrar sesión",
  browser_no_personal_decks_link: "Aprende cómo usar MemoCard en ",
  browser_no_personal_decks_end: ". ¡Buena suerte! 😊",
  browser_no_personal_decks_start: "No tienes mazos personales todavía",
  error_contact_support:
    "Se ha producido un error. Por favor, contacta con soporte para que podamos ayudarte.",
  deck_not_found: "No lo encontramos",
  deck_was_deleted: "Este mazo fue eliminado por su autor",
  think_error_contact_support:
    "Si crees que se trata de un error, contacta con soporte",
  upgrade_pro: "Comprar Pro",
  upgrade: "Mejorar plan",
  login_google: "Iniciar sesión con Google",
  login_telegram: "Iniciar sesión con Telegram",
  login_telegram_failed:
    "No se pudo iniciar sesión con Telegram — inténtalo de nuevo",
  youtube_channel: "Canal de YouTube",
  confirm_ok: "Confirmar",
  confirm_cancel: "Cancelar",
  user_settings_updated: "Configuración actualizada",
  folder_form_no_decks: "No hay mazos en la carpeta",
  card_next: "Siguiente",
  card_previous: "Anterior",
  yes_no: "Recordar",
  card_answer_type: "Tipo de tarjeta",
  answer_type_explanation_choice: `Una tarjeta con opciones de respuesta`,
  answer_type_explanation_remember:
    "Tú valoras qué tan bien recuerdas la tarjeta",
  answer_type_choice: "Elección",
  profile_section: "Perfil",
  folder_form_quit_card_confirm: "¿Salir sin guardar la carpeta?",
  read_more: "Leer más",
  review_idk: "No sé",
  review_again: "Otra vez",
  review_hard: "Difícil",
  review_good: "Bien",
  review_easy: "Fácil",
  user_stats_empty_text: "Estudia más tarjetas para ver los datos",
  hide_card_forever: "Ocultar para siempre",
  mute_cards: "Silenciar sonido",
  unmute_cards: "Activar sonido",
  hide_card_forever_confirm_title:
    "¿Estás seguro de que quieres ocultar esta tarjeta para siempre? No la volverás a ver",
  next: "Siguiente",
  payment_tos_and_pp_agree: "Al comprar aceptas los ",
  payment_pp: "Política de privacidad",
  privacy_policy: "Política de privacidad",
  payment_and: " y ",
  payment_tos: "Términos de servicio",
  payment_until_date: "Hasta [date]",
  payment_renews_on: "Se renueva el [date]",
  payment_cancel_subscription: "Cancelar suscripción",
  payment_cancel_subscription_confirm: "¿Cancelar la suscripción?",
  payment_cancel_subscription_error: "No se pudo cancelar la suscripción",
  payment_title: "Pago",
  payment_choose_duration: "Elige la duración",
  payment_method_usd: "Tarjeta de crédito",
  payment_choose_method: "Método de pago",
  payment_choose_subscription: "Suscripción",
  payment_method_stars: "Estrellas de Telegram",
  wysiwyg_bold: "Negrita",
  wysiwyg_undo: "Deshacer",
  repeat_cards_anyway: `Repetir de todos modos`,
  wysiwyg_big_header: "Encabezado grande",
  wysiwyg_text_color: "Color de texto",
  wysiwyg_clear_formatting: "Borrar formato",
  wysiwyg_italic: "Cursiva",
  formatting: "Formato",
  validation_at_least_one_deck: "Por favor, selecciona al menos 1 mazo",
  validation_at_least_one_answer_required:
    "Se debe proporcionar al menos una respuesta",
  validation_answer_at_least_one_correct:
    "Se debe seleccionar al menos una respuesta correcta",
  review_correct_label: "Correcto",
  review_wrong_label: "Incorrecto",
  answer_text: "Texto de la respuesta",
  add_answer: "Añadir respuesta",
  card_preview: "Vista previa",
  more: "Más",
  review_folder: "Repasar carpeta",
  folder: "Carpeta",
  new_deck: "Nuevo mazo",
  new_folder: "Nueva carpeta",
  deck: "Mazo",
  edit_folder: "Editar carpeta",
  add_deck_to_folder: "Añadir mazo a la carpeta",
  decks_in_other_folders: "Mazos en otras carpetas",
  no_decks_to_add: "No hay más mazos para añadir",
  decks: "Mazos",
  my_decks: "Mis mazos",
  show_all_decks: "Mostrar todos",
  hide_all_decks: "Ocultar",
  select_all: "Seleccionar todo",
  deselect_all: "Deseleccionar todo",
  select: "Seleccionar",
  selected: "Seleccionado",
  deck_form_remove_card_confirm:
    "¿Estás seguro de que quieres eliminar la tarjeta?",
  deck_form_remove_cards_confirm:
    "¿Estás seguro de que quieres eliminar todas las tarjetas seleccionadas?",
  edit_deck: "Editar",
  edit_card: "Editar",
  add: "Añadir",
  edit: "Editar",
  view: "Ver",
  view_more: ({ count }: { count: number }) => `Ver más (${count})`,
  all_decks_reviewed: `¡Increíble trabajo! 🌟 Has repasado todos los mazos por ahora. Vuelve más tarde para más.`,
  news_and_updates: "Noticias y actualizaciones",
  telegram_channel: "Canal de Telegram",
  settings: "Configuración",
  deck_has_been_added: "Este mazo está en tu lista",
  deck_catalog: "Catálogo de Mazos",
  translated_to: "Traducido a",
  any_language: "Cualquier idioma",
  category: "Categoría",
  any_category: "Cualquiera",
  deck_search_not_found: "No se encontraron mazos",
  card_search_not_found: "No se encontraron tarjetas",
  deck_search_not_found_description:
    "Intenta actualizar los filtros para ver más mazos",
  category_English: "Inglés",
  category_Other: "Otro",
  category_Thai: "Tailandés",
  category_Geography: "Geografía",
  category_History: "Historia",
  category_Chemistry: "Química",
  category_Spanish: "Español",
  category_French: "Francés",
  save: "Guardar",
  add_card: "Añadir tarjeta",
  add_card_short: "Añadir",
  card_front_title: "Cara frontal",
  card_back_title: "Cara posterior",
  card_front_side_hint: "La pregunta o indicación",
  card_back_side_hint: "La respuesta que necesitas proporcionar",
  card_field_example_title: "Ejemplo",
  card_field_example_hint: "Información adicional opcional",
  cards: "Tarjetas",
  search_card: "Buscar tarjeta",
  card_sort_by_date: "Fecha",
  card_sort_by_front: "Frente",
  card_sort_by_back: "Dorso",
  sort_by: "Ordenar por",
  title: "Título",
  description: "Descripción",
  speaking_cards_enable: "Activar la voz",
  voice_language: "Idioma de voz",
  speak_front_after_answer: "Voz tras la respuesta",
  show_example: "Mostrar un ejemplo",
  speaking_card: "Voz",
  card_voice_recording: "Grabación de audio",
  card_voiceover_deck_hint:
    "Configura el idioma de voz en [link:ajustes del mazo]",
  card_speak_side: "Lado de la tarjeta",
  card_speak_side_hint: "El lado elegido se pronunciará automáticamente",
  front: "Frente",
  back: "Dorso",
  card_speak_description:
    "Reproducir audio hablado para cada tarjeta de memoria para escuchar la pronunciación.",
  review_deck_finished: `Has terminado este mazo por ahora 🎉`,
  review_all_cards: `Has repasado todas las tarjetas por hoy 🎉`,
  review_finished_want_more: "¿Quieres más? Tienes",
  review_finished_to_review: "para estudiar",
  review_deck: "Repasar mazo",
  add_to_collection: "Añadir a tu colección",
  make_copy: "Hacer una copia",
  copy_item_title: "¿Hacer una copia?",
  copy_item_public:
    "Es un mazo público que usan otros. Haremos una copia para ti",
  copy_item_original:
    "Quitaremos el original de tu colección, tu progreso de repaso se conservará",
  cards_to_repeat: "Para repetir",
  cards_new: "Nuevas tarjetas",
  cards_total: ({ count }: { count: number }) => `Total de tarjetas: ${count}`,
  delete_item_title_deck: "¿Eliminar este mazo?",
  delete_item_remove_for_others_deck: "Eliminar para todos los usuarios",
  delete_item_title_folder: "¿Eliminar esta carpeta?",
  delete_item_description_folder: "Esta carpeta se eliminará de tu colección",
  delete_item_remove_for_others_folder: "Eliminar para todos los usuarios",
  delete: "Eliminar",
  no_cards_to_review_in_folder:
    "¡Increíble trabajo! 🌟 Has repasado todas las tarjetas en esta carpeta por ahora. Vuelve más tarde para más.",
  no_cards_to_review_in_deck: `¡Increíble trabajo! 🌟 Has repasado todas las tarjetas en este mazo por ahora. Vuelve más tarde para más.`,
  review_show_answer: "Mostrar respuesta",
  share: "Compartir",
  share_link: "Enlace",
  share_preparing: "Preparando mensaje",
  warning_telegram_outdated_title: "Tu Telegram está desactualizado",
  warning_telegram_outdated_description:
    "Por favor, actualiza tu Telegram para asegurar el funcionamiento estable de esta aplicación.",
  settings_notifications: "Notificaciones",
  settings_review_notifications_hint:
    "Los recordatorios diarios te ayudan a recordar repetir las tarjetas",
  validation_deck_title: "El título del mazo es obligatorio",
  deck_form_quit_card_confirm: "¿Salir sin guardar la tarjeta?",
  deck_form_quit_deck_confirm: "¿Salir sin guardar el mazo?",
  deck_category: "Categoría del mazo",
  validation_required: "Este campo es obligatorio",
  share_link_copied: "El enlace se ha copiado en el portapapeles",
  settings_contact_support: "Soporte en Telegram",
  go_back: "Volver",
  user_stats_page: "Mi estadística",
  user_stats_daily_page: "Repasos por día",
  user_stats_card_reviews: "Repasos de tarjetas",
  user_stats_today: "Hoy",
  user_stats_7d: "7 d",
  user_stats_30d: "30 d",
  user_stats_memory: "Tarjetas",
  user_stats_to_review: "Por repasar",
  user_stats_remembered_cards: "Recordadas",
  user_stats_all_cards: "Todas",
  user_stats_streaks: "Rachas",
  user_stats_current_streak: "Racha actual",
  user_stats_best_streak: "Mejor racha",
  user_stats_see_all: "Ver todo",
  user_stats_repeats: "Repasos",
  validate_positive: "Por favor, introduce un número positivo",
  freeze_title: "Congelar tarjetas",
  freeze_come_back: "Las tarjetas vuelven",
  freeze_tomorrow: "Mañana",
  freeze_in_days: ({ days }: { days: number }) => `En ${days} días`,
  freeze_in_a_week: "En una semana",
  freeze_pick_date: "Elegir fecha",
  freeze_description:
    "¿Necesitas un descanso? Pausa los repasos y recordatorios hasta que vuelvas",
  freeze_confirm: ({ date }: { date: string }) =>
    `¿Congelar hasta el ${date}? No se puede deshacer`,
  daily_limit_title: "Límite diario",
  off: "Desactivado",
  daily_limit_cards_per_day: "Tarjetas al día",
  daily_limit_none: "Sin límite",
  daily_limit_cards: ({ count }: { count: number }) =>
    selectPluralForm("es", count, {
      one: `${count} tarjeta`,
      other: `${count} tarjetas`,
    }),
  daily_limit_custom: "Personalizado",
  daily_limit_description:
    "Estudia un número fijo de tarjetas al día. Las demás se ocultarán",
  daily_limit_reached_title: "Has alcanzado el límite de hoy 🎉",
  daily_limit_reached_message:
    "¡Buen trabajo! Descansa, las demás tarjetas esperarán hasta mañana",
  error_solving: "Estamos resolviendo el problema",
  error_network: "Comprueba tu conexión a internet e inténtalo de nuevo",
  error: "Error",

  // Global Search
  global_search_placeholder: "Buscar mazos, carpetas, tarjetas",
  global_search_no_results: "No se encontraron resultados",
  global_search_start_typing:
    "Comienza a escribir para buscar mazos, carpetas y tarjetas",
  global_search_tabs_decks: "Mazos",
  global_search_tabs_folders: "Carpetas",
  global_search_context_deck: "Mazo",

  // About page
  about_title: "Acerca de",
  about_paragraph_1:
    "MemoCard se creó para que repasar tarjetas fuera sencillo y cómodo.",
  about_paragraph_2:
    "Durante el concurso de miniaplicaciones de Telegram, decidí crear la aplicación de tarjetas con la que siempre había soñado. Con los ajustes mínimos, recordatorios inteligentes y una interfaz limpia.",
  about_paragraph_3:
    "La aplicación utiliza un algoritmo de repetición espaciada con fundamento científico, basado en la curva del olvido de Ebbinghaus. Esto ayuda a memorizar idiomas, datos o cualquier información de forma eficaz, mostrando las tarjetas justo cuando es necesario repasarlas.",
  about_paragraph_4:
    "MemoCard ganó un premio en el concurso. Hoy, miles de personas lo utilizan para aprender y memorizar mejor.",
  about_visit_website: "Visitar sitio web",
  about_github_frontend: "Repositorio de GitHub del frontend",

  // Wysiwyg Help
  wysiwyg_help_title: "Guía de formato de texto",
  wysiwyg_help_step1: "Resalta el texto que quieres cambiar",
  wysiwyg_help_step2: "Presiona cualquier botón de la barra de herramientas",
  wysiwyg_help_bold: "Texto en negrita",
  wysiwyg_help_italic: "Texto en cursiva",
  wysiwyg_help_color: "Cambiar color del texto",
  wysiwyg_help_heading: "Hacer el texto más grande (encabezado)",
  wysiwyg_help_table: "Insertar una tabla",
  wysiwyg_help_clear: "Quitar todo el formato",
  wysiwyg_help_undo: "Deshacer última acción",

  card_created: "Tarjeta creada",

  // Move card to deck
  move_card_to_deck_title: "Mover",
  move_card_without_folder: "Sin carpeta",
  move_card_open_deck: "Abrir mazo",

  // Image related
  image: "Imagen",

  // Anki import
  anki_import_entry_button: "Importar desde Anki",
  anki_import_main_button: "Subir archivo .apkg",
  anki_import_heading: "Importar mazo de Anki",
  anki_import_step_1_title: "Paso 1",
  anki_import_step_1:
    "Abre Anki y haz clic en [link:el icono de engranaje] junto a tu mazo",
  anki_import_step_2_title: "Paso 2",
  anki_import_step_2: "Haz clic en [link:Exportar]",
  anki_import_step_3_title: "Paso 3",
  anki_import_step_3: "Elige el formato .apkg y haz clic en [link:Exportar]",
  anki_import_screenshot_gear_alt:
    "Lista de mazos de Anki con el icono de engranaje junto a un mazo",
  anki_import_screenshot_export_menu_alt:
    "Menú de opciones del mazo de Anki con Exportar seleccionado",
  anki_import_screenshot_export_dialog_alt:
    "Diálogo de exportación de Anki con opciones de exportación del paquete",
  anki_import_invalid_file: "Elige un archivo .apkg",
  anki_import_success: "Mazo de Anki importado",

  // Skip card
  undo_last_answer: "Deshacer la última respuesta",
  skip_card_for_now: "Saltar por ahora",
  skip_card_confirm:
    "¿Saltar esta tarjeta? Estará oculta hasta tu próximo repaso",
  review_skipped: "Saltada",

  // MCP / ChatGPT
  benefitCreateTitle: "Crea mazos completos",
  benefitCreateDescription: "Carpetas, mazos y tarjetas con 1 sola petición",
  benefitImproveTitle: "Mejora tus tarjetas",
  benefitImproveDescription:
    "La IA corrige los textos, añade ejemplos y completa el vocabulario que falta",
  benefitManageTitle: "Gestiona toda tu biblioteca",
  benefitManageDescription:
    "La IA organiza rápidamente las tarjetas en mazos y carpetas",
  benefitTranscriptionTitle: "Añade transcripciones fonéticas",
  benefitTranscriptionDescription: "La IA añadirá la pronunciación correcta",
  proTitle: "Gestiona MemoCard con ChatGPT",
  proDescription: "Crea, edita y mejora tus mazos con ChatGPT",
  proBenefitsTitle: "Menos rutina, más aprendizaje",
  proInputPlaceholder: "Pregunta a ChatGPT",
  proShowExampleTitle: "Mostrar ejemplo",
  proNewChatTitle: "Nuevo chat",
  proMoreTitle: "Más",
  proAddTitle: "Añadir",
  proVoiceInputTitle: "Entrada de voz",
  proVoiceModeTitle: "Iniciar modo de voz",
  proCreatePrompt: "Crea 20 tarjetas con vocabulario en inglés sobre viajes",
  proCreateResponse: "Listo — añadí 20 tarjetas nuevas",
  proCreateDetail: "Tu mazo «Inglés · Viajes» ahora tiene 148 tarjetas",
  proReviewPrompt: "Revisa mi mazo «Familia» y añade las palabras que faltan",
  proReviewResponse: "Encontré 6 palabras que faltaban y las añadí",
  proReviewDetail: "Tu mazo «Familia» ahora tiene 12 tarjetas",
  proOrganizePrompt: "Organiza mis mazos de idiomas en carpetas",
  proOrganizeResponse: "Listo — los organicé en 3 carpetas",
  proOrganizeDetail: "Todas las tarjetas conservaron su historial de repaso",
  introTitle: "Conecta ChatGPT a MemoCard",
  introDescription:
    "ChatGPT creará mazos, añadirá ejemplos y corregirá tus tarjetas",
  openChatGpt: "Abrir ChatGPT",
  tryAgentTitle: "Pregúntale a ChatGPT",
  decksCountPrompt: "¿Cuántos mazos tengo en MemoCard?",
  createCardsPrompt: "Generar 10 tarjetas con capitales del mundo en MemoCard",
  configuredTitle: "ChatGPT está conectado",
} as const;
