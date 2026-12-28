import { getChatGptPromptLink, links } from "api";
import { makeAutoObservable } from "mobx";
import { makeMutation, makeQuery } from "mobx-query-lite";
import { api, apiProxy } from "../../../api/trpc-api.ts";
import { platform } from "../../../lib/platform/platform.ts";
import { TelegramPlatform } from "../../../lib/platform/telegram/telegram-platform.ts";
import { showConfirm } from "../../../lib/platform/show-confirm.ts";
import { userStore } from "../../../store/user-store.ts";
import { t } from "../../../translations/t.ts";

type UserStoreLike = Pick<
  typeof userStore,
  "activePlanQuery" | "canCancelSubscription" | "paidUntil" | "plan"
>;

export class ChatGptStore {
  // Someone who just connected came for ChatGPT, so the screen they return to leaves out their subscription
  isConnectingHere = false;

  constructor(
    public connectionsQuery = makeQuery(apiProxy.mcpOAuth.connections.query),
    public accountStore: UserStoreLike = userStore,
    public cancelSubscriptionMutation = makeMutation(
      api.cancelStripeSubscription.mutate,
    ),
  ) {
    makeAutoObservable(this, {}, { autoBind: true });
  }

  get isConnected() {
    return (this.connectionsQuery.data?.connections.length ?? 0) > 0;
  }

  get isSubscriptionVisible() {
    return this.isConnected && !this.isConnectingHere;
  }

  get canOpenChatGpt() {
    return this.isConnected || !!this.connectionsQuery.data?.pluginUrl;
  }

  get planDateMessageKey() {
    return this.accountStore.plan?.subscription?.willRenew
      ? ("payment_renews_on" as const)
      : ("payment_until_date" as const);
  }

  openChatGpt() {
    if (this.isConnected) {
      platform.openExternalLink(links.chatGpt);
      return;
    }

    const pluginUrl = this.connectionsQuery.data?.pluginUrl;
    if (!pluginUrl) {
      return;
    }

    this.isConnectingHere = true;
    platform.openExternalLink(pluginUrl);
  }

  // On a phone Telegram opens the installed ChatGPT app. Elsewhere it would be the website,
  // where the user may not be signed in, so there the prompt is only copied
  get canAskChatGpt() {
    return platform instanceof TelegramPlatform && platform.isMobile;
  }

  askChatGpt(prompt: string) {
    platform.openExternalLink(getChatGptPromptLink(prompt));
  }

  // Sign-in finishes inside ChatGPT, so the app can only notice it by asking again
  checkConnection() {
    if (
      !this.isConnectingHere ||
      this.isConnected ||
      this.connectionsQuery.isFetching
    ) {
      return;
    }

    this.connectionsQuery.invalidate();
  }

  async cancelSubscription() {
    if (
      !this.accountStore.canCancelSubscription ||
      this.cancelSubscriptionMutation.isPending
    ) {
      return;
    }

    if (!(await showConfirm(t("payment_cancel_subscription_confirm")))) {
      return;
    }

    const result = await this.cancelSubscriptionMutation.mutateResult();
    if (!result.ok) {
      return;
    }

    this.accountStore.activePlanQuery.setData(result.data);
    await this.accountStore.activePlanQuery.invalidate();
  }
}
