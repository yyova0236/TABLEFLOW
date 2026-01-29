import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';
import { ToastService } from '../../shared/services/toast.service';

interface Role {
  id: string;
  name: string;
}

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html'
})
export class LoginComponent {
  email: string = '';
  password: string = '';
  selectedRole: Role | null = null;
  showRoleError: boolean = false;
  isLoading: boolean = false;
  showPassword: boolean = false;

  roles: Role[] = [
    { id: 'manager', name: 'manager'},
    { id: 'waiter', name: 'waiter' },
    { id: 'kitchen', name: 'kitchen'}
  ];

  constructor(
    private router: Router, 
    private authService: AuthService,
    private toastService: ToastService
  ) {}

  selectRole(role: Role): void {
    this.selectedRole = role;
    this.showRoleError = false;
  }

  onLogin(): void {
    if (!this.selectedRole) {
      this.toastService.show('Please choose a role', 'error');
      return;
    }

    if (!this.email || !this.password) {
      this.toastService.show('Please fill in all fields', 'error');
      return;
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.email)) {
      this.toastService.show('Please enter a valid email address', 'error');
      return;
    }

    this.isLoading = true;

    this.authService.login({
      email: this.email,
      password: this.password,
      role: this.selectedRole.id
    }).subscribe({
      next: (response) => {
        console.log('Login successful:', response);
        this.isLoading = false;
        this.toastService.show('Login successful!', 'success');
        switch (this.selectedRole!.id) {
          case 'kitchen':
            this.router.navigate(['/kitchen']);
            break;

          case 'waiter':
            this.router.navigate(['/waiter']);
            break;

          case 'manager':
            this.router.navigate(['/manager']);
            break;

          default:
            this.router.navigate(['/login']);
        }
      },
      error: (error) => {
        console.error('Login failed:', error);
        this.isLoading = false;
        this.toastService.show(error.message || 'Login failed. Please try again.', 'error');
      }
    });
  }

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }
}