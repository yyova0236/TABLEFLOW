import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ReservationService, ReservationData } from '../../services/reservation.service';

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
    private router: Router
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

  confirmBooking() {
    if (!this.reservation) return;

    const guestName = this.reservation.name || this.reservation.email.split('@')[0];
    
    // detailed logging
    console.log('== BOOKING DEBUG ==');
    console.log('Original date:', this.reservation.date);
    console.log('Original time:', this.reservation.time);
    console.log('Combined string:', `${this.reservation.date}T${this.reservation.time}:00`);
    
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
        this.router.navigate(['/reservation/success']);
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