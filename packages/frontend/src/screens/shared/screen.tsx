import { ReactNode } from "preact/compat";
import { cn } from "../../ui/cn.ts";
import { BrowserBackButton } from "./browser-platform/browser-back-button.tsx";
import { platform } from "../../lib/platform/platform.ts";
import { BrowserPlatform } from "../../lib/platform/browser/browser-platform.ts";
import { TelegramPlatform } from "../../lib/platform/telegram/telegram-platform.ts";

type Props = {
  children: ReactNode;
  title?: string;
  subtitle?: ReactNode;
  headerRight?: ReactNode;
  centered?: boolean;
};

export function Screen(props: Props) {
  const { children, title, subtitle, headerRight, centered } = props;

  const isTelegram = platform instanceof TelegramPlatform;
  const isTelegramMobile = isTelegram && platform.isMobile;

  return (
    <div
      className={cn(
        "flex flex-col gap-2 relative",
        // Padding rather than margin keeps a full-height screen from overflowing its scroll container
        centered
          ? cn(
              "box-border min-h-full",
              platform instanceof BrowserPlatform
                ? "pb-20"
                : isTelegram
                  ? "pb-5"
                  : "pb-4",
            )
          : cn(
              platform instanceof BrowserPlatform ? "mb-20" : "mb-4",
              isTelegram && "pb-1",
            ),
      )}
    >
      <div
        className={cn(
          "relative",
          isTelegramMobile &&
            // slop-police-ignore no-px-lengths -- aligns the title with Telegram's header, which doesn't scale
            "mt-[calc(10px_-_var(--app-top-offset))] min-h-[calc(var(--app-top-offset)_-_10px)]",
        )}
      >
        {!isTelegram && (
          <div className="absolute -top-1">
            <BrowserBackButton className="ml-2" />
          </div>
        )}
        {title && <h3 className="text-center text-lg">{title}</h3>}
        {headerRight ? (
          <div
            className={cn(
              "absolute z-20",
              isTelegram ? "right-0 top-0" : "right-1 -top-1",
            )}
          >
            {headerRight}
          </div>
        ) : null}
        {subtitle}
      </div>
      <div
        className={cn(
          "flex flex-col gap-2",
          !isTelegram && "py-1",
          centered && "flex-1 justify-center",
        )}
      >
        {children}
      </div>
    </div>
  );
}
