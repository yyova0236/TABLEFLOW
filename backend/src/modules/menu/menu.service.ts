import { MenuRepo } from './menu.repo';

export class MenuService {
  private repo = new MenuRepo();

  async getCategories() {
    const categories = await this.repo.getCategories();
    categories.sort((a, b) => a.sort_order - b.sort_order);
    return categories.map(category => category.name);
  }
}