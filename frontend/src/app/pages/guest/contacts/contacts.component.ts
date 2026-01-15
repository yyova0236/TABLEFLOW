import { Component, OnInit } from '@angular/core';
import { RestaurantService, RestaurantDTO, OpeningHoursDTO } from '../../../services/restaurant.service';
import { ToastService } from '../../../shared/services/toast.service';

@Component({
  selector: 'app-contacts',
  standalone: false,
  templateUrl: './contacts.component.html',
  styleUrl: './contacts.component.css'
})
export class ContactsComponent implements OnInit {
  restaurant: RestaurantDTO | null = null;
  isLoading = true;
  sortedOpeningHours: Array<{day: string, hours: OpeningHoursDTO}> = [];

  constructor(private restaurantService: RestaurantService,
              private toastService: ToastService) {}  

  ngOnInit() {
    this.loadRestaurantInfo();
  }

  loadRestaurantInfo() {
    this.restaurantService.getRestaurantInfo().subscribe({
      next: (data) => {
        this.restaurant = data;
        this.sortedOpeningHours = this.calculateSortedOpeningHours();
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Failed to load restaurant info:', err);
        this.isLoading = false;
      }
    });
  }

  getFullAddress(): string {
    if (!this.restaurant) return '';
    const { street, houseNumber, postalCode, city, country } = this.restaurant;
    return `${street} ${houseNumber}, ${postalCode} ${city}, ${country}`;
  }

  getDayName(day: string): string {
    const days: {[key: string]: string} = {
      'MONDAY': 'Monday',
      'TUESDAY': 'Tuesday',
      'WEDNESDAY': 'Wednesday',
      'THURSDAY': 'Thursday',
      'FRIDAY': 'Friday',
      'SATURDAY': 'Saturday',
      'SUNDAY': 'Sunday'
    };
    return days[day] || day;
  }

  getSortedOpeningHours(): Array<{day: string, hours: OpeningHoursDTO}> {
    return this.sortedOpeningHours;
  }

  private calculateSortedOpeningHours(): Array<{day: string, hours: OpeningHoursDTO}> {
    if (!this.restaurant?.openingHours) {
      return [];
    }
    const order = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
    return order
      .filter(day => this.restaurant!.openingHours[day])
      .map(day => ({
        day: day.toUpperCase(),
        hours: this.restaurant!.openingHours[day]
      }));
  }

  formatTime(isoDate: string): string {
    const match = isoDate.match(/T(\d{2}):(\d{2}):/);
    if (match) {
      return `${match[1]}:${match[2]}`;
    }
    return isoDate;
  }

  copyToClipboard(text: string): void {
    navigator.clipboard.writeText(text).then(() => {
      this.toastService.show('Copied to clipboard!', 'success');
    }).catch((err) => {
      console.error('Failed to copy:', err);
      this.toastService.show('Failed to copy', 'error');
    });
  }

  getGoogleMapsUrl(): string {
    if (!this.restaurant) return '';
    const address = this.getFullAddress();
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
  }
}
