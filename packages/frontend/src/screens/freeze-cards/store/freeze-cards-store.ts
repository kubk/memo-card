import { makeAutoObservable } from "mobx";
import { addDays, differenceInCalendarDays, startOfDay } from "date-fns";
import { makeMutation } from "mobx-query-lite";
import { assert } from "api";
import { screenStore } from "../../../store/screen-store.ts";
import { showConfirm } from "../../../lib/platform/show-confirm.ts";
import { getActiveLanguage, t } from "../../../translations/t.ts";
import { notifyError, notifySuccess } from "../../shared/snackbar/snackbar.tsx";
import { api } from "../../../api/trpc-api.ts";

export const comeBackPresets = [1, 2, 3, 4, 7] as const;

export type ComeBackChoice = (typeof comeBackPresets)[number] | "date";

const maxComeBackDays = 100;

// The yyyy-mm-dd value of a date input, in the device's time zone
const toInputDate = (date: Date) =>
  [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");

export class FreezeCardsStore {
  cardsFreezeMutation = makeMutation(api.cardsFreeze.mutate);
  choice: ComeBackChoice | null = null;
  pickedDate = "";

  constructor() {
    makeAutoObservable(this, {}, { autoBind: true });
  }

  get minDate() {
    return toInputDate(addDays(new Date(), 1));
  }

  get maxDate() {
    return toInputDate(addDays(new Date(), maxComeBackDays));
  }

  get comeBackDate(): Date | null {
    if (this.choice === null) {
      return null;
    }
    if (this.choice !== "date") {
      return startOfDay(addDays(new Date(), this.choice));
    }
    if (
      !this.pickedDate ||
      this.pickedDate < this.minDate ||
      this.pickedDate > this.maxDate
    ) {
      return null;
    }
    return startOfDay(new Date(`${this.pickedDate}T00:00:00`));
  }

  get isFreezeButtonVisible() {
    return this.comeBackDate !== null;
  }

  setChoice(choice: ComeBackChoice) {
    this.choice = choice;
    if (choice === "date" && !this.pickedDate) {
      this.pickedDate = toInputDate(addDays(new Date(), 14));
    }
  }

  setPickedDate(value: string) {
    this.pickedDate = value;
  }

  async freeze() {
    const comeBackDate = this.comeBackDate;
    if (!comeBackDate) {
      return;
    }

    const isConfirmed = await showConfirm(
      t("freeze_confirm", { date: formatComeBackDate(comeBackDate, "long") }),
    );
    if (!isConfirmed) {
      return;
    }

    // The server brings cards back one day after the frozen days end
    const days = differenceInCalendarDays(comeBackDate, new Date()) - 1;
    assert(days >= 0, "Come back date must be in the future");
    const result = await this.cardsFreezeMutation.mutateResult({ days });
    if (!result.ok) {
      notifyError({ info: "Error freezing cards", e: result.error });
      return;
    }

    screenStore.push({ type: "main" });
    notifySuccess(t("frozen_cards_count", { cards: result.data.frozenCards }));
  }
}

export function formatComeBackDate(
  date: Date,
  style: "weekday" | "short" | "long",
) {
  const options: Record<typeof style, Intl.DateTimeFormatOptions> = {
    weekday: { weekday: "short" },
    short: { month: "numeric", day: "numeric" },
    long: { weekday: "long", month: "long", day: "numeric" },
  };
  return new Intl.DateTimeFormat(getActiveLanguage(), options[style]).format(
    date,
  );
}
