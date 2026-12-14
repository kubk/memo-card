import { parseDate } from "../../lib/date/parse-date.ts";

export const formatTime = (hours: number, minutes: number) => {
  return `${hours.toString().padStart(2, "0")}:${minutes
    .toString()
    .padStart(2, "0")}`;
};

export const getRemindTime = (lastRemindedDate: string | null) => {
  const remindDate = parseDate(lastRemindedDate);
  return remindDate
    ? formatTime(remindDate.getHours(), remindDate.getMinutes())
    : "12:00";
};
