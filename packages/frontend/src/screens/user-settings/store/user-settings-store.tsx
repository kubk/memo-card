import { makeAutoObservable, when } from "mobx";
import {
  BooleanField,
  formUnTouchAll,
  formTouchAll,
  isFormDirty,
  isFormValid,
  TextField,
} from "mobx-form-lite";
import { RouterInput, UserDbType } from "api";
import { userStore } from "../../../store/user-store.ts";
import { makeMutation } from "mobx-query-lite";
import { notifyError, notifySuccess } from "../../shared/snackbar/snackbar.tsx";
import { t } from "../../../translations/t.ts";
import { assert } from "api";
import { getUserLanguage } from "api";
import { platform } from "../../../lib/platform/platform.ts";
import { LanguageShared } from "api";
import { api } from "../../../api/trpc-api.ts";

export class UserSettingsStore {
  form?: {
    isSpeakingCardsEnabled: BooleanField;
    language: TextField<LanguageShared>;
  };
  userSettingsMutation = makeMutation(api.userSettings.mutate);

  constructor() {
    makeAutoObservable(this, {}, { autoBind: true });
  }

  get isDirty() {
    return this.form ? isFormDirty(this.form) : false;
  }

  async load() {
    await when(() => !!userStore.userInfo);
    assert(userStore.userInfo);
    const userInfo = userStore.userInfo;
    this.form = {
      language: new TextField(getUserLanguage(userInfo)),
      isSpeakingCardsEnabled: new BooleanField(
        !!userInfo.isSpeakingCardEnabled,
      ),
    };
  }

  async submit() {
    assert(this.form);
    if (!isFormValid(this.form)) {
      formTouchAll(this.form);
      return;
    }

    const body: RouterInput["userSettings"] = {
      isSpeakingCardEnabled: this.form.isSpeakingCardsEnabled.value,
      language: this.form.language.isDirty ? this.form.language.value : null,
    };

    const result = await this.userSettingsMutation.mutateResult(body);

    if (!result.ok) {
      notifyError({ e: result.error, info: "Error updating user settings" });
      return;
    }

    if (body.language !== null) {
      platform.setLanguageCached(this.form.language.value);
    }

    const settings: Partial<UserDbType> = {
      isSpeakingCardEnabled: body.isSpeakingCardEnabled,
    };

    if (body.language !== null) {
      settings.forceLanguageCode = body.language;
    }

    userStore.updateSettings(settings);
    formUnTouchAll(this.form);

    notifySuccess(t("user_settings_updated"));
  }
}
