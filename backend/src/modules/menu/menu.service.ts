import {MenuRepo} from './menu.repo';
import {DishDetailsDTO, DishDTO} from "./menu.types";
import {Dish, Dish_DishTag, MenuCategory} from "@/types";

export class MenuService {
  private repo = new MenuRepo();

  async getCategories(): Promise<{ id: string; name: string }[]> {
    const categories = await this.repo.getCategories();

  return categories
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map(c => ({ id: c.id, name: c.name  }));
  }

  private async getDishTags(dishId: string): Promise<string[]> {
    const dishTags: Dish_DishTag[] = await this.repo.getDishTagsByDish(dishId);

    const tags = await Promise.all(
      dishTags.map(async t => {
        const tag = await this.repo.getTag(t.tagId.toString());
        return tag?.name || "";
      })
    );

    // remove empty strings (tags that weren't found)
    return tags.filter(Boolean);
  }

  // Convert internal DB model to a client-friendly DTO format
  private async mapDishToDto(dish: Dish, categoryName: string): Promise<DishDTO> {
    const tags = await this.getDishTags(dish.id);

    return {
      id: dish.id,
      name: dish.name,
      price: dish.price,
      photoUrl: dish.photoUrl,
      category: categoryName,
      tags,
      description: dish.description,
      prepTimeMinutes: dish.prepTimeMinutes
    };
  }

  async getDishesForCategory(categoryName: string): Promise<DishDTO[]> {
    // find category by name and load dishes by its ID
    const category = await this.repo.getCategoryByName(categoryName);
    if (!category) throw new Error('Category not found');

    const dishData = await this.repo.getDishesByCategory(category.id) || [];
    return await Promise.all(dishData.map(async dish => {
     return await this.mapDishToDto(dish, categoryName);
    }));
  }

  async getDishesDetails(id: string): Promise<DishDetailsDTO> {
    const dish = await this.repo.getDishById(id);
    if (!dish) throw new Error('Dish not found');
    return {
      preparationTime: dish.prepTimeMinutes,
      description: dish.description
    };
  }
}