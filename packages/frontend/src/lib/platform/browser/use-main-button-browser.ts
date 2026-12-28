import { platform, UseMainButtonType } from "../platform.ts";
import { BrowserPlatform } from "./browser-platform.ts";
import { action, autorun, runInAction } from "mobx";
import { assert } from "api";
import { useEffect } from "preact/compat";

export const useMainButtonBrowser: UseMainButtonType = (
  text,
  onClick,
  condition,
  deps = [],
  options,
) => {
  const hideMainButton = action(() => {
    assert(platform instanceof BrowserPlatform);
    platform.hideMainButton();
  });

  useEffect(() => {
    const stopAutoRun = autorun(() => {
      if (condition !== undefined && !condition()) {
        hideMainButton();
        return;
      }

      const buttonText = typeof text === "string" ? text : text();
      const isDisabled = options?.isDisabled?.();

      runInAction(() => {
        assert(platform instanceof BrowserPlatform);
        platform.showMainButton(
          buttonText,
          onClick,
          condition,
          options?.isAboveBottomSheet,
          isDisabled,
        );
      });
    });

    return () => {
      hideMainButton();
      stopAutoRun();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
};
