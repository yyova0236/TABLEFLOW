import { Router } from 'express';

// controllers
import { BookingController } from './booking.controller';

import { auth } from "@/middleware/auth";

const controller = new BookingController();

const router = Router();

// available windows to create booking 
router.get("/available", controller.getAvailableBookings.bind(controller));
// all created bookings 
router.get("/", auth, controller.getAll.bind(controller));
router.get("/forWaiter", auth, controller.getForWaiter.bind(controller));
router.post("/", controller.createBooking.bind(controller));
router.delete("/:code", controller.cancelBooking.bind(controller));

export default router;