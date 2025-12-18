import { Router } from 'express';
import {bookingRouter} from "@/modules/booking";

const router = Router();

router.use("/bookings", bookingRouter);

export default router;