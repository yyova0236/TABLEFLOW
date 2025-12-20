import {dayOfWeek} from "@/types";

export const dayMap: dayOfWeek[] = [
  "sunday",
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
] as const;

export function timeToMinutes(time: string): number {
  const [h, m] = time.split(':').map(Number);
  if (!h || !m) throw new Error("Invalid date");
  return h * 60 + m;
}
export function dateToMinutes(d: Date) { return d.getHours() * 60 + d.getMinutes() }
export function isTimeBigger(d1: Date, d2: Date): boolean { return dateToMinutes(d1) > dateToMinutes(d2) }
export function isTimeBiggerEqual(d1: Date, d2: Date): boolean { return dateToMinutes(d1) >= dateToMinutes(d2) }
export function isTimeSmaller(d1: Date, d2: Date): boolean { return dateToMinutes(d1) < dateToMinutes(d2) }
export function isTimeSmallerEqual(d1: Date, d2: Date): boolean { return dateToMinutes(d1) <= dateToMinutes(d2) }
export function isTimeEqual(d1: Date, d2: Date): boolean { return dateToMinutes(d1) === dateToMinutes(d2) }

export function isTimeInRange(time: string | Date, start: string | Date, end: string | Date): boolean {
  const t = typeof time === "string"? timeToMinutes(time): dateToMinutes(time);
  const s = typeof start === "string"? timeToMinutes(start): dateToMinutes(start);
  const e = typeof end === "string"? timeToMinutes(end): dateToMinutes(end);

  if (s <= e) return t >= s && t <= e;
  return t >= s || t <= e;
}
