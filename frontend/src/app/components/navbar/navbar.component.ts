import { Component } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-navbar',
  standalone: false,
  templateUrl: './navbar.component.html'
})
export class NavbarComponent {
  isHomePage = false;
  currentLang: string;
  languages = [
    { code: 'en', label: 'EN', flag: '🇬🇧' },  // ✅ Англійська першою
    { code: 'ua', label: 'UA', flag: '🇺🇦' },
    { code: 'de', label: 'DE', flag: '🇩🇪' }
  ];
  
  isLangMenuOpen = false;
  private closeTimeout: any;

  constructor(
    private router: Router,
    private translate: TranslateService
  ) {
    // Перевірка чи це HomePage
    this.isHomePage = this.router.url === '/home' || this.router.url === '/';
    
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: NavigationEnd) => {
      this.isHomePage = event.url === '/home' || event.url === '/';
    });

    // Ініціалізація мови (англійська за замовчуванням)
    this.currentLang = this.translate.currentLang || 'en';  // ✅ 'en' за замовчуванням
    
    this.translate.onLangChange.subscribe(event => {
      this.currentLang = event.lang;
    });
  }

  // Методи для перемикача мови
  openLangMenu() {
    if (this.closeTimeout) {
      clearTimeout(this.closeTimeout);
    }
    this.isLangMenuOpen = true;
  }

  closeLangMenu() {
    this.closeTimeout = setTimeout(() => {
      this.isLangMenuOpen = false;
    }, 5000);
  }

  switchLanguage(lang: string) {
    this.translate.use(lang);
    localStorage.setItem('selectedLanguage', lang);
    
    setTimeout(() => {
      this.isLangMenuOpen = false;
    }, 1000);
  }

  keepMenuOpen() {
    if (this.closeTimeout) {
      clearTimeout(this.closeTimeout);
    }
  }
}