import {BookingStatus} from "@/db/enums";
import {Schema} from "mongoose";

export interface Table {
  name: string;
  seats: number;
  label?: string | undefined;
}

export interface TableDTO extends Table{
  id: string;
}

export interface Booking {
  booking_code: string;
  guest_name: string;
  guest_email: string;
  guest_count: number;
  reservation_time: Date;
  reservation_end_time: Date;
  status: BookingStatus;
  table_id: Schema.Types.ObjectId;
  staff_id?: Schema.Types.ObjectId;
  created_at: Date;
}

export interface BookingDTO {
  id: string;
  bookingCode: string;
  guestName: string;
  guestEmail: string;
  guestCount: number;
  start: Date;        // reservation_time
  end: Date;          // reservation_end_time
  status: BookingStatus;
  tableId: string;    // ObjectId
  staffId?: string | undefined;   // ObjectId
  createdAt: Date;
}