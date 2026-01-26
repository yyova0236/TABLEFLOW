import {Booking, Table} from "@/types";
import {BookingRepo} from "./booking.repo";
import {
  AvailabilityWindow,
  CreateBookingRequestDTO,
  CreateBookingResponseDTO,
  GetBookingsRequestDTO
} from "./booking.types";
import {dayMap, getClientAddress, isTimeInRange} from "@/utils";
import {MailerController} from "@/modules/mailer";
import { BookingNotFoundError, RestaurantIsNotWorkingError } from "@/utils/errors";
import { error } from "console";
import { BookingStatus } from "@/db/enums";
import { RestaurantRepo } from "@/modules/restaurant/restaurant.repo";

function formatDate(date: Date, locale: string, timeZone: string): string {
  return new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone,
  }).format(date);
}

function formatTime(date: Date, locale: string, timeZone: string): string {
  return new Intl.DateTimeFormat(locale, {
    hour: '2-digit',
    minute: '2-digit',
    timeZone,
  }).format(date);
}

// TODO: optimisieren
export class BookingService {
  private bookingDuration = 1800000;
  private repo = new BookingRepo();
  private restaurantRepo = new RestaurantRepo();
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
      throw new RestaurantIsNotWorkingError();
    }

    if (!isTimeInRange(start, openingHours.openTime, openingHours.closeTime) ||
      !isTimeInRange(end, openingHours.openTime, openingHours.closeTime)) {
      throw new RestaurantIsNotWorkingError();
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
    console.log("hasDatetime: ", hasDatetime);

    const start: Date = hasDatetime ? new Date(params.datetime!) : new Date();
    const end = new Date(start.getTime() + this.bookingDuration);

    console.log("start: ", start);
    console.log("end: ", end);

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
            current <= b.end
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

  async createBooking(request: CreateBookingRequestDTO, locale: string): Promise<CreateBookingResponseDTO> {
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

    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone; 
    const restaurant = await this.restaurantRepo.getInfo();
    const address = `${restaurant.street} ${restaurant.houseNumber}, ${restaurant.city}, ${restaurant.postalCode}, ${restaurant.country}`;

    await this.mailer.sendBookingConfirmationEmail({
      personName: request.mainGuestName,
      personEmail: request.mainGuestEmail,
      numberOfGuests: request.numberOfGuests,
      tableName: table.name,
      tableDetails: table.label ?? undefined,
      bookingCode,
      date: formatDate(start, locale, timeZone),
      time: formatTime(start, locale, timeZone),
      restaurantAddress: address,
      url: getClientAddress()
    })

    return {
      bookingCode: booking.bookingCode,
      bookingId: booking.id,
      bookingTimeTo: booking.end.toISOString(),
    };
  }

  async cancelBooking(bookingCode: string, locale: string): Promise<void> {
    const booking = await this.repo.getBookingByCode(bookingCode);
    const table = await this.repo.getTableById(booking.tableId);
    if (!table) throw new Error("Booking contains invalid data");
    await this.repo.deleteBooking(bookingCode);

    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone; 
    const restaurant = await this.restaurantRepo.getInfo();
    const address = `${restaurant.street} ${restaurant.houseNumber}, ${restaurant.city}, ${restaurant.postalCode}, ${restaurant.country}`;

    await this.mailer.sendCancelConfirmationEmail({
      personName: booking.guestName,
      personEmail: booking.guestEmail,
      numberOfGuests: booking.guestCount,
      tableName: table.name,
      tableDetails: table.label ?? undefined,
      bookingCode,
      date: formatDate(booking.start, locale, timeZone),
      time: formatTime(booking.start, locale, timeZone),
      restaurantAddress: address,
      url: getClientAddress()
    })
  }
}