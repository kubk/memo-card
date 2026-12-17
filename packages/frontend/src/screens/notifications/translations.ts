import type { LanguageShared } from "api";
import { getActiveLanguage } from "../../translations/t.ts";

const en = {
  review_notifications: "Review notifications",
  time: "Time",
  leaderboard_notifications: "Leaderboard notifications",
  leaderboard_notifications_hint:
    "If you make the top of the weekly leaderboard",
};

const translations: Record<LanguageShared, typeof en> = {
  en,
  ru: {
    review_notifications: "Напоминания о повторении",
    time: "Время",
    leaderboard_notifications: "Уведомления о рейтинге",
    leaderboard_notifications_hint: "Если попадёшь в топ рейтинга недели",
  },
  es: {
    review_notifications: "Notificaciones de repaso",
    time: "Hora",
    leaderboard_notifications: "Notificaciones de clasificación",
    leaderboard_notifications_hint:
      "Si llegas a lo más alto de la clasificación semanal",
  },
  "pt-br": {
    review_notifications: "Notificações de revisão",
    time: "Hora",
    leaderboard_notifications: "Notificações de classificação",
    leaderboard_notifications_hint:
      "Se você chegar ao topo da classificação semanal",
  },
  ar: {
    review_notifications: "إشعارات المراجعة",
    time: "الوقت",
    leaderboard_notifications: "إشعارات لوحة المتصدرين",
    leaderboard_notifications_hint:
      "إذا وصلت إلى صدارة لوحة المتصدرين الأسبوعية",
  },
  fa: {
    review_notifications: "اعلان‌های مرور",
    time: "زمان",
    leaderboard_notifications: "اعلان‌های جدول رتبه بندی",
    leaderboard_notifications_hint: "اگر به صدر جدول رتبه‌بندی هفتگی برسید",
  },
  uk: {
    review_notifications: "Нагадування про повторення",
    time: "Час",
    leaderboard_notifications: "Сповіщення про рейтинг",
    leaderboard_notifications_hint: "Якщо потрапите в топ рейтингу тижня",
  },
};

export const tNotifications = (key: keyof typeof en) =>
  translations[getActiveLanguage()][key];
