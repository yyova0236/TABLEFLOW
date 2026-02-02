import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ToastService } from '@/app/shared/services/toast.service';
import { AuthService } from '@/app/auth/auth.service';

@Component({
  selector: 'app-waiter-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './waiter-profile.component.html',
})

export class WaiterProfileComponent {

  showBlockedDialog = false;
  showCurrentPassword: boolean = false;
  showNewPassword: boolean = false;
  showConfirmPassword: boolean = false;

  profile = {
    avatarUrl: '',
    name: 'John Doe',
    email: 'john.doe@email.com',
    restaurantName: 'My Restaurant'
  };

  savingPassword = false;

  passwordForm = {
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  };

  constructor(
    private toast: ToastService,
    private auth: AuthService
  ) {}

  blockedEdit(): void {
    this.showBlockedDialog = true;
  }

  closeBlockedDialog(): void {
    this.showBlockedDialog = false;
  }

  changePassword(): void {
    const { currentPassword, newPassword, confirmPassword } = this.passwordForm;

    if (!currentPassword || !newPassword) {
      this.toast.show('Please fill in all password fields', 'error');
      return;
    }

    if (newPassword !== confirmPassword) {
      this.toast.show('Passwords do not match', 'error');
      return;
    }

    this.savingPassword = true;

    this.auth.changePassword(currentPassword, newPassword).subscribe({
      next: (res) => {
        this.toast.show(res.message || 'Password changed successfully', 'success');
        this.passwordForm = { currentPassword: '', newPassword: '', confirmPassword: '' };
        this.savingPassword = false;
      },
      error: (err) => {
        this.toast.show(err?.error?.message || 'Failed to change password', 'error');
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
