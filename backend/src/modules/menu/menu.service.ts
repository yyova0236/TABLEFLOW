import {IDish} from "@/db";
import {MenuRepo} from './menu.repo';
import {DishDetailsDTO, DishDTO} from "./menu.types";

export class MenuService {
  private repo = new MenuRepo();

  async getCategories(): Promise<string[]> {
    const categories = await this.repo.getCategories();
    categories.sort((a, b) => a.sort_order - b.sort_order);
    return categories.map(category => category.name);
  }

  private async getDishTags(dishId: string): Promise<string[]> {
    const dishTags = await this.repo.getDishTagsByDish(dishId);

    const tags = await Promise.all(
      dishTags.map(async t => {
        const tag = await this.repo.getTag(t._id as string);
        return tag?.name || "";
      })
    );

    // remove empty strings (tags that weren't found)
    return tags.filter(Boolean);
  }

  // Convert internal DB model to a client-friendly DTO format
  private async mapDishToDto(dish: IDish, categoryName: string): Promise<DishDTO> {
    const tags = await this.getDishTags(dish._id as string);

    return {
      id: dish._id as string,
      name: dish.name,
      price: dish.price,
      photoUrl: dish.photo_url,
      category: categoryName,
      tags,
      description: dish.description,
    };
  }

  async getDishesForCategory(categoryName: string): Promise<DishDTO[]> {
    // find category by name and load dishes by its ID
    const category = await this.repo.getCategoryByName(categoryName);
    if (!category) throw new Error('Category not found');

    const dishData = await this.repo.getDishesByCategory(category._id as string) || [];
    return await Promise.all(dishData.map(async dish => {
     return await this.mapDishToDto(dish, categoryName);
    }));
  }

  async getDishesDetails(id: string): Promise<DishDetailsDTO> {
    const dish = await this.repo.getDishById(id);
    if (!dish) throw new Error('Dish not found');
    return {
      preparationTime: dish.prep_time_minutes,
      description: dish.description
    };
  }
}