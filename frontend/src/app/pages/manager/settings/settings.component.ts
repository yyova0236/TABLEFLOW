import { Component, OnInit } from '@angular/core';
import { RestaurantDTO, RestaurantService, RestaurantUpdateDTO } from '@/app/services/restaurant.service';
import { ToastService } from '@/app/shared/services/toast.service';
import { AuthService } from '@/app/auth/auth.service';

@Component({
  selector: 'app-manager-settings',
  standalone: false,
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.css']
})
export class ManagerSettingsComponent implements OnInit {
    showCurrentPassword: boolean = false;
    showNewPassword: boolean = false;
    showConfirmPassword: boolean = false;
  readonly days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];

  restaurantForm: RestaurantUpdateDTO & { openingHours: Record<string, {openTime: string; closeTime: string}> } = {
    name: '',
    description: '',
    street: '',
    houseNumber: '',
    postalCode: '',
    city: '',
    country: '',
    phone: '',
    fax: '',
    email: '',
    openingHours: this.getEmptyOpeningHours()
  };

  loading = true;
  saving = false;
  savingPassword = false;

  passwordForm = {
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  };

  constructor(private restaurantService: RestaurantService, private toast: ToastService, private auth: AuthService) {}

  ngOnInit(): void {
    this.fetchRestaurantInfo();
  }

  private getEmptyOpeningHours(): Record<string, {openTime: string; closeTime: string}> {
    return this.days.reduce((acc, day) => {
      acc[day] = {openTime: '', closeTime: ''};
      return acc;
    }, {} as Record<string, {openTime: string; closeTime: string}>);
  }

  private fetchRestaurantInfo(): void {
    this.loading = true;
    this.restaurantService.getManagerRestaurantInfo().subscribe({
      next: (data) => {
        this.applyRestaurantInfo(data);
        console.log(data);
        this.loading = false;
      },
      error: () => {
        this.toast.show('Failed to load restaurant info', 'error');
        this.loading = false;
      }
    });
  }

  private applyRestaurantInfo(data: RestaurantDTO): void {
    const openingHours = this.getEmptyOpeningHours();
    Object.entries(data.openingHours || {}).forEach(([day, hours]: any) => {
      if (!openingHours[day]) return;

      openingHours[day] = {
        openTime: this.isoToTime(hours.openTime),
        closeTime: this.isoToTime(hours.closeTime),
      };
    });

    this.restaurantForm = {
      name: data.name || '',
      description: data.description || '',
      street: data.street || '',
      houseNumber: data.houseNumber || '',
      postalCode: data.postalCode || '',
      city: data.city || '',
      country: data.country || '',
      phone: data.phone || '',
      fax: data.fax || '',
      email: data.email || '',
      openingHours
    };
  }

  private isoToTime(value: string): string {
    if (!value) return '';
    const date = new Date(value);
    if (!date) return '';
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`; // "HH:mm"
  }

  saveChanges(): void {
    this.saving = true;
    const payload = this.buildPayload();
    this.restaurantService.updateRestaurantInfo(payload).subscribe({
      next: (res) => {
        this.toast.show(res.message || 'Restaurant info updated', 'success');
        this.saving = false;
      },
      error: () => {
        this.toast.show('Failed to update restaurant info', 'error');
        this.saving = false;
      }
    });
  }

  private buildPayload(): RestaurantUpdateDTO {
    const openingHours: Record<string, {openTime: string; closeTime: string}> = {};
    this.days.forEach((day) => {
      const entry = this.restaurantForm.openingHours?.[day];
      if (entry?.openTime && entry?.closeTime) {
        openingHours[day] = {openTime: entry.openTime, closeTime: entry.closeTime};
      }
    });

    const payload: RestaurantUpdateDTO = {
      name: this.restaurantForm.name,
      description: this.restaurantForm.description,
      street: this.restaurantForm.street,
      houseNumber: this.restaurantForm.houseNumber,
      postalCode: this.restaurantForm.postalCode,
      city: this.restaurantForm.city,
      country: this.restaurantForm.country,
      phone: this.restaurantForm.phone,
      fax: this.restaurantForm.fax,
      email: this.restaurantForm.email
    };

    if (Object.keys(openingHours).length > 0) {
      payload.openingHours = openingHours;
    }
    return payload;
  }

  changePassword(): void {
    if (this.savingPassword) return;
    const { currentPassword, newPassword, confirmPassword } = this.passwordForm;
    if (!currentPassword || !newPassword) {
      this.toast.show('Please fill in current and new password', 'error');
      return;
    }
    if (newPassword !== confirmPassword) {
      this.toast.show('Passwords do not match', 'error');
      return;
    }

    this.savingPassword = true;
    this.auth.changePassword(currentPassword, newPassword).subscribe({
      next: (res) => {
        this.toast.show(res.message || 'Password changed', 'success');
        this.passwordForm = { currentPassword: '', newPassword: '', confirmPassword: '' };
        this.savingPassword = false;
      },
      error: (err) => {
        const msg = err?.error?.message || 'Failed to change password';
        this.toast.show(msg, 'error');
        this.savingPassword = false;
      }
    });
  }

  toggleCurrentPasswordVisibility(): void {
    this.showCurrentPassword = !this.showCurrentPassword;
  }
  toggleNewPasswordVisibility(): void {
    this.showNewPassword = !this.showNewPassword;
  }
  toggleConfirmPasswordVisibility(): void {
    this.showConfirmPassword = !this.showConfirmPassword;
  }
}
