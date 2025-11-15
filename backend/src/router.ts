import { Router, Request, Response } from 'express';

// routers

// main router
const router = Router();

/* Server test. */
router.get('/', (req: Request, res: Response) => {
  res.send('index');
});

// routes

export default router;