import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  // translations
  t = {
    title: 'HOME.TITLE',
    reserveBtn: 'HOME.RESERVE_BTN',
    aboutTitle: 'HOME.ABOUT_TITLE',
    aboutText1: 'HOME.ABOUT_TEXT1',
    aboutText2: 'HOME.ABOUT_TEXT2',
    aboutSignature: 'HOME.ABOUT_SIGNATURE',
    contactBtn: 'HOME.CONTACT_BTN',
    menuTitle: 'HOME.MENU_TITLE',
    menuSubtitle: 'HOME.MENU_SUBTITLE',
    menuText1: 'HOME.MENU_TEXT1',
    menuText2: 'HOME.MENU_TEXT2',
    viewMenuBtn: 'HOME.VIEW_MENU_BTN'
  };

  constructor(private router: Router) {}
  
  reservation() {
    this.router.navigate(['/guest/reservation']);
  }

  menu() {
    this.router.navigate(['/guest/menu']);
  }
}
