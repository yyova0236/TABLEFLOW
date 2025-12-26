import {Booking, Table} from "@/types";
import {BookingRepo} from "./booking.repo";
import {
  AvailabilityWindow,
  CreateBookingRequestDTO,
  CreateBookingResponseDTO,
  GetBookingsRequestDTO
} from "./booking.types";
import {dayMap, isTimeInRange} from "@/utils";
import {MailerController} from "@/modules/mailer";
import { RestaurantIsNotWorkingError } from "@/utils/errors";
import { error } from "console";
import { BookingStatus } from "@/db/enums";

// TODO: optimisieren
export class BookingService {
  private bookingDuration = 1800000;
  private repo = new BookingRepo();
  private mailer = new MailerController();

  private generateBookingCode(length = 8): string {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let result = "";

    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    return result;
  }

  private async validateBookingTime(start: Date, end: Date) {
    const day = dayMap[start.getDay()];
    if (!day) throw new Error("Invalid datetime");

    const openingHours = await this.repo.getOpeningHours(day);
    if (!openingHours || openingHours.openTime === openingHours.closeTime) {
      throw new RestaurantIsNotWorkingError;
    }

    if (!isTimeInRange(start, openingHours.openTime, openingHours.closeTime) ||
      !isTimeInRange(end, openingHours.openTime, openingHours.closeTime)) {
      throw new RestaurantIsNotWorkingError;
    }
  }

  private validateTable(table: Table, guests: number) {
    if (!table) throw new Error("Table not found");
    if (guests > table.seats)
      throw new Error(`Number of guests exceeds table capacity. This table can accommodate only ${table.seats} people.`);
  }

  async getAll(status: BookingStatus | undefined): Promise<Booking[]> {
    if (status) return await this.repo.getAllForStatus(status);
    else return await this.repo.getAll();
  }

  async getAvailableBookings(params: GetBookingsRequestDTO): Promise<AvailabilityWindow[]> {
    const hasDatetime = !!params.datetime;

    const start: Date = hasDatetime ? new Date(params.datetime!) : new Date();
    const end = new Date(start.getTime() + this.bookingDuration);

    await this.validateBookingTime(start, end);

    const tables: Table[] = await this.repo.getTables();
    const bookings: Booking[] = await this.repo.getBookingsFrom(start);

    const windows: AvailabilityWindow[] = [];
    const limit = hasDatetime ? Infinity : 10;

    for (const table of tables) {
      let current = new Date(start);

      while (current < end && windows.length < limit) {
        const isBusy = bookings.some(
          b =>
            b.tableId === table.id &&
            current >= b.start &&
            current < b.end
        );

        if (!isBusy) {
          windows.push({
            ...table,
            nextAvailable: current.toISOString(),
          });
        }

        current = new Date(current.getTime() + this.bookingDuration);
      }
    }
    return windows;
  }

  async createBooking(request: CreateBookingRequestDTO): Promise<CreateBookingResponseDTO> {
    // Date
    const start = new Date(request.datetime);
    if (isNaN(start.getTime())) throw new Error("Invalid datetime");
    const end = new Date(start.getTime() + this.bookingDuration);

    // Working hours
    await this.validateBookingTime(start, end);

    // Table
    const table = await this.repo.getTableById(request.tableId);
    this.validateTable(table, request.numberOfGuests);

    const bookingCode = this.generateBookingCode();

    const booking = await this.repo.createBooking({
      tableId: request.tableId,
      guestName: request.mainGuestName,
      guestEmail: request.mainGuestEmail,
      guestCount: request.numberOfGuests,
      start,
      end,
      bookingCode,
    });

    await this.mailer.sendBookingConfirmationEmail({
      personName: request.mainGuestName,
      personEmail: request.mainGuestEmail,
      numberOfGuests: request.numberOfGuests,
      tableName: table.name,
      bookingCode,
      start,
      end,
    })

    return {
      bookingCode: booking.bookingCode,
      bookingId: booking.id,
      bookingTimeTo: booking.end.toISOString(),
    };
  }

  async cancelBooking(bookingCode: string): Promise<void> {
    await this.repo.deleteBooking(bookingCode);
  }
}