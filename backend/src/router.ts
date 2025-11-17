import { Router, Request, Response } from 'express';

// routers
import {menuRouter} from "@/modules/menu";

// main router
const router = Router();

router.use("/menu", menuRouter);

/* Server test. */
router.get('/', (req: Request, res: Response) => {
  res.send('index');
});

// routes

export default router;