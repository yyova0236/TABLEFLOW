import { MenuCategoryModel } from '@/db';

export class MenuRepo {
  async getCategories() {
    return MenuCategoryModel.find();
  }
}