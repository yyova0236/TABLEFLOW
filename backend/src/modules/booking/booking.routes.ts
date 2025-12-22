import { Router } from 'express';

// controllers
import { BookingController } from './booking.controller';

const controller = new BookingController();

const router = Router();

router.get("/", controller.getAvailableBookings.bind(controller));
router.post("/", controller.createBooking.bind(controller));
router.delete("/:code", controller.cancelBooking.bind(controller));

export default router;