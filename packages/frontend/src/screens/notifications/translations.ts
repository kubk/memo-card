import type { LanguageShared } from "api";
import { getActiveLanguage } from "../../translations/t.ts";

const en = {
  review_notifications: "Review notifications",
  time: "Time",
  channel: "Where to send notifications",
  channel_mobile: "Mobile app",
  channel_mobile_hint:
    "Reminders come to the phone where you signed in to the MemoCard app",
  channel_telegram_hint: "Notifications come from the bot",
  leaderboard_notifications: "Leaderboard notifications",
  leaderboard_notifications_hint:
    "If you make the top of the weekly leaderboard",
};

const translations: Record<LanguageShared, typeof en> = {
  en,
  ru: {
    review_notifications: "Напоминания о повторении",
    time: "Время",
    channel: "Куда присылать уведомления",
    channel_mobile: "Мобильное приложение",
    channel_mobile_hint:
      "Напоминания приходят на телефон, где вы вошли в приложение MemoCard",
    channel_telegram_hint: "Уведомления присылает бот",
    leaderboard_notifications: "Уведомления о рейтинге",
    leaderboard_notifications_hint: "Если попадёшь в топ рейтинга недели",
  },
  es: {
    review_notifications: "Notificaciones de repaso",
    time: "Hora",
    channel: "Dónde enviar las notificaciones",
    channel_mobile: "App móvil",
    channel_mobile_hint:
      "Los recordatorios llegan al teléfono donde iniciaste sesión en la app MemoCard",
    channel_telegram_hint: "Las notificaciones las envía el bot",
    leaderboard_notifications: "Notificaciones de clasificación",
    leaderboard_notifications_hint:
      "Si llegas a lo más alto de la clasificación semanal",
  },
  "pt-br": {
    review_notifications: "Notificações de revisão",
    time: "Hora",
    channel: "Para onde enviar as notificações",
    channel_mobile: "App móvel",
    channel_mobile_hint:
      "Os lembretes chegam ao celular em que você entrou no app MemoCard",
    channel_telegram_hint: "As notificações são enviadas pelo bot",
    leaderboard_notifications: "Notificações de classificação",
    leaderboard_notifications_hint:
      "Se você chegar ao topo da classificação semanal",
  },
  ar: {
    review_notifications: "إشعارات المراجعة",
    time: "الوقت",
    channel: "أين تُرسل الإشعارات",
    channel_mobile: "تطبيق الهاتف",
    channel_mobile_hint:
      "تصل التذكيرات إلى الهاتف الذي سجلت الدخول فيه إلى تطبيق MemoCard",
    channel_telegram_hint: "يرسل البوت الإشعارات",
    leaderboard_notifications: "إشعارات لوحة المتصدرين",
    leaderboard_notifications_hint:
      "إذا وصلت إلى صدارة لوحة المتصدرين الأسبوعية",
  },
  fa: {
    review_notifications: "اعلان‌های مرور",
    time: "زمان",
    channel: "اعلان‌ها کجا ارسال شوند",
    channel_mobile: "اپلیکیشن موبایل",
    channel_mobile_hint:
      "یادآوری‌ها به گوشی‌ای می‌رسند که در آن وارد اپلیکیشن MemoCard شده‌اید",
    channel_telegram_hint: "ربات اعلان‌ها را می‌فرستد",
    leaderboard_notifications: "اعلان‌های جدول رتبه بندی",
    leaderboard_notifications_hint: "اگر به صدر جدول رتبه‌بندی هفتگی برسید",
  },
  uk: {
    review_notifications: "Нагадування про повторення",
    time: "Час",
    channel: "Куди надсилати сповіщення",
    channel_mobile: "Мобільний застосунок",
    channel_mobile_hint:
      "Нагадування надходять на телефон, де ви увійшли в застосунок MemoCard",
    channel_telegram_hint: "Сповіщення надсилає бот",
    leaderboard_notifications: "Сповіщення про рейтинг",
    leaderboard_notifications_hint: "Якщо потрапите в топ рейтингу тижня",
  },
};

export const tNotifications = (key: keyof typeof en) =>
  translations[getActiveLanguage()][key];
