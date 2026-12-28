import googleIcon from "../../assets/login/google.svg";
import { Button } from "../../ui/button.tsx";
import { t } from "../../translations/t.ts";
import { LoadingSwap } from "../../ui/loading-swap.tsx";
import { TelegramIcon } from "../shared/telegram/telegram-icon.tsx";
import type { LoginFormStore } from "./login-form-store.ts";

export function LoginForm({
  store,
}: {
  store: Pick<
    LoginFormStore,
    | "isGoogleLoading"
    | "isTelegramLoading"
    | "hasTelegramError"
    | "signInWithGoogle"
    | "signInWithTelegram"
  >;
}) {
  return (
    // A container query, so the playground's phone frame gets the phone layout too
    <div className="@container flex min-h-full w-full flex-col">
      <div className="flex w-full flex-1 flex-col gap-3 px-[calc(1.5rem_-_var(--app-horizontal-padding,0rem))] pt-6 pb-8 text-text @md:m-auto @md:max-w-96 @md:flex-none @md:gap-8 @md:rounded-[0.6875rem] @md:bg-bg @md:p-6 @md:pb-6.5 @md:shadow">
        <div className="flex flex-1 flex-col items-center justify-center gap-3 @md:flex-none @md:-translate-x-2.75 @md:flex-row @md:gap-1.75">
          <img className="size-24 @md:size-12" src="/img/logo.png" alt="" />
          <h2 className="text-2xl font-semibold">MemoCard</h2>
        </div>
        <div className="flex w-full flex-col gap-3 @md:gap-5">
          <Button
            type="button"
            variant="outline"
            className="h-13.25 @md:h-11.25"
            disabled={store.isGoogleLoading}
            onClick={store.signInWithGoogle}
          >
            <LoadingSwap isLoading={store.isGoogleLoading}>
              <span className="flex items-center justify-center gap-2">
                <img className="size-5" src={googleIcon} alt="" />
                {t("login_google")}
              </span>
            </LoadingSwap>
          </Button>
          <Button
            type="button"
            variant="outline"
            className="h-13.25 @md:h-11.25"
            onClick={store.signInWithTelegram}
          >
            <LoadingSwap isLoading={store.isTelegramLoading}>
              <span className="flex items-center justify-center gap-2">
                <TelegramIcon className="size-5 rounded-full bg-[#26A5E4] text-white" />
                {t("login_telegram")}
              </span>
            </LoadingSwap>
          </Button>
          {store.hasTelegramError && (
            <p className="order-first text-center text-sm text-hint @md:order-none @md:text-start">
              {t("login_telegram_failed")}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
