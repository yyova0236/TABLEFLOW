import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ToastService } from '../../../shared/services/toast.service';
import { ReservationService } from '../../../services/reservation.service';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-cancel-reservation',
  standalone: false,
  templateUrl: './cancel-reservation.component.html',
  styleUrls: ['./cancel-reservation.component.css']
})
export class CancelReservationComponent {
  bookingCode: string = '';
    private lastCancelledCode: string = '';

  constructor(
    private router: Router,
    private toastService: ToastService,
    private reservationService: ReservationService
  ) {}

  goBack() {
    this.router.navigate(['/']);
  }

  cancelBooking() {
    const raw = this.bookingCode?.trim();
    if (!raw) {
      this.toastService.show('Please enter your booking code', 'error');
      return;
    }

    const code = raw.toUpperCase();

    const isValidFormat = /^[A-Z0-9]{6,10}$/.test(code);
    if (!isValidFormat) {
      this.toastService.show('Booking code looks invalid. Please check and try again', 'error');
      return;
    }

    this.reservationService.deleteBooking(code).subscribe({
      next: (res) => {
          this.lastCancelledCode = code;
        this.bookingCode = '';
        this.toastService.show(res?.message || 'Your booking has been cancelled successfully', 'success');
      },
      error: (err: HttpErrorResponse) => {
        if (err.status === 403){
            if (code === this.lastCancelledCode) {
              this.toastService.show('This booking was already cancelled', 'error');
            } else {
              this.toastService.show('Booking not found', 'error');
            }
        } else if (err.error?.message) {
          this.toastService.show(err.error.message, 'error');
        } else {
          this.toastService.show('Failed to cancel booking. Please try again', 'error');
        }
      }
    });
  }
}