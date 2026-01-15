import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastService } from '../../../shared/services/toast.service';
import { ReservationService, RestaurantInfo } from '../../../services/reservation.service';

interface BookingData {
  name?: string;
  email: string;
  tableNumber: number;
  date: string;
  time: string;
  guests: number;
  tableDetails?: string;
  bookingCode?: string;
}

@Component({
  selector: 'app-success',
  standalone: false,
  templateUrl: './success.component.html',
  styleUrls: ['./success.component.css']
})
export class SuccessComponent implements OnInit {
  name: string = '';
  bookingCode: string = '';
  email: string = '';
  tableNumber: number = 0;
  date: string = '';
  time: string = '';
  guests: number = 0;
  tableDetails: string = '';
  restaurantAddress: string = '';

  constructor(
    private router: Router,
    private toastService: ToastService,
    private reservationService: ReservationService
  ) {}

  ngOnInit() {
  this.bookingCode = localStorage.getItem('bookingCode') || '';
  this.email = localStorage.getItem('bookingEmail') || '';
  this.name = localStorage.getItem('bookingName') || '';

  // fetch rest. address
  this.reservationService.getRestaurantInfo().subscribe({
    next: (info: RestaurantInfo) => {
      this.restaurantAddress = `${info.street} ${info.houseNumber}, ${info.city}, ${info.postalCode}, ${info.country}`;
    },
    error: (err: any) => {
      console.error('Failed to load restaurant info:', err);
      this.restaurantAddress = 'Pontstraße 123, Aachen, 52062, Germany';
    }
  });

  const lastBookingStr = localStorage.getItem('lastBooking');
  console.log('Retrieved lastBooking:', lastBookingStr);
  
  if (lastBookingStr) {
    try {
      const bookingData: BookingData = JSON.parse(lastBookingStr);
      console.log('Parsed booking data:', bookingData);
      
      this.email = bookingData.email;
      this.tableNumber = bookingData.tableNumber;
      this.date = bookingData.date;
      this.time = bookingData.time;
      this.guests = bookingData.guests;
      this.tableDetails = bookingData.tableDetails || '';
      
      console.log('tableDetails:', this.tableDetails);
      
      if (!this.name && bookingData.name) {
        this.name = bookingData.name;
      }
      if (bookingData.bookingCode) {
        this.bookingCode = bookingData.bookingCode;
      }
    } catch (e) {
      console.error('Error parsing booking data:', e);
    }
  }

  if (!this.bookingCode) {
    this.router.navigate(['/reservation']);
  }
}

  goToHome() {
    localStorage.removeItem('bookingCode');
    localStorage.removeItem('bookingEmail');
    localStorage.removeItem('lastBooking');
    this.router.navigate(['/']);
  }

  copyBookingCode() {
    navigator.clipboard.writeText(this.bookingCode);
    this.toastService.show('Your booking code has been copied to the clipboard', 'success');
  }
}