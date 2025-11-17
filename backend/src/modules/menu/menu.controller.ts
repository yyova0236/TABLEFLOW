import { Request, Response } from 'express';

// services
import { MenuService } from './menu.service';

export class MenuController {
  private service = new MenuService();

  async getCategories(req: Request, res: Response) {
    try {
      const categories = await this.service.getCategories();
      res.json({categories: categories});
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: 'Failed to fetch categories' });
    }
  }
}