import type { LanguageShared } from "api";
import { getActiveLanguage } from "../../translations/t.ts";

const en = {
  review_notifications: "Review notifications",
  time: "Time",
  leaderboard_notifications: "Leaderboard notifications",
  leaderboard_notifications_hint: "Your weekly result when you make the top 10",
};

const translations: Record<LanguageShared, typeof en> = {
  en,
  ru: {
    review_notifications: "Напоминания о повторении",
    time: "Время",
    leaderboard_notifications: "Уведомления о рейтинге",
    leaderboard_notifications_hint: "Итоги недели, когда ты в топ-10",
  },
  es: {
    review_notifications: "Notificaciones de repaso",
    time: "Hora",
    leaderboard_notifications: "Notificaciones de clasificación",
    leaderboard_notifications_hint:
      "Tu resultado semanal cuando estás en el top 10",
  },
  "pt-br": {
    review_notifications: "Notificações de revisão",
    time: "Hora",
    leaderboard_notifications: "Notificações de classificação",
    leaderboard_notifications_hint:
      "Seu resultado semanal quando você está no top 10",
  },
  ar: {
    review_notifications: "إشعارات المراجعة",
    time: "الوقت",
    leaderboard_notifications: "إشعارات لوحة المتصدرين",
    leaderboard_notifications_hint: "نتيجتك الأسبوعية عندما تكون ضمن أفضل 10",
  },
  fa: {
    review_notifications: "اعلان‌های مرور",
    time: "زمان",
    leaderboard_notifications: "اعلان‌های جدول رتبه بندی",
    leaderboard_notifications_hint:
      "نتیجه هفتگی شما وقتی جزو ۱۰ نفر برتر هستید",
  },
  uk: {
    review_notifications: "Нагадування про повторення",
    time: "Час",
    leaderboard_notifications: "Сповіщення про рейтинг",
    leaderboard_notifications_hint: "Підсумки тижня, коли ви в топ-10",
  },
};

export const tNotifications = (key: keyof typeof en) =>
  translations[getActiveLanguage()][key];
