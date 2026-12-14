import { lazy, Suspense } from "preact/compat";
import { FullScreenLoader } from "../../ui/full-screen-loader.tsx";

const DailyCardLimitScreen = lazy(() =>
  import("./daily-card-limit-screen.tsx").then((module) => ({
    default: module.DailyCardLimitScreen,
  })),
);

export const DailyCardLimitScreenLazy = () => {
  return (
    <Suspense fallback={<FullScreenLoader />}>
      <DailyCardLimitScreen />
    </Suspense>
  );
};
