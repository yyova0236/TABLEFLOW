import {Dish as DishDTO, DishTag as DishTagDTO, Dish_DishTag as Dish_DishTagDTO, MenuCategory as MenuCategoryDTO} from "@/types";
import {
  Dish_DishTagModel,
  DishModel,
  DishTagModel,
  MenuCategoryModel
} from '@/db';


export class MenuRepo {
  async getCategories(): Promise<MenuCategoryDTO[]> {
    const result = await MenuCategoryModel.find().lean().exec();
    return result.map(r => ({
      ...r,
      id: r._id.toString()
    }));
  }

  async getCategoryByName(categoryName: string): Promise<MenuCategoryDTO | null> {
    // finds a category by an exact name match, case-insensitive
    const result = await MenuCategoryModel.findOne({
      name: { $regex: new RegExp(`^${categoryName}$`, 'i') }
    }).lean().exec();
    if (!result) return null;
    return {...result, id: result._id.toString()}
  }

  async getDishesByCategory(categoryId: string): Promise<DishDTO[]> {
    const result = await DishModel.find({categoryId: categoryId}).lean().exec();
    return result.map(r => ({
      ...r,
      id: r._id.toString(),
      categoryId: r.categoryId.toString()
    }))
  }

  async getDishTagsByDish(dishId: string): Promise<Dish_DishTagDTO[]> {
    const result = await Dish_DishTagModel.find({dishId: dishId}).lean().exec();
    return result.map(r => ({
      ...r,
      id: r._id.toString()
    }))
  }

  async getTag(id: string): Promise<DishTagDTO | null> {
    const result = await DishTagModel.findById(id).lean().exec();
    if (!result) return null;
    return {...result, id: result._id.toString()}
  }

  async getDishById(id: string): Promise<DishDTO | null> {
    const result = await DishModel.findById(id).lean().exec();
    if (!result) return null;
    return {
      ...result,
      id: result._id.toString(),
      categoryId: result.categoryId.toString()
    }
  }
}