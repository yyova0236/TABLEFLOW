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
  template: `
    <div class="flex max-w-[1200px] min-h-[calc(100vh-160px)] text-g600 mx-auto items-center justify-center">
      <div class="w-full max-w-md">
        <!-- card -->
        <div class="rounded-lg p-8">
          <!-- header -->
          <div class="mb-8">
            <h1 class="text-2xl font-semibold text-g600 mb-2">Login</h1>
            <p class="text-medium text-g500">Enter your login details</p>
          </div>

          <!-- login form -->
          <form (ngSubmit)="onLogin()" class="flex flex-col gap-4">
            <!-- email -->
            <div class="flex flex-col gap-1">
              <label class="text-medium font-regular text-g600">
                Email
              </label>
              <input
                type="email"
                [(ngModel)]="email"
                name="email"
                required
                class="px-4 py-3 text-g600 border border-stroke rounded focus:outline-none focus:border-g600 placeholder:text-g300 transition-colors"
                placeholder="Enter your email"
              />
            </div>

            <!-- password -->
            <div class="flex flex-col gap-1">
              <label class="text-medium font-regular text-g600">
                Password
              </label>
              <input
                type="password"
                [(ngModel)]="password"
                name="password"
                required
                class="px-4 py-3 text-g600 border border-stroke rounded focus:outline-none focus:border-g600 placeholder:text-g300 transition-colors"
                placeholder="Enter your password"
              />
            </div>

            <!-- role selection -->
            <div>
              <label class="text-medium font-regular text-g600 block mb-3">
                Choose role
              </label>
              <div class="flex flex-nowrap w-full">
                <button
                  *ngFor="let role of roles; let i = index"
                  type="button"
                  (click)="selectRole(role)"
                  [class.font-semibold]="selectedRole?.id === role.id"
                  [class.border-g600]="selectedRole?.id === role.id"
                  [class.border-g200]="selectedRole?.id !== role.id"
                  [class.rounded-l-3xl]="i === 0"
                  [class.rounded-r-3xl]="i === roles.length - 1"
                  class="flex-1 px-6 py-3 text-g600 border transition-all duration-300 hover:bg-g000 whitespace-nowrap text-center"
                >
                  {{ role.name }}
                </button>
              </div>
              <p 
                *ngIf="!selectedRole && showRoleError" 
                class="text-red-500 text-sm mt-2"
              >
                Please choose a role
              </p>
            </div>

            <!-- submit button -->
            <button
              type="submit"
              [disabled]="isLoading"
              class="w-full bg-g600 text-white font-regular py-3 px-6 rounded hover:bg-g500 transition-colors duration-200 hover:shadow-lg mt-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {{ isLoading ? 'Logging in...' : 'Log in' }}
            </button>
          </form>
        </div>
      </div>
    </div>
  `
})
export class LoginComponent {
  email: string = '';
  password: string = '';
  selectedRole: Role | null = null;
  showRoleError: boolean = false;
  isLoading: boolean = false;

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
}