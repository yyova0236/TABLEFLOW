import {Booking} from "@/db";
import { Schema, model, Document } from "mongoose";
import { BookingStatus } from "db/enums";

export interface IBooking extends Booking, Document {}

const bookingSchema = new Schema<IBooking>({
  bookingCode: { type: String, required: true, unique: true },
  guestName: { type: String, required: true },
  guestEmail: { type: String, required: true },
  guestCount: { type: Number, required: true },
  start: { type: Date, required: true },
  end: { type: Date, required: true },
  status: {
    type: String,
    enum: Object.values(BookingStatus),
    default: BookingStatus.availablePending,
    required: true,
  },
  tableId: { type: Schema.Types.ObjectId, ref: "Table", required: true },
  staffId: { type: Schema.Types.ObjectId, ref: "Staff" },
  createdAt: { type: Date, default: () => new Date() },
});

bookingSchema.index({
  tableId: 1,
  start: 1,
  end: 1
});

export const BookingModel = model<IBooking>("Booking", bookingSchema);
