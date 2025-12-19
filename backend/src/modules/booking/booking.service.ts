import {Booking, dayOfWeek, Table} from "@/types";
import {BookingRepo} from "./booking.repo";
import {
  AvailabilityWindow,
  CreateBookingRequestDTO,
  CreateBookingResponseDTO,
  GetBookingsRequestDTO
} from "./booking.types";
import {dayMap, isTimeBigger, isTimeSmaller} from "@/utils";

// TODO: optimisieren
export class BookingService {
  private repo = new BookingRepo();

  private generateBookingCode(length = 8): string {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let result = "";

    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    return result;
  }

  async getAvailableBookings(params: GetBookingsRequestDTO): Promise<AvailabilityWindow[]> {
    const startDate: Date = params.datetime ? new Date(params.datetime) : new Date();
    const tables: Table[] = await this.repo.getTables();
    const bookings: Booking[] = await this.repo.getBookingsFrom(startDate);
    const windows: AvailabilityWindow[] = [];

    for (const table of tables) {
      let current = new Date(startDate);

      while (windows.length < 10) {
        const isBusy = bookings.some(b => b.tableId === table.id && current >= b.start && current < b.end);
        if (!isBusy) windows.push({...table, nextAvailable: current.toISOString()});
        // 30 minutes
        current = new Date(current.getTime() + 30 * 60 * 1000);
      }
    }

    return windows.slice(0, 10);
  }

  async createBooking(request: CreateBookingRequestDTO): Promise<CreateBookingResponseDTO> {
    // Date
    const start = new Date(request.datetime);
    if (isNaN(start.getTime())) throw new Error("Invalid datetime");
    const end = new Date(start.getTime() + 30 * 60 * 1000);

    // Working hours
    const day = dayMap[start.getDay()];
    if (!day) throw new Error("Invalid datetime");
    const openingHours = await this.repo.getOpeningHours(day);
    if (!openingHours || openingHours.openTime.getTime() === openingHours.closeTime.getTime())
      throw new Error("Restaurant is closed on this day");
    if (isTimeBigger(openingHours.openTime, start) || isTimeSmaller(openingHours.closeTime, end))
      throw new Error("Restaurant is closed on this time");

    // Table
    const table = await this.repo.getTableById(request.tableId);
    if (!table) throw new Error("Table not found");
    if (request.numberOfGuests > table.seats)
      throw new Error(`Number of guests exceeds table capacity. This table can accommodate only ${table.seats} people.`);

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

    return {
      bookingCode: booking.bookingCode,
      bookingId: booking.id,
      bookingTimeTo: booking.end.toISOString(),
    };
  }
}