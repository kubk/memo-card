import { TrashIcon } from "lucide-react";
import { sharedProTitle } from "api";
import { t } from "../../../translations/t.ts";
import { td } from "../../../translations/td.tsx";
import { List } from "../../../ui/list.tsx";
import { LoadingSwap } from "../../../ui/loading-swap.tsx";
import { ProIcon } from "../../../ui/pro-icon.tsx";
import type { ChatGptStore } from "../store/chat-gpt-store.ts";

export function ChatGptSubscription({ store }: { store: ChatGptStore }) {
  const paidUntil = store.accountStore.paidUntil;

  if (!store.accountStore.plan || !paidUntil) {
    return null;
  }

  return (
    <>
      <List
        animateTap={false}
        items={[
          {
            icon: <ProIcon />,
            text: (
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-text">
                  {sharedProTitle}
                </span>
                <span className="text-xs text-hint">
                  {td(store.planDateMessageKey, {
                    date: () => <bdi>{paidUntil}</bdi>,
                  })}
                </span>
              </div>
            ),
            isDisabled: true,
          },
          ...(store.accountStore.canCancelSubscription
            ? [
                {
                  icon: (
                    <div className="pl-2 pr-1.5">
                      <TrashIcon className="size-4 text-danger" />
                    </div>
                  ),
                  text: (
                    <LoadingSwap
                      className="text-danger [&_svg]:size-4"
                      isLoading={store.cancelSubscriptionMutation.isPending}
                    >
                      <span className="text-sm text-danger">
                        {t("payment_cancel_subscription")}
                      </span>
                    </LoadingSwap>
                  ),
                  isDisabled: store.cancelSubscriptionMutation.isPending,
                  onClick: store.cancelSubscription,
                },
              ]
            : []),
        ]}
      />
      {store.cancelSubscriptionMutation.error ? (
        <p className="mt-2 px-3 text-xs text-danger">
          {t("payment_cancel_subscription_error")}
        </p>
      ) : null}
    </>
  );
}
