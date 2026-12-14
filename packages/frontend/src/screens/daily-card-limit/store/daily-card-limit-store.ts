import { makeAutoObservable } from "mobx";
import { formTouchAll, isFormValid, TextField } from "mobx-form-lite";
import { makeMutation } from "mobx-query-lite";
import { assert } from "api";
import { api } from "../../../api/trpc-api.ts";
import { userStore } from "../../../store/user-store.ts";
import { deckListStore } from "../../../store/deck-list-store.ts";
import { screenStore } from "../../../store/screen-store.ts";
import { t } from "../../../translations/t.ts";
import { notifyError, notifySuccess } from "../../shared/snackbar/snackbar.tsx";
import { getTz } from "../../../lib/platform/get-tz.ts";

export const dailyCardLimitPresets = [20, 50, 100] as const;

export type DailyCardLimitChoice =
  | "off"
  | "custom"
  | (typeof dailyCardLimitPresets)[number];

const getChoice = (limit: number | null): DailyCardLimitChoice => {
  if (limit === null) {
    return "off";
  }
  return dailyCardLimitPresets.find((preset) => preset === limit) ?? "custom";
};

export class DailyCardLimitStore {
  dailyCardLimitMutation = makeMutation(api.dailyCardLimit.mutate);
  initial: { choice: DailyCardLimitChoice; custom: string };
  form: {
    choice: TextField<DailyCardLimitChoice>;
    custom: TextField<string>;
  };

  constructor() {
    assert(userStore.userInfo);
    const { dailyCardLimit } = userStore.userInfo;
    const choice = getChoice(dailyCardLimit);
    this.initial = {
      choice,
      custom: choice === "custom" ? String(dailyCardLimit) : "",
    };
    this.form = {
      choice: new TextField(this.initial.choice),
      custom: new TextField(this.initial.custom, {
        validate: (value) => {
          if (this.form.choice.value !== "custom") {
            return;
          }
          if (!/^\d+$/.test(value) || Number(value) <= 0) {
            return t("validate_positive");
          }
        },
      }),
    };
    makeAutoObservable(this, {}, { autoBind: true });
  }

  get dailyCardLimit(): number | null {
    const choice = this.form.choice.value;
    if (choice === "off") {
      return null;
    }
    return choice === "custom" ? Number(this.form.custom.value) : choice;
  }

  get isDirty() {
    return (
      this.form.choice.value !== this.initial.choice ||
      (this.form.choice.value === "custom" &&
        this.form.custom.value !== this.initial.custom)
    );
  }

  get customError() {
    const { custom } = this.form;
    return custom.isTouched ? custom.error : undefined;
  }

  setChoice(choice: DailyCardLimitChoice) {
    this.form.choice.onChange(choice);
    this.form.custom.unTouch();
  }

  setCustom(value: string) {
    this.form.custom.onChange(value.replace(/\D/g, "").slice(0, 3));
  }

  async submit() {
    if (!isFormValid(this.form)) {
      formTouchAll(this.form);
      return;
    }

    const body = {
      dailyCardLimit: this.dailyCardLimit,
      timezone: getTz(),
    };
    const result = await this.dailyCardLimitMutation.mutateResult(body);
    if (!result.ok) {
      notifyError({ e: result.error, info: "Error saving daily card limit" });
      return;
    }

    userStore.updateSettings(body);
    deckListStore.myInfoQuery.invalidate();
    screenStore.back();
    notifySuccess(t("user_settings_updated"));
  }
}
