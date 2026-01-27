import { Component } from '@angular/core';
import { AuthService } from '../../auth/auth.service';

@Component({
  selector: 'app-footer',
  standalone: false,
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css'
})
export class FooterComponent {
  // translations
  t = {
    cancelReservation: 'FOOTER.CANCEL_RESERVATION'
  };

  constructor(private authService: AuthService) {}

  isGuest(): boolean {
    const role = this.authService.getUserRole();
    return !role || role === 'guest';
  }
}