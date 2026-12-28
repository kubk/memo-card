import type { UserDbType } from "api";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { userStore } from "../../../store/user-store.ts";
import { NotificationsStore } from "./notifications-store.ts";

const mocks = vi.hoisted(() => ({ userSettings: vi.fn() }));

vi.mock("../../../api/trpc-api.ts", () => ({
  api: { userSettings: { mutate: mocks.userSettings } },
  apiProxy: { activePlan: { query: vi.fn() } },
}));
vi.mock("../../../store/screen-store.ts", () => ({
  screenStore: { back: vi.fn() },
}));
vi.mock("../../shared/snackbar/snackbar.tsx", () => ({
  notifyError: vi.fn(),
  notifySuccess: vi.fn(),
}));

const createStore = (user: Partial<UserDbType>) => {
  userStore.userInfo = {
    id: 1,
    source: "telegram",
    isRemindEnabled: true,
    isLeaderboardNotifyEnabled: true,
    isSpeakingCardEnabled: true,
    lastRemindedDate: null,
    useProxy: false,
    dailyCardLimit: null,
    timezone: null,
    notificationChannel: "telegram",
    hasMobileApp: true,
    ...user,
  };
  return new NotificationsStore();
};

describe("NotificationsStore", () => {
  beforeEach(() => {
    mocks.userSettings.mockReset().mockResolvedValue(undefined);
  });

  it("saves the new channel", async () => {
    const store = createStore({});
    expect(store.isSentToTelegram).toBe(true);

    store.form.channel.onChange("mobile");
    expect(store.isDirty).toBe(true);
    expect(store.isSentToTelegram).toBe(false);
    await store.submit();

    expect(mocks.userSettings.mock.calls[0][0]).toMatchObject({
      isRemindNotifyEnabled: true,
      isLeaderboardNotifyEnabled: true,
      notificationChannel: "mobile",
    });
    expect(userStore.user?.notificationChannel).toBe("mobile");
  });

  it("offers the choice only after a sign-in to the mobile app", () => {
    const store = createStore({ hasMobileApp: false });
    expect(store.canChooseChannel).toBe(false);
    expect(store.isSentToTelegram).toBe(true);

    const mobileStore = createStore({ notificationChannel: "mobile" });
    expect(mobileStore.canChooseChannel).toBe(true);
    expect(mobileStore.form.channel.value).toBe("mobile");
  });

  it("offers no Telegram to an account without it and never sends the channel", async () => {
    const store = createStore({ source: "google" });
    expect(store.canChooseChannel).toBe(false);
    expect(store.isSentToTelegram).toBe(false);

    store.form.isEnabled.toggle();
    await store.submit();

    expect(
      mocks.userSettings.mock.calls[0][0].notificationChannel,
    ).toBeUndefined();
  });
});
