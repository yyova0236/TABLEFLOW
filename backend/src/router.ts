import { Router, Request, Response } from 'express';

// routers
import {menuRouter} from "@/modules/menu";
import {guestRouter} from "@/modules/guest";
// YANA import {bookingRouter} from "@/modules/booking";

// main router
const router = Router();

router.use("/menu", menuRouter);
router.use("/guest", guestRouter);
// YANA router.use("/bookings", bookingRouter);

/* Server test. */
router.get('/', (req: Request, res: Response) => {
  res.send('index');
});

// routes

export default router;