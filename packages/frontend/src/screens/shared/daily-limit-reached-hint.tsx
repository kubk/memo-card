import { Hint } from "../../ui/hint.tsx";
import { t } from "../../translations/t.ts";

export function DailyLimitReachedHint() {
  return (
    <Hint>
      <div>{t("daily_limit_reached_title")}</div>
      <div>{t("daily_limit_reached_message")}</div>
    </Hint>
  );
}
