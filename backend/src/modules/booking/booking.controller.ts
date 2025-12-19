import { Request, Response } from 'express';
import {BookingService} from "./booking.service";
import {AvailabilityWindow, CreateBookingRequestDTO} from "@/modules/booking/booking.types";
import {validateCreateBookingRequest} from "@/utils/validation";

export class BookingController {
  private service = new BookingService();

  async getAvailableBookings(req: Request, res: Response) {
    try {
      const { datetime } = req.query;
      const result: AvailabilityWindow[] = await this.service.getAvailableBookings({datetime: datetime as string | undefined});
      res.json({bookings: result});
    } catch (err: any) {
      console.error(err);
      res.status(500).json({ message: 'Failed to get bookings' });
    }
  }

  async createBooking(req: Request, res: Response) {
    try {
      const request = req.body as CreateBookingRequestDTO;
      const error = validateCreateBookingRequest(request);
      if (error) return res.status(400).json({error});
      const result = await this.service.createBooking(request);
      return res.status(201).json(result);
    } catch (err: any) {
      console.error(err);
      if (err instanceof Error && err.message.startsWith("Restaurant is closed"))
        return res.status(400).json({error: err.message});
      return res.status(500).json({ message: 'Failed to create booking' });
    }
  }
}