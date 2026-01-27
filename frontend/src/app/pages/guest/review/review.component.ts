import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ReservationService, ReservationData } from '../../../services/reservation.service';
import { ToastService } from '../../../shared/services/toast.service';

@Component({
  selector: 'app-review',
  standalone: false,
  templateUrl: './review.component.html',
  styleUrl: './review.component.css'
})
export class ReviewComponent implements OnInit {
  reservation: ReservationData | null = null;

  constructor(
    private reservationService: ReservationService,
    private router: Router,
    private toastService: ToastService
  ) {}

  ngOnInit() {
    this.reservation = this.reservationService.getReservation();
    
    if (!this.reservation) {
      this.router.navigate(['/reservation']);
    }
  }

  goBack() {
    this.router.navigate(['/reservation']);
  }

  getGuestWord(count: number): string {
    const lastDigit = count % 10;
    const lastTwoDigits = count % 100;
    
    // 11-14
    if (lastTwoDigits >= 11 && lastTwoDigits <= 14) {
      return 'RESERVATION.GUEST_MANY';
    }
    
    // 1
    if (lastDigit === 1) {
      return 'RESERVATION.GUEST_SINGULAR';
    }
    
    // 2 3 4
    if (lastDigit >= 2 && lastDigit <= 4) {
      return 'RESERVATION.GUEST_FEW';
    }
    return 'RESERVATION.GUEST_MANY';
  }

  confirmBooking() {
    if (!this.reservation) return;

    // validate name and email
    if (!this.reservation.name || this.reservation.name.trim() === '') {
      this.toastService.show('Please fill in your name', 'error');
      return;
    }

    if (!this.reservation.email || this.reservation.email.trim() === '') {
      this.toastService.show('Please fill in your email', 'error');
      return;
    }

    const guestName = this.reservation.name || this.reservation.email.split('@')[0];    
    const datetimeObj = new Date(`${this.reservation.date}T${this.reservation.time}:00`);
    console.log('Date object:', datetimeObj);
    console.log('Date object valid?', !isNaN(datetimeObj.getTime()));
    console.log('Local datetime:', datetimeObj.toLocaleString());
    
    // ISO datetime
    const datetime = datetimeObj.toISOString();
    console.log('ISO datetime:', datetime);

    const bookingRequest = {
      tableId: this.reservation.tableId,
      mainGuestName: guestName,
      mainGuestEmail: this.reservation.email,
      numberOfGuests: this.reservation.guests,
      datetime: datetime
    };
    console.log('Full booking request:', JSON.stringify(bookingRequest, null, 2));
    console.log('Reservation data:', this.reservation);

    this.reservationService.createBooking(bookingRequest).subscribe({
      next: (response) => {
        console.log('Booking created:', response);
        localStorage.setItem('bookingCode', response.bookingCode);
        localStorage.setItem('bookingEmail', this.reservation!.email);
        localStorage.setItem('bookingName', this.reservation!.name);
        
        const bookingData = {
          name: this.reservation!.name,
          email: this.reservation!.email,
          tableNumber: this.reservation!.tableNumber,
          date: this.reservation!.date,
          time: this.reservation!.time,
          guests: this.reservation!.guests,
          tableDetails: this.reservation!.tableDetails || '',
          bookingCode: response.bookingCode
        };
        
        localStorage.setItem('lastBooking', JSON.stringify(bookingData));
        this.reservationService.clearReservation();
        this.router.navigate(['/guest/reservation/success']);
      },
      error: (err) => {
        console.error('Error creating booking:', err);
        console.error('Error status:', err.status);
        console.error('Error message:', err.error);
        alert(`Error creating booking: ${err.error?.error || 'Please try again.'}`);
      }
    });
  }
}