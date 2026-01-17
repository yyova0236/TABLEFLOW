import { Component, HostListener, OnInit } from '@angular/core';
import { MenuService, DishDTO } from '../../../services/menu.service';

@Component({
  selector: 'app-menu',
  standalone: false,
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.css'
})
export class MenuComponent implements OnInit {
  categories: { id: string, name: string }[] = [];
  activeCategory: string = '';
  selectedDish: DishDTO | null = null;
  selectedPreparationTime: number = 0;
  dishesByCategory: { [key: string]: DishDTO[] } = {};
  isLoading = true;

  constructor(private menuService: MenuService) {}

  ngOnInit() {
    this.loadCategories();
  }

  loadCategories() {
    this.menuService.getCategories().subscribe({
      next: (response) => {
        this.categories = response.categories.map(name => ({
          id: this.categoryNameToId(name),
          name: name
        }));
        
        if (this.categories.length > 0) {
          this.activeCategory = this.categories[0].id;
        }
        this.loadAllDishes();
      },
      error: (err) => {
        console.error('Failed to load categories:', err);
        this.isLoading = false;
      }
    });
  }

  loadAllDishes() {
    const requests = this.categories.map(category => 
      this.menuService.getDishes(category.name).toPromise()
    );

    Promise.all(requests).then(results => {
      results.forEach((response, index) => {
        if (response) {
          const categoryId = this.categories[index].id;
          this.dishesByCategory[categoryId] = response.dishes;
        }
      });
      this.isLoading = false;
    }).catch(err => {
      console.error('Failed to load dishes:', err);
      this.isLoading = false;
    });
  }

  categoryNameToId(name: string): string {
    return name.toLowerCase().replace(/\s+/g, '-');
  }

  scrollToCategory(categoryId: string) {
    const element = document.getElementById(categoryId);
    if (element) {
      const offset = 170;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      
      this.activeCategory = categoryId;
      this.scrollCategoryNavToShowNext(categoryId);
    }
  }

  scrollCategoryNavToShowNext(categoryId: string) {
    const currentIndex = this.categories.findIndex(cat => cat.id === categoryId);
    if (currentIndex < this.categories.length - 1) {
      const navContainer = document.querySelector('.overflow-x-auto.scrollbar-hide') as HTMLElement;
      const buttons = navContainer?.querySelectorAll('button');
      
      if(navContainer && buttons && buttons[currentIndex]) {
        const nextButton = buttons[currentIndex + 1];
        
        if(nextButton) {
          const containerWidth = navContainer.offsetWidth;
          const nextButtonRight = nextButton.offsetLeft +nextButton.offsetWidth;
          
          const scrollPosition = nextButtonRight - containerWidth + 20;
          
          navContainer.scrollTo({
            left: Math.max(0, scrollPosition),
            behavior: 'smooth'
          });
        }
      }
    }
  }

  @HostListener('window:scroll')
  onScroll() {
    this.updateActiveCategory();
  }

  updateActiveCategory() {
    const scrollPosition = window.pageYOffset + 200;

    for (let i = this.categories.length - 1; i >= 0; i--) {
      const category = this.categories[i];
      const element = document.getElementById(category.id);
      
      if (element && element.offsetTop <= scrollPosition) {
        this.activeCategory = category.id;
        break;
      }
    }
  }

  openDishModal(dish: DishDTO) {
    this.selectedDish = dish;
    this.menuService.getDishDetails(dish.id).subscribe({
      next: (response) => {
        this.selectedPreparationTime = response.details.preparationTime;
      },
      error: (err) => {
        console.error('Failed to load dish details:', err);
        this.selectedPreparationTime = 0;
      }
    });
    
    document.body.style.overflow = 'hidden';
  }

  closeDishModal() {
    this.selectedDish = null;
    this.selectedPreparationTime = 0;
    document.body.style.overflow = 'auto';
  }

  formatPrice(price: number | undefined): string {
    return price ? price.toFixed(2) : '0.00';
  }

  formatPrepTime(minutes: number): string {
    return `${minutes} min.`;
  }
}