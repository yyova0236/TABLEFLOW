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

  generateBookingCode(): string {
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const numbers = '0123456789';
    
    let code = '';
  
    for (let i = 0; i < 3; i++) {
      code += letters.charAt(Math.floor(Math.random() * letters.length));
    }

    for (let i = 0; i < 3; i++) {
      code += numbers.charAt(Math.floor(Math.random() * numbers.length));
    }
    
    return code;
  }

  confirmBooking() {
    if (!this.reservation) return;
    const bookingCode = this.generateBookingCode();
    localStorage.setItem('bookingCode', bookingCode);
    localStorage.setItem('bookingEmail', this.reservation.email);
    
    const bookingData = {
      email: this.reservation.email,
      tableNumber: this.reservation.tableNumber,
      date: this.reservation.date,
      time: this.reservation.time,
      guests: this.reservation.guests,
      tableDetails: this.reservation.tableDetails || '',
      bookingCode: bookingCode
    };
    
    localStorage.setItem('lastBooking', JSON.stringify(bookingData));
    this.reservationService.clearReservation();
    this.router.navigate(['/reservation/success']);
  }
}