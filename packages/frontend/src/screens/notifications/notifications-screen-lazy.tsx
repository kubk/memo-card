import { lazy, Suspense } from "preact/compat";
import { FullScreenLoader } from "../../ui/full-screen-loader.tsx";

const NotificationsScreen = lazy(() =>
  import("./notifications-screen.tsx").then((module) => ({
    default: module.NotificationsScreen,
  })),
);

export const NotificationsScreenLazy = () => {
  return (
    <Suspense fallback={<FullScreenLoader />}>
      <NotificationsScreen />
    </Suspense>
  );
};
