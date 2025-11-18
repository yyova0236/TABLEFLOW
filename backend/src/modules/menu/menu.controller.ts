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
      return res.status(200).json({dishes: dishes});
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Failed to fetch dishes' });
    }
  }

  async getDishDetails(req: Request, res: Response) {
    try {
      // get dish id from request parameters
      const id = String(req.params.id);
      if (!id || id.length !== 24) return res.status(400).json({ error: 'Id is required' });
      const details = await this.service.getDishesDetails(id);
      return res.status(200).json({details: details});
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Failed to fetch dish details' });
    }
  }
}