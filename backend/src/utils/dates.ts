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

export const toMinutes = (d: Date) => d.getHours() * 60 + d.getMinutes();
export function isTimeBigger(d1: Date, d2: Date): boolean { return toMinutes(d1) > toMinutes(d2) }
export function isTimeBiggerEqual(d1: Date, d2: Date): boolean { return toMinutes(d1) >= toMinutes(d2) }
export function isTimeSmaller(d1: Date, d2: Date): boolean { return toMinutes(d1) < toMinutes(d2) }
export function isTimeSmallerEqual(d1: Date, d2: Date): boolean { return toMinutes(d1) <= toMinutes(d2) }
export function isTimeEqual(d1: Date, d2: Date): boolean { return toMinutes(d1) === toMinutes(d2) }