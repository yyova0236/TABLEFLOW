import {Request, Response} from "express";

import {RestaurantService} from "./restaurant.service";

export default class RestaurantController {
  private service = new RestaurantService();

  async getRestaurantInfo(req: Request, res: Response): Promise<Response> {
    try {
      // can add req.params.restaurantId for multi workspace version (Post MVP development)
      const info = await this.service.getRestaurantInfo();
      const openingHours = await this.service.getOpeningHours();
      return res.status(200).json({...info, openingHours})
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: 'Failed to fetch restaurant info' });
    }
  }
}