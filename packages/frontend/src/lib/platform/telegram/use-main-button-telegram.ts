import { autorun } from "mobx";
import { UseMainButtonType } from "../platform.ts";
import { useEffect } from "preact/compat";
import { getWebApp } from "./telegram-web-app.ts";
import { overlayStore } from "../../../store/overlay-store.ts";

const disabledOpacity = 0.4;

const mixColors = (color: string, background: string) => {
  const getChannels = (hex: string) =>
    [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16));
  const backgroundChannels = getChannels(background);
  return `#${getChannels(color)
    .map((channel, index) =>
      Math.round(
        channel * disabledOpacity +
          backgroundChannels[index] * (1 - disabledOpacity),
      )
        .toString(16)
        .padStart(2, "0"),
    )
    .join("")}`;
};

// Telegram doesn't dim an inactive button by itself
const setMainButtonDisabled = (isDisabled: boolean) => {
  const { MainButton, bottomBarColor } = getWebApp();
  // False brings back the colors of the theme
  MainButton.setParams({
    is_active: !isDisabled,
    color: false,
    text_color: false,
  });
  if (isDisabled) {
    MainButton.setParams({
      color: mixColors(MainButton.color, bottomBarColor),
      text_color: mixColors(MainButton.textColor, bottomBarColor),
    });
  }
};

export const useMainButtonTelegram: UseMainButtonType = (
  text,
  onClick,
  condition,
  deps = [],
  options,
) => {
  const hideMainButton = () => {
    getWebApp().MainButton.hide();
    getWebApp().MainButton.offClick(onClick);
    getWebApp().MainButton.hideProgress();
    if (options?.isDisabled) {
      setMainButtonDisabled(false);
    }
  };

  useEffect(() => {
    const stopAutoRun = autorun(() => {
      if (
        overlayStore.isHidingMainButton(options?.isAboveBottomSheet) ||
        (condition !== undefined && !condition())
      ) {
        hideMainButton();
        return;
      }

      getWebApp().MainButton.show();
      getWebApp().MainButton.setText(typeof text === "string" ? text : text());
      getWebApp().MainButton.onClick(onClick);
      if (options?.isDisabled) {
        setMainButtonDisabled(options.isDisabled());
      }
      if (options?.hasShineEffect) {
        getWebApp().MainButton.hasShineEffect = true;
      }
    });

    return () => {
      stopAutoRun();
      hideMainButton();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
};
