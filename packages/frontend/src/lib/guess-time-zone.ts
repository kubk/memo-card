export function guessTimeZone() {
  return Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
}
