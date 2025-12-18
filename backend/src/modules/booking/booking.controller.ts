import { Request, Response } from 'express';
import {BookingService} from "./booking.service";

export class BookingController {
  private service = new BookingService();


  async getAvailableBookings(req: Request, res: Response) {
    try {
      const { datetime } = req.query;

      const result = await this.service.getAvailableBookings({datetime: datetime as string | undefined});

      res.json(result);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: 'Failed to get bookings' });
    }
  }
}