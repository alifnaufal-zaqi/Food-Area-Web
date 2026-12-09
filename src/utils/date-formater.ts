export function formatISODateTimeToLocaleDate(dateStr: string) {
  const date = new Date(dateStr);

  return Intl.DateTimeFormat("id-ID", {
    weekday: "short",
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(date);
}
