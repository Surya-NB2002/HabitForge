import { format, subDays } from "date-fns";

export const DATE_FORMAT = "yyyy-MM-dd";

export function toISODate(date: Date): string {
  return format(date, DATE_FORMAT);
}

export function getTodayISODate(): string {
  return toISODate(new Date());
}

export function getLastDays(count: number): string[] {
  return Array.from({ length: count }, (_, index) =>
    toISODate(subDays(new Date(), count - index - 1)),
  );
}
