import {BookingStatus} from "@/db/enums";
import {create} from "node:domain";
import {Booking} from "@/types";

export interface AvailabilityWindow {
  id: string;
  name: string;
  seats: number;
  label?: string | undefined;
  nextAvailable: string; // ISO
}

// Request DTO (from client)
export interface GetBookingsRequestDTO {
  datetime?: string | undefined;
}

// Request DTO (from client)
export interface CreateBookingRequestDTO {
  tableId: string;
  mainGuestName: string;
  mainGuestEmail: string;
  numberOfGuests: number;
  datetime: string; // ISO
}

export interface CreateBookingResponseDTO {
  bookingCode: string;
  bookingId: string;
  bookingTimeTo: string;
}

// service -> DB
export interface CreateBookingPayload extends Omit<Booking, "createdAt" | "id" | "status"> {}