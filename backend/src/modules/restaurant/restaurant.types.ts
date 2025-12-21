import {Restaurant} from "@/db";
import {DayOfWeek} from "@/db/enums";

export type OpeningInterval = {
  openTime: string;  // "HH:mm"
  closeTime: string; // "HH:mm"
};

export type WeekOpeningHours = Record<DayOfWeek, OpeningInterval>;

export type RestaurantInfo = Omit<Restaurant, "createdAt" | "updatedAt">;