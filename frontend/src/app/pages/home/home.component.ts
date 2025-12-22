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
    reserveBtn: 'HOME.RESERVE_BTN'
  };

  constructor(private router: Router) {}
  
  reservation() {
    this.router.navigate(['/reservation']);
  }

  menu() {
    this.router.navigate(['/menu']);
  }
}
