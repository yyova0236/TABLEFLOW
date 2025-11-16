import { Schema, model, Document } from "mongoose";
import { BookingStatus } from "db/enums";

export interface IBooking extends Document {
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

export const BookingModel = model<IBooking>("Booking", bookingSchema);
