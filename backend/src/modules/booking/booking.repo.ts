import {Booking, Booking as BookingDTO, DayOfWeek, Table as TableDTO} from "@/types";
import {TableModel, BookingModel, OpeningHours, OpeningHoursModel, IBooking} from "@/db";
import {BookingStatus} from "@/db/enums";
import {CreateBookingPayload} from "./booking.types";
import {Types} from "mongoose";
import { BookingNotFoundError } from "@/utils/errors";

export class BookingRepo {

  private normalizeBooking(booking: IBooking): Booking {
    return {
          id: booking._id.toString(),
          tableId: booking.tableId.toString(),
          staffId: booking.staffId? booking.staffId.toString(): undefined,
          bookingCode: booking.bookingCode, 
          guestName: booking.guestName,
          guestCount: booking.guestCount,
          guestEmail: booking.guestEmail,
          start: booking.start,
          end: booking.end,
          status: booking.status,
          createdAt: booking.createdAt
        }
  }

  async getAll(): Promise<Booking[]> {
    const result = await BookingModel.find().exec();
    return result.map(r => this.normalizeBooking(r));
  }

  async getAllForStatus(status: BookingStatus): Promise<Booking[]> {
    const result = await BookingModel.find({status}).exec();
    return result.map(r => this.normalizeBooking(r));
  }

  async getBookingByCode(bookingCode: string): Promise<Booking> {
    const result = await BookingModel.findOne({bookingCode}).exec();
    if (!result) throw new BookingNotFoundError();
    return this.normalizeBooking(result);
  }

  async getTables(): Promise<TableDTO[]> {
    const result = await TableModel.find().lean().exec();
    return result.map(r => ({
      ...r,
      id: r._id.toString(),
    }));
  }

  async getBookingsFrom(date: Date): Promise<BookingDTO[]> {
    const result = await BookingModel.find({reservation_end_time: { $gt: date }}).lean().exec();
    return result.map(r => ({
      ...r,
      id: r._id.toString(),
      tableId: r.tableId.toString(),
      staffId: r.staffId?.toString(),
    }));
  }

  async getTableById(id: string): Promise<TableDTO> {
    const result = await TableModel.findById(id).lean().exec();
    if (!result) throw new Error("Table not found");
    return {...result, id: result._id.toString()};
  }

  async createBooking(data: CreateBookingPayload ): Promise<BookingDTO> {
    const result = await BookingModel.create({
      ...data,
      status: BookingStatus.availablePending,
      tableId: new Types.ObjectId(data.tableId),
    });

    if (!result) throw new Error("Booking was not created");

    const booking = result.toObject();

    return {
      ...booking,
      id: booking._id.toString(),
      tableId: booking.tableId.toString(),
      staffId: booking.staffId?.toString(),
    };
  }

  async getOpeningHours(day: DayOfWeek): Promise<OpeningHours> {
    const result = await OpeningHoursModel.findOne({dayOfWeek: day}).lean().exec();
    if (!result) throw new Error("Opening Hours not found");
    return result;
  }

  async deleteBooking(bookingCode: string) : Promise<void> {
    const result = await BookingModel.deleteOne({ bookingCode }).exec();
    if (!result.deletedCount) throw new BookingNotFoundError();
  }
}