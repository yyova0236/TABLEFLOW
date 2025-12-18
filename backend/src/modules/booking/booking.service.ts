import {BookingRepo} from "./booking.repo";
import {AvailabilityWindow} from "./booking.types";

// TODO: optimisieren
export class BookingService {
  private repo = new BookingRepo();

  async getAvailableBookings(params: { datetime: string | undefined }): Promise<AvailabilityWindow[]> {
    const startDate = params.datetime ? new Date(params.datetime) : new Date();

    const tables = await this.repo.getTables();
    const bookings = await this.repo.getBookingsFrom(startDate);
    const windows: AvailabilityWindow[] = [];

    for (const table of tables) {
      let current = new Date(startDate);

      while (windows.length < 10) {
        const isBusy = bookings.some(
          b =>
            b.tableId === table.id &&
            current >= b.start &&
            current < b.end
        );

        if (!isBusy) {
          windows.push({
            tableId: table.id,
            tableName: table.name,
            seats: table.seats,
            datetime: current.toISOString()
          });
        }

        // 30 minutes
        current = new Date(current.getTime() + 30 * 60 * 1000);
      }
    }

    return windows.slice(0, 10);
  }
}