import { Router } from 'express';

// controllers
import { BookingController } from './booking.controller';

const controller = new BookingController();

const router = Router();

router.get("/", controller.getAvailableBookings.bind(controller));

export default router;