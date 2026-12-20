import { useState } from "preact/compat";
import { type RouterOutput } from "api";
import { makeMutation, makeQuery } from "mobx-query-lite";
import { formatPaidUntil } from "../src/screens/pro/format-paid-until.tsx";
import { ChatGptScreen } from "../src/screens/mcp-settings/chat-gpt-screen.tsx";
import { ChatGptStore } from "../src/screens/mcp-settings/store/chat-gpt-store.ts";
import { ProPage } from "../src/screens/pro/pro-page.tsx";
import { BrowserMainButton } from "../src/screens/shared/browser-platform/browser-main-button.tsx";
import { Toasts } from "../src/screens/shared/snackbar/toasts.tsx";
import { Tabs, TabsList, TabsTrigger } from "../src/ui/shadcn/tabs.tsx";
import { PropGroup, RadioProp } from "./ui/prop-controls.tsx";
import { PropsPanel } from "./ui/props-panel.tsx";

const PLUGIN_URL =
  "https://chatgpt.com/plugins/plugin_asdk_app_6abcc5247498819197fc962c9543368a";

const PRO_PAGE_STATES = [
  { id: "unpaid", label: "Unpaid" },
  { id: "paid-not-connected", label: "Paid and not connected" },
  { id: "paid-just-connected", label: "Paid and just connected" },
  { id: "paid-connected", label: "Paid and connected" },
] as const;

type ProPageState = (typeof PRO_PAGE_STATES)[number]["id"];
const BILLING_TYPES = [
  { id: "subscription", label: "Subscription" },
  { id: "one-off", label: "One-off" },
] as const;
type BillingType = (typeof BILLING_TYPES)[number]["id"];

let fakeQueryId = 0;
type ActivePlanResponse = RouterOutput["activePlan"];
type ConnectionsResponse = RouterOutput["mcpOAuth"]["connections"];

function isProPageState(value: string): value is ProPageState {
  return PRO_PAGE_STATES.some((state) => state.id === value);
}

function isBillingType(value: string): value is BillingType {
  return BILLING_TYPES.some((type) => type.id === value);
}

function createFakeChatGptStore(state: ProPageState, billingType: BillingType) {
  const connections: ConnectionsResponse = {
    pluginUrl: PLUGIN_URL,
    connections:
      state === "paid-connected" || state === "paid-just-connected"
        ? [{ id: "grant", name: "ChatGPT", createdAt: 1797744000 }]
        : [],
  };
  const connectionsQuery = makeQuery<ConnectionsResponse>(
    {
      key: `playground-chatgpt-connections-${fakeQueryId++}`,
      query: async () => connections,
    },
    { staleTime: Infinity },
  );
  connectionsQuery.setData(connections);

  let fakePlan: ActivePlanResponse["plan"] =
    state === "unpaid"
      ? null
      : {
          type: "pro",
          until_date: "2027-03-29T00:00:00.000Z",
          subscription:
            billingType === "subscription" ? { willRenew: true } : null,
        };
  const activePlanQuery = makeQuery<ActivePlanResponse>(
    {
      key: `playground-active-plan-${fakeQueryId++}`,
      query: async () => ({ plan: fakePlan }),
    },
    { staleTime: Infinity },
  );
  activePlanQuery.setData({ plan: fakePlan });
  const fakeUserStore = {
    activePlanQuery,
    get plan() {
      return activePlanQuery.data?.plan ?? null;
    },
    get paidUntil() {
      const plan = this.plan;
      return plan ? formatPaidUntil(plan.until_date) : null;
    },
    get canCancelSubscription() {
      return this.plan?.subscription?.willRenew ?? false;
    },
  };

  const store = new ChatGptStore(
    connectionsQuery,
    fakeUserStore,
    makeMutation(async () => {
      if (fakePlan?.subscription) {
        fakePlan = { ...fakePlan, subscription: { willRenew: false } };
      }

      return { plan: fakePlan };
    }),
  );
  store.isConnectingHere = state === "paid-just-connected";
  return store;
}

export function ProPagePlayground() {
  const [preview, setPreview] = useState<{
    state: ProPageState;
    billingType: BillingType;
    store: ChatGptStore;
  }>(() => ({
    state: "paid-connected",
    billingType: "subscription",
    store: createFakeChatGptStore("paid-connected", "subscription"),
  }));

  const changeState = (value: string) => {
    if (!isProPageState(value)) {
      return;
    }

    setPreview({
      state: value,
      billingType: preview.billingType,
      store: createFakeChatGptStore(value, preview.billingType),
    });
  };

  const changeBillingType = (value: string) => {
    if (!isBillingType(value)) {
      return;
    }

    setPreview({
      state: preview.state,
      billingType: value,
      store: createFakeChatGptStore(preview.state, value),
    });
  };

  return (
    <>
      {preview.state === "unpaid" ? (
        <div className="h-full w-full overflow-y-auto">
          <ProPage />
        </div>
      ) : (
        <ChatGptScreen
          key={`${preview.state}-${preview.billingType}`}
          store={preview.store}
        />
      )}
      <BrowserMainButton />
      <Toasts />
      <PropsPanel>
        <PropGroup label="State">
          <RadioProp
            id="pro-page-state"
            options={PRO_PAGE_STATES}
            value={preview.state}
            onValueChange={changeState}
          />
        </PropGroup>
        {preview.state === "paid-connected" ? (
          <>
            <PropGroup label="Billing">
              <Tabs
                className="w-full"
                value={preview.billingType}
                onValueChange={changeBillingType}
              >
                <TabsList className="grid h-auto w-full grid-cols-2 gap-1 rounded-lg bg-muted p-1">
                  {BILLING_TYPES.map((option) => (
                    <TabsTrigger
                      className="h-auto min-h-9 whitespace-normal px-2 py-2 text-center data-[state=active]:text-link"
                      key={option.id}
                      value={option.id}
                    >
                      {option.label}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </Tabs>
            </PropGroup>
          </>
        ) : null}
      </PropsPanel>
    </>
  );
}
