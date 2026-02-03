import e, { Request, Response } from 'express';
import {BookingService} from "./booking.service";
import {AvailabilityWindow, CreateBookingRequestDTO} from "./booking.types";
import {validateCreateBookingRequest} from "@/utils/validation";
import { BookingNotFoundError, RestaurantIsNotWorkingError } from '@/utils/errors';
import { BookingStatus } from '@/db/enums';
import { start } from 'repl';

export class BookingController {
  private service = new BookingService();
  private allowedBookingStatuses = Object.values(BookingStatus);

  async getAvailableBookings(req: Request, res: Response) {
    try {
      const { datetime } = req.query;
      const result: AvailabilityWindow[] = await this.service.getAvailableBookings({datetime: datetime as string | undefined});
      res.json({bookings: result});
    } catch (err: any) {
      console.error(err);
      if (err instanceof RestaurantIsNotWorkingError)
        return res.status(400).json({error: err.message});
      res.status(500).json({ message: 'Failed to get bookings' });
    }
  }

  async createBooking(req: Request, res: Response) {
    try {
      const request = req.body as CreateBookingRequestDTO;
      const error = validateCreateBookingRequest(request);
      if (error) return res.status(400).json({error});
      // TODO: change to data from front
      const locale = req.headers['accept-language']?.split(',')[0] || 'en-US';
      const result = await this.service.createBooking(request, locale);
      return res.status(201).json(result);
    } catch (err: any) {
      console.error(err);
      if (err instanceof RestaurantIsNotWorkingError)
        return res.status(400).json({error: err.message});
      return res.status(500).json({ message: 'Failed to create booking' });
    }
  }

  async cancelBooking(req: Request, res: Response): Promise<Response> {
    try {
      const {code} = req.params;
      if (!code) return res.status(400).json({message: "booking code is needed to cancel reservation"});
      // TODO: change to data from front
      const locale = req.headers['accept-language']?.split(',')[0] || 'en-US';
      await this.service.cancelBooking(code, locale);
      return res.status(200).json({message: "Booking cancelled successfully"});
    } catch (err: any) {
      console.error(err);
      if (err instanceof BookingNotFoundError) return res.status(403).json({message: "Invalid booking code"});
      return res.status(500).json({message: "Unexpected error"});
    }
  }

  async getAll(req: Request, res: Response): Promise<Response> {
    try {
      const status = req.query.status as BookingStatus | undefined;
      if (status && !this.allowedBookingStatuses.includes(status)) return res.status(400).json({message: "Unknown status"})
      const bookings = await this.service.getAll(status);
      return res.status(200).json({bookings: bookings});
    } catch (err: any) {
      console.error(err);
      return res.status(500).json({message: err instanceof Error? err.message: "Unexpected error"});
    }
  }

  async getForWaiter(req: Request, res: Response): Promise<Response> {
    try {
      const availablePendingBookings = await this.service.getAll(BookingStatus.availablePending);
      const acceptedBookings = await this.service.getAll(BookingStatus.accepted);
      const inProgressBookings = await this.service.getAll(BookingStatus.inProgress);
      const bookings = await Promise.all([
        ...availablePendingBookings,
        ...acceptedBookings,
        ...inProgressBookings
      ].map(async (booking) => {
        const table = await this.service.getTable(booking.tableId)
        return {
          id: booking.id,
          guestName: booking.guestName,
          guestEmail: booking.guestEmail,
          guestCount: booking.guestCount,
          bookingCode: booking.bookingCode,
          start: booking.start,
          end: booking.end,
          status: booking.status,
          tableName: table.name,
          seats: table.seats
        };
      }));

      return res.status(200).json({bookings: bookings});
    } catch (err: any) {
      console.error(err);
      return res.status(500).json({message: err instanceof Error? err.message: "Unexpected error"});
    }
  }
}