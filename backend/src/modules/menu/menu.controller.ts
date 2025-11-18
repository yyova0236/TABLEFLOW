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
      res.status(500).json({ error: 'Failed to fetch categories' });
    }
  }

  async getDishes(req: Request, res: Response) {
    try {
      // get category name from request query
      const categoryName = String(req.query.category);
      if (!categoryName) return res.status(400).json({ error: 'Category name is required' });

      const dishes = await this.service.getDishesForCategory(categoryName);
      return res.json({dishes: dishes});
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Failed to fetch dishes' });
    }
  }
}