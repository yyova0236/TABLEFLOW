import {Booking} from "@/types";
import { Schema, model, Document } from "mongoose";
import { BookingStatus } from "db/enums";

export interface IBooking extends Booking, Document {}

const bookingSchema = new Schema<IBooking>({
  booking_code: { type: String, required: true, unique: true },
  guest_name: { type: String, required: true },
  guest_email: { type: String, required: true },
  guest_count: { type: Number, required: true },
  reservation_time: { type: Date, required: true },
  reservation_end_time: { type: Date, required: true },
  status: {
    type: String,
    enum: Object.values(BookingStatus),
    default: BookingStatus.available_pending,
    required: true,
  },
  table_id: { type: Schema.Types.ObjectId, ref: "Table", required: true },
  staff_id: { type: Schema.Types.ObjectId, ref: "Staff" },
  created_at: { type: Date, default: () => new Date() },
});

bookingSchema.index({
  table_id: 1,
  reservation_time: 1,
  reservation_end_time: 1
});

export const BookingModel = model<IBooking>("Booking", bookingSchema);
