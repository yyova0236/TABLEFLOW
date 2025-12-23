import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ToastService } from '../../shared/services/toast.service';

@Component({
  selector: 'app-cancel-reservation',
  standalone: false,
  templateUrl: './cancel-reservation.component.html',
  styleUrls: ['./cancel-reservation.component.css']
})
export class CancelReservationComponent {
  bookingCode: string = '';

  constructor(private router: Router, private toastService: ToastService) {}

  goBack() {
    this.router.navigate(['/']);
  }

  cancelBooking() {
    if (!this.bookingCode) return;
    
    this.bookingCode = '';
    this.toastService.show('Your booking has been cancelled successfully.', 'success');
  }
}