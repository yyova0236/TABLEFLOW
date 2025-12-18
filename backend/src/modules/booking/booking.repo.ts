import {BookingDTO, TableDTO} from "@/types";
import {TableModel, BookingModel} from "@/db";

export class BookingRepo {
  async getTables(): Promise<TableDTO[]> {
    const result = await TableModel.find().lean().exec();
    return result.map(r => ({
      id: r._id.toString(),
      name: r.name,
      seats: r.seats,
      label: r.label
    }));
  }

  async getBookingsFrom(date: Date): Promise<BookingDTO[]> {
    const result = await BookingModel.find({reservation_end_time: { $gt: date }}).lean().exec();
    return result.map(r => ({
      id: r._id.toString(),
      bookingCode: r.booking_code,
      guestName: r.guest_name,
      guestEmail: r.guest_email,
      guestCount: r.guest_count,
      start: r.reservation_time,
      end: r.reservation_end_time,
      status: r.status,
      tableId: r.table_id.toString(),
      staffId: r.staff_id?.toString(),
      createdAt: r.created_at
    }));
  }
}