import {BookingStatus} from "@/db/enums";

export interface AvailabilityWindow {
  tableId: string;
  tableName: string;
  seats: number;
  label?: string;
  datetime: string; // ISO
}

export interface GetBookingsQuery {
  datetime?: string;
}
