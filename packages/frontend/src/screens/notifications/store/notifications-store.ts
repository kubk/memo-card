import { makeAutoObservable } from "mobx";
import { BooleanField, isFormDirty, TextField } from "mobx-form-lite";
import { makeMutation } from "mobx-query-lite";
import { set } from "date-fns";
import { assert, type UserDbType, UserSource } from "api";
import { api } from "../../../api/trpc-api.ts";
import { userStore } from "../../../store/user-store.ts";
import { screenStore } from "../../../store/screen-store.ts";
import { t } from "../../../translations/t.ts";
import { notifyError, notifySuccess } from "../../shared/snackbar/snackbar.tsx";
import { getRemindTime } from "../remind-time.ts";

export class NotificationsStore {
  userSettingsMutation = makeMutation(api.userSettings.mutate);
  form: {
    isEnabled: BooleanField;
    time: TextField<string>;
    isLeaderboardEnabled: BooleanField;
    channel: TextField<UserDbType["notificationChannel"]>;
  };

  constructor() {
    assert(userStore.userInfo);
    const {
      isRemindEnabled,
      lastRemindedDate,
      isLeaderboardNotifyEnabled,
      notificationChannel,
    } = userStore.userInfo;
    this.form = {
      isEnabled: new BooleanField(isRemindEnabled),
      time: new TextField(getRemindTime(lastRemindedDate)),
      isLeaderboardEnabled: new BooleanField(isLeaderboardNotifyEnabled),
      channel: new TextField(notificationChannel),
    };
    makeAutoObservable(this, {}, { autoBind: true });
  }

  private get hasTelegram() {
    return userStore.user?.source === UserSource.Telegram;
  }

  get canChooseChannel() {
    return this.hasTelegram && !!userStore.user?.hasMobileApp;
  }

  get isSentToTelegram() {
    return this.hasTelegram && this.form.channel.value === "telegram";
  }

  get isDirty() {
    return isFormDirty(this.form);
  }

  async submit() {
    const [hour, minute] = this.form.time.value.split(":");
    const remindNotificationDate = set(new Date(), {
      hours: parseInt(hour),
      minutes: parseInt(minute),
      seconds: 0,
      milliseconds: 0,
    });

    const body = {
      isRemindNotifyEnabled: this.form.isEnabled.value,
      remindNotificationTime: remindNotificationDate.toISOString(),
      isLeaderboardNotifyEnabled: this.form.isLeaderboardEnabled.value,
      notificationChannel: this.form.channel.isDirty
        ? this.form.channel.value
        : undefined,
    };
    const result = await this.userSettingsMutation.mutateResult(body);
    if (!result.ok) {
      notifyError({ e: result.error, info: "Error updating user settings" });
      return;
    }

    userStore.updateSettings({
      isRemindEnabled: body.isRemindNotifyEnabled,
      lastRemindedDate: body.remindNotificationTime,
      isLeaderboardNotifyEnabled: body.isLeaderboardNotifyEnabled,
      notificationChannel: this.form.channel.value,
    });
    screenStore.back();
    notifySuccess(t("user_settings_updated"));
  }
}
