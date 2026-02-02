import { Component, OnInit } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { MenuService, EditableDish } from '../../../services/menu.service';
import { ToastService } from '@/app/shared/services/toast.service';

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
  
  // delete confirmation
  showDeleteDish = false;
  showDeleteCategory = false;
  dishToDelete?: { category: EditableCategory; dish: EditableDish };
  categoryToDelete?: EditableCategory;
  isDeleting = false;

  constructor(
    private menuService: MenuService,
    private toast: ToastService
  ) {}

  ngOnInit() {
    this.loadMenu();
  }

  async loadMenu() {
    this.isLoading = true;
    try {
      const categoryResponse = await firstValueFrom(this.menuService.getCategories());
      this.categories = categoryResponse.categories.map(c => ({
        ...c,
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
            prepTimeMinutes: dish.prepTimeMinutes,
            editing: false,
            photoFile: null,
            photoPreview: null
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
    this.menuService.createCategory({ name: 'New category' }).subscribe({
      next: (res) => {
        console.log(res.message || "New category created");
        const newCategory = {
          ...res.category,
          dishes: [],
          editing: true,
          isNew: true
        };
        this.categories = [...this.categories, newCategory];
      },
      error: (err) => {
        const msg = err?.error?.message || 'Failed to create category';
        this.toast.show(msg, 'error');
      }
    });
  }

  startEditCategory(category: EditableCategory) {
    category.editing = true;
  }

  stopEditCategory(category: EditableCategory) {
    this.menuService.updateCategory(category.id, { name: category.name }).subscribe({
      next: (res) => {
        console.log(res.message || "Category updated");
        category.editing = false;
        category.isNew = false;
      },
      error: (err) => {
        const msg = err?.error?.message || 'Failed to update category';
        this.toast.show(msg, 'error');
      }
    });
  }

  confirmDeleteCategory(category: EditableCategory) {
    this.categoryToDelete = category;
    this.showDeleteCategory = true;
  }

  cancelDeleteCategory() {
    this.showDeleteCategory = false;
    this.categoryToDelete = undefined;
  }

  deleteCategory() {
    if (!this.categoryToDelete) return;

    this.isDeleting = true;
    this.menuService.deleteCategory(this.categoryToDelete.id).subscribe({
      next: (res) => {
        this.toast.show(res.message || 'Category deleted', 'success');
        this.categories = this.categories.filter(c => c.id !== this.categoryToDelete!.id);
        this.cancelDeleteCategory();
        this.isDeleting = false;
      },
      error: (err) => {
        const msg = err?.error?.message || 'Failed to delete category';
        this.toast.show(msg, 'error');
        this.isDeleting = false;
      }
    });
  }

  addDish(category: EditableCategory) {
    const newDish: EditableDish = {
      id: `temp-${Date.now()}`,
      name: '',
      price: 0,
      photoUrl: '',
      category: category.name,
      tags: [],
      description: '',
      prepTimeMinutes: 10,
      editing: true,
      isNew: true,
      photoFile: null,
      photoPreview: null
    };

    category.dishes = [...category.dishes, newDish];
  }

  startEditDish(dish: EditableDish) {
    dish.editing = true;
  }

  stopEditDish(dish: EditableDish) {
    this.menuService.updateDish(dish.id, dish).subscribe({
      next: (res) => {
        console.log(res.message || `${dish.name} updated`);
        dish.editing = false;
        dish.isNew = false;
      },
      error: (err) => {
        const msg = err?.error?.message || 'Failed to update the dish';
        this.toast.show(msg, 'error');
      }
    });
  }

  confirmDeleteDish(category: EditableCategory, dish: EditableDish) {
    this.dishToDelete = {category, dish};
    this.showDeleteDish = true;
  }

  cancelDeleteDish() {
    this.showDeleteDish = false;
    this.dishToDelete = undefined;
  }

  deleteDish() {
    if (!this.dishToDelete) return;

    const {category, dish} = this.dishToDelete;

    if (dish.id.startsWith('temp-')) {
      category.dishes = category.dishes.filter(d => d.id !== dish.id);
      this.toast.show(`${dish.name || 'Dish'} removed`, 'success');
      this.cancelDeleteDish();
      return;
    }

    this.isDeleting = true;
    this.menuService.deleteDish(dish.id).subscribe({
      next: (res) => {
        this.toast.show(res.message || `${dish.name} deleted`, 'success');
        category.dishes = category.dishes.filter(d => d.id !== dish.id);
        this.cancelDeleteDish();
        this.isDeleting = false;
      },
      error: (err) => {
        const msg = err?.error?.message || 'Failed to delete the dish';
        this.toast.show(msg, 'error');
        this.isDeleting = false;
      }
    });
  }

  updateDishTags(dish: EditableDish, event: Event) {
    const input = (event.target as HTMLInputElement).value;
    dish.tags = input
      .split(',')
      .map(tag => tag.trim())
      .filter(tag => tag.length > 0);
  }

  onDishPhotoSelected(dish: EditableDish, event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0] ?? null;

    if (!file) {
      dish.photoFile = null;
      dish.photoPreview = null;
      return;
    }

    if (!file.type.startsWith('image/')) {
      this.toast.show('Only image files are allowed', 'error');
      input.value = '';
      dish.photoFile = null;
      dish.photoPreview = null;
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      this.toast.show('File size must be less than 5MB', 'error');
      input.value = '';
      dish.photoFile = null;
      dish.photoPreview = null;
      return;
    }

    dish.photoFile = file;
    const reader = new FileReader();
    reader.onload = () => {
      dish.photoPreview = typeof reader.result === 'string' ? reader.result : null;
    };
    reader.readAsDataURL(file);
  }

  getDishImage(dish: EditableDish): string {
    return (
      dish.photoPreview ||
      dish.photoUrl
    );
  }

  isDishValid(dish: EditableDish): boolean {
    return !!(
      dish.name &&
      dish.name.trim().length > 0 &&
      dish.price > 0 &&
      dish.description &&
      dish.description.trim().length > 0 &&
      ((dish.photoUrl && dish.photoUrl.trim().length > 0) || dish.photoFile)
    );
  }

  scrollToBottom(): void {
    window.scrollTo({
      top: document.body.scrollHeight,
      behavior: 'smooth'
    });
  }
}
