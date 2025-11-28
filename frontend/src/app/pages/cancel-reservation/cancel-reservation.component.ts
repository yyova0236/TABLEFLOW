import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cancel-reservation',
  standalone: false,
  templateUrl: './cancel-reservation.component.html',
  styleUrls: ['./cancel-reservation.component.css']
})
export class CancelReservationComponent {
  bookingCode: string = '';
  showToast: boolean = false;

  constructor(private router: Router) {}

  goBack() {
    this.router.navigate(['/']);
  }

  cancelBooking() {
    if (!this.bookingCode) return;
    console.log('Cancelling booking:', this.bookingCode);
    
    this.bookingCode = '';
    this.showToast = true;
    
    setTimeout(() => {
      this.showToast = false;
      this.router.navigate(['/']);
    }, 4000);
  }
}