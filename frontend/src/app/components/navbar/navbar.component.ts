import { Component } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { filter } from 'rxjs/operators';
import { AuthService } from '@/app/auth/auth.service';
import { HostListener, ViewChild, ElementRef } from '@angular/core';
import { environment } from '@/environments/environment';

@Component({
  selector: 'app-navbar',
  standalone: false,
  templateUrl: './navbar.component.html'
})
export class NavbarComponent {
  isHomePage = false;
  isLoginPage = false;
  isKitchenPage = false;
  currentUrl = '';
  currentLang: string;
  menuOpen = false;
  langOpen = false;
  profileOpen = false;
  @ViewChild('profileMenu') profileMenu!: ElementRef;
  @ViewChild('langMenu') langMenu!: ElementRef;
  languages = [
    { code: 'en', label: 'English' },
    { code: 'ua', label: 'Ukrainian' },
    { code: 'de', label: 'German' }
  ];

  // translations
  t = {
    home: 'NAV.HOME',
    menu: 'NAV.MENU',
    reservation: 'NAV.RESERVATION',
    bookings: 'NAV.BOOKINGS',
    contacts: 'NAV.CONTACTS',
    orders: 'NAV.ORDERS'
  };

  constructor(
    private router: Router,
    private translate: TranslateService,
    private authService: AuthService
  ) {
    this.currentUrl = this.router.url;
    this.isHomePage = this.currentUrl === '/home' || this.currentUrl === '/';
    this.isLoginPage = this.currentUrl === '/login';
    this.isKitchenPage = this.currentUrl === '/kitchen';

    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: NavigationEnd) => {
      this.currentUrl = event.url;
      this.isHomePage = this.currentUrl === '/home' || this.currentUrl === '/' || this.currentUrl === '/guest/home';
      this.isLoginPage = this.currentUrl === '/login';
      this.isKitchenPage = this.currentUrl === '/kitchen';
    });

    const storedLang = localStorage.getItem('selectedLanguage');
    if (storedLang) this.translate.use(storedLang);

    this.currentLang = this.translate.currentLang || 'en';

    this.translate.onLangChange.subscribe(event => {
      this.currentLang = event.lang;
    });
  }

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu() {
    this.menuOpen = false;
  }

  toggleLangMenu() {
    this.langOpen = !this.langOpen;
    if (this.langOpen) {
      this.profileOpen = false;
    }
  }

  switchLanguage(lang: string) {
    this.translate.use(lang);
    localStorage.setItem('selectedLanguage', lang);
    this.langOpen = false;
  }

  isManager(): boolean {
    const role = this.authService.getUserRole();
    return role === 'manager' && this.currentUrl.startsWith('/manager');
  }

  isWaiter(): boolean {
    const role = this.authService.getUserRole();
    return role === 'waiter' && this.currentUrl.startsWith('/waiter');
  }

  isGuest(): boolean {
    const role = this.authService.getUserRole();
    const onGuestRoute = this.currentUrl === '/'
      || this.currentUrl.startsWith('/home')
      || this.currentUrl.startsWith('/guest')
      || this.currentUrl.startsWith('/cancel-reservation');
    return onGuestRoute || !role || (role !== 'manager' && role !== 'waiter' && role !== 'kitchen');
  }

  getUserName(): string {
    const user = this.authService.getCurrentUser();
    if (!user) return '';
    return user.firstName && user.lastName
      ? `${user.firstName} ${user.lastName}`
      : user.email;
  }

  getUserRole(): string {
    const role = this.authService.getUserRole();
    return role ? role.toUpperCase() : '';
  }

  getUserPhotoUrl(): string {
    const user = this.authService.getCurrentUser();
    if (user && user.photoUrl) {
      const baseUrl = environment.apiUrl.replace('/api/v1', '');
      return `${baseUrl}/uploads/avatars/${user.photoUrl}`;
    }
    return '';
  }

  getRoleIcon(): string {
    const role = this.authService.getUserRole();
    switch(role) {
      case 'manager':
        return 'computer';
      case 'waiter':
        return 'room_service';
      case 'kitchen':
        return 'skillet';
      default:
        return 'person';
    }
  }

  toggleProfileMenu(): void {
    this.profileOpen = !this.profileOpen;
    if (this.profileOpen) {
      this.langOpen = false;
    }
  }

  closeProfileMenu(): void {
    this.profileOpen = false;
  }

  logout(): void {
    this.authService.logout().subscribe({
      next: () => {
        this.router.navigate(['/login']);
      },
      error: (err) => {
        console.error('Logout error:', err);
      }
    });
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (this.profileMenu && !this.profileMenu.nativeElement.contains(event.target as Node)) {
      this.profileOpen = false;
    }
    if (this.langMenu && !this.langMenu.nativeElement.contains(event.target as Node)) {
      this.langOpen = false;
    }
  }
}
