import { act } from "preact/test-utils";
import { createRoot } from "preact/compat/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ScreenStore } from "../../store/screen-store.ts";
import { MainHeader } from "../deck-list/main-header.tsx";
import { SearchScreen } from "./search-screen.tsx";

const mocks = vi.hoisted(() => ({
  screenStore: null as unknown as ScreenStore,
}));

vi.mock("../../store/screen-store.ts", async (importOriginal) => {
  const original =
    await importOriginal<typeof import("../../store/screen-store.ts")>();
  mocks.screenStore = new original.ScreenStore({ enableUrlSync: false });
  return { ...original, screenStore: mocks.screenStore };
});

vi.mock("../deck-list/add-menu.tsx", () => ({ AddMenu: () => null }));

function TestApp() {
  return mocks.screenStore.screen.type === "globalSearch" ? (
    <SearchScreen />
  ) : (
    <MainHeader />
  );
}

describe("SearchScreen", () => {
  let container: HTMLDivElement;
  let root: ReturnType<typeof createRoot>;

  beforeEach(async () => {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    await act(async () => {
      root.render(<TestApp />);
    });
  });

  afterEach(async () => {
    await act(async () => {
      root.unmount();
    });
    container.remove();
  });

  it("focuses the input before the tap on the search button ends", () => {
    container.querySelector("button")?.click();

    expect(document.activeElement?.id).toBe("global-search-input");
  });
});
