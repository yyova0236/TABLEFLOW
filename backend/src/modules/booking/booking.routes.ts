import { Router } from 'express';

// controllers
import { BookingController } from './booking.controller';

const controller = new BookingController();

const router = Router();

// YANA router.get("/available", controller.getAvailableBookings.bind(controller));
router.get("/", controller.getAvailableBookings.bind(controller));
router.post("/", controller.createBooking.bind(controller));

export default router;