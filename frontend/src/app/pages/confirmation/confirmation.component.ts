import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ReservationService, ReservationData } from '../../services/reservation.service';

@Component({
  selector: 'app-confirmation',
  standalone: false,
  templateUrl: './confirmation.component.html',
  styleUrl: './confirmation.component.css'
})
export class ConfirmationComponent implements OnInit {
  reservation: ReservationData | null = null;

  constructor(
    private reservationService: ReservationService,
    private router: Router
  ) {}

  ngOnInit() {
    this.reservation = this.reservationService.getReservation();
    
    if (!this.reservation) {
      this.router.navigate(['/home']);
    }
  }

  goBack() {
    this.router.navigate(['/reservation']);
  }

  confirmBooking() {
    alert('Booking confirmed! You will receive a confirmation email shortly.');
    this.reservationService.clearReservation();
    this.router.navigate(['/home']);
  }
}