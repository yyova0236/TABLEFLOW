import {Restaurant} from "@/db";
import {DayOfWeek} from "@/db/enums";

export { DayOfWeek };

export type OpeningInterval = {
  openTime: string;  // "HH:mm"
  closeTime: string; // "HH:mm"
};

export type OpeningIntervalToUpdate = {
  openTime: Date;
  closeTime: Date;
}

export type WeekOpeningHours = Record<DayOfWeek, OpeningInterval>;

export type RestaurantInfo = Omit<Restaurant, "createdAt" | "updatedAt">;

export interface RestaurantUpdateRequest {
  name?: string;
  description?: string;
  street?: string;
  houseNumber?: string;
  postalCode?: string;
  city?: string;
  country?: string;
  phone?: string;
  fax?: string;
  email?: string;
}

export type OpeningHoursUpdateRequest = Record<DayOfWeek, OpeningIntervalToUpdate>;