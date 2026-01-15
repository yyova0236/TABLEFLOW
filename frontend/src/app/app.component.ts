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

  constructor(
    private translate: TranslateService,
    private router: Router
  ) {
    this.translate.addLangs(['en', 'ua', 'de']);
    this.translate.setDefaultLang('en');
    
    this.isLoginPage = this.router.url === '/login';
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: NavigationEnd) => {
      this.isLoginPage = event.url === '/login';
    });
  }

  ngOnInit() {
    const savedLang = localStorage.getItem('selectedLanguage') || 'en';
    this.translate.use(savedLang);
  }
}
