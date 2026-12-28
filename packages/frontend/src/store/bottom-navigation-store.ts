import { makeAutoObservable } from "mobx";
import { platform } from "../lib/platform/platform.ts";
import { screenStore } from "./screen-store.ts";

export type BottomNavigationTab =
  | "main"
  | "catalog"
  | "leaderboard"
  | "settings";

class BottomNavigationStore {
  constructor() {
    makeAutoObservable(this, {}, { autoBind: true });
  }

  get activeTab(): BottomNavigationTab | null {
    const screenType = screenStore.screen.type;

    if (screenType === "main") {
      return "main";
    }
    if (screenType === "leaderboard") {
      return "leaderboard";
    }
    if (screenType === "userSettings") {
      return "settings";
    }
    if (screenType === "deckCatalog") {
      return "catalog";
    }

    return null;
  }

  get isVisible() {
    return this.activeTab !== null;
  }

  navigate(tab: BottomNavigationTab) {
    if (tab === this.activeTab) {
      return;
    }

    platform.haptic("selection");

    if (tab === "main") {
      screenStore.push({ type: "main" }, { transition: "instant" });
      return;
    }
    if (tab === "leaderboard") {
      screenStore.push({ type: "leaderboard" }, { transition: "instant" });
      return;
    }
    if (tab === "settings") {
      screenStore.goToUserSettings({ transition: "instant" });
      return;
    }

    screenStore.push({ type: "deckCatalog" }, { transition: "instant" });
  }
}

export const bottomNavigationStore = new BottomNavigationStore();
