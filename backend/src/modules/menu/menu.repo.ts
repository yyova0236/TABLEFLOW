import {
  IDish,
  IMenuCategory,
  MenuCategoryModel,
  DishModel,
  Dish_DishTagModel,
  IDish_DishTag,
  IDishTag,
  DishTagModel
} from '@/db';


export class MenuRepo {
  async getCategories(): Promise<IMenuCategory[]> {
    return MenuCategoryModel.find().exec();
  }

  async getCategoryByName(categoryName: string): Promise<IMenuCategory | null> {
    // finds a category by an exact name match, case-insensitive
    return MenuCategoryModel.findOne({
      name: { $regex: new RegExp(`^${categoryName}$`, 'i') }
    }).exec();
  }

  async getDishesByCategory(categoryId: string): Promise<IDish[]> {
    return DishModel.find({category_id: categoryId}).exec();
  }

  async getDishTagsByDish(dishId: string): Promise<IDish_DishTag[]> {
    return Dish_DishTagModel.find({dish_id: dishId}).exec();
  }

  async getTag(tagId: string): Promise<IDishTag | null> {
    return DishTagModel.findOne({_id: tagId}).exec();
  }

  async getDishById(id: string): Promise<IDish | null> {
    return DishModel.findOne({_id: id}).exec();
  }
}