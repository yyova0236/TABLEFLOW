import { Router, Request, Response } from 'express';

// routers
import {menuRouter} from "@/modules/menu";
import {guestRouter} from "@/modules/guest";

// main router
const router = Router();

router.use("/menu", menuRouter);
router.use("/guest", guestRouter);

/* Server test. */
router.get('/', (req: Request, res: Response) => {
  res.send('index');
});

// routes

export default router;