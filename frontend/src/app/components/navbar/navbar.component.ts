import { Component } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { filter } from 'rxjs/operators';
import { AuthService } from '@/app/auth/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: false,
  templateUrl: './navbar.component.html'
})
export class NavbarComponent {
  isHomePage = false;
  isLoginPage = false;
  isKitchenPage = false;
  currentLang: string;
  menuOpen = false;
  langOpen = false;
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
    contacts: 'NAV.CONTACTS',
    orders: 'NAV.ORDERS'
  };

  constructor(
    private router: Router,
    private translate: TranslateService,
    private authService: AuthService
  ) {
    this.isHomePage = this.router.url === '/home' || this.router.url === '/';
    this.isLoginPage = this.router.url === '/login';
    this.isKitchenPage = this.router.url === '/kitchen';
    
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: NavigationEnd) => {
      this.isHomePage = event.url === '/home' || event.url === '/' || event.url === '/guest/home';
      this.isLoginPage = event.url === '/login';
      this.isKitchenPage = event.url === '/kitchen';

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
  }

  switchLanguage(lang: string) {
    this.translate.use(lang);
    localStorage.setItem('selectedLanguage', lang);
    this.langOpen = false;
  }

  isManager(): boolean {
    const role = this.authService.getUserRole();
    return role === 'manager';
  }

  isGuest(): boolean {
    const role = this.authService.getUserRole();
    return !role || role === 'guest';
  }
}