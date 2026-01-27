import { Component, OnInit } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { MenuService, DishDTO } from '../../../services/menu.service';

interface EditableDish extends DishDTO {
  editing?: boolean;
  isNew?: boolean;
}

interface EditableCategory {
  id: string;
  name: string;
  editing?: boolean;
  isNew?: boolean;
  dishes: EditableDish[];
}

@Component({
  selector: 'app-manager-menu',
  standalone: false,
  templateUrl: './manager-menu.component.html',
  styleUrls: ['./manager-menu.component.css']
})
export class ManagerMenuComponent implements OnInit {
  categories: EditableCategory[] = [];
  isLoading = true;

  constructor(private menuService: MenuService) {}

  ngOnInit() {
    this.loadMenu();
  }

  async loadMenu() {
    this.isLoading = true;
    try {
      const categoryResponse = await firstValueFrom(this.menuService.getCategories());
      this.categories = categoryResponse.categories.map((name, index) => ({
        id: this.slug(name) || `category-${index}`,
        name,
        dishes: [],
        editing: false
      }));

      const dishResponses = await Promise.all(
        this.categories.map(cat =>
          firstValueFrom(this.menuService.getDishes(cat.name)).catch(() => null)
        )
      );

      dishResponses.forEach((response, index) => {
        if (response?.dishes) {
          this.categories[index].dishes = response.dishes.map(dish => ({
            ...dish,
            editing: false
          }));
        }
      });
    } catch (error) {
      console.error('Failed to load menu', error);
    } finally {
      this.isLoading = false;
    }
  }

  addCategory() {
    const newCategory: EditableCategory = {
      id: `temp-${Date.now()}`,
      name: 'New category',
      dishes: [],
      editing: true,
      isNew: true
    };

    this.categories = [...this.categories, newCategory];
  }

  startEditCategory(category: EditableCategory) {
    category.editing = true;
  }

  stopEditCategory(category: EditableCategory) {
    category.editing = false;
    category.isNew = false;
  }

  deleteCategory(category: EditableCategory) {
    this.categories = this.categories.filter(c => c.id !== category.id);
  }

  addDish(category: EditableCategory) {
    const newDish: EditableDish = {
      id: `temp-${Date.now()}`,
      name: 'New dish',
      price: 0,
      photoUrl: '',
      category: category.name,
      tags: [],
      description: '',
      editing: true,
      isNew: true
    };

    category.dishes = [...category.dishes, newDish];
  }

  startEditDish(dish: EditableDish) {
    dish.editing = true;
  }

  stopEditDish(dish: EditableDish) {
    dish.editing = false;
    dish.isNew = false;
  }

  deleteDish(category: EditableCategory, dish: EditableDish) {
    category.dishes = category.dishes.filter(d => d.id !== dish.id);
  }

  updateDishTags(dish: EditableDish, event: Event) {
    const input = (event.target as HTMLInputElement).value;
    dish.tags = input
      .split(',')
      .map(tag => tag.trim())
      .filter(tag => tag.length > 0);
  }

  isDishValid(dish: EditableDish): boolean {
    return !!(
      dish.name &&
      dish.name.trim().length > 0 &&
      dish.price > 0 &&
      dish.description &&
      dish.description.trim().length > 0 &&
      dish.photoUrl &&
      dish.photoUrl.trim().length > 0
    );
  }

  scrollToBottom(): void {
    window.scrollTo({
      top: document.body.scrollHeight,
      behavior: 'smooth'
    });
  }

  private slug(value: string): string {
    return value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-');
  }
}
