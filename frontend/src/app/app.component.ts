import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: false,
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  title = 'webtech-projekt';
  isLoginPage = false;
  isKitchenPage = false;
  isManagerPage = false;
  isWaiterPage = false;

  constructor(
    private translate: TranslateService,
    private router: Router
  ) {
    this.translate.addLangs(['en', 'ua', 'de']);
    this.translate.setDefaultLang('en');

    this.checkCurrentPage();
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: NavigationEnd) => {
      this.checkCurrentPage();
    });
  }

  ngOnInit() {
    const savedLang = localStorage.getItem('selectedLanguage') || 'en';
    this.translate.use(savedLang);
  }

  private checkCurrentPage(): void {
    this.isLoginPage = this.router.url === '/login';
    this.isKitchenPage = this.router.url.includes('/kitchen');
    this.isManagerPage = this.router.url.includes('/manager');
    this.isWaiterPage = this.router.url.includes('/waiter');
  }
}
