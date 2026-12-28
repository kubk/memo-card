import type { ReactNode } from "preact/compat";
import { Screen } from "./screen.tsx";

type Props = {
  header: ReactNode;
  children: ReactNode;
};

// The rows go down to the thumb, a wide screen keeps them next to the header
export function FeatureScreen({ header, children }: Props) {
  return (
    <Screen centered>
      <div className="flex flex-1 flex-col justify-center md:flex-none">
        {header}
      </div>
      <div className="pb-4 md:pb-0">{children}</div>
    </Screen>
  );
}
