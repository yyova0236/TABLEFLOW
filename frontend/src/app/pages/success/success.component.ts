import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

interface BookingData {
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
  bookingCode: string = '';
  email: string = '';
  tableNumber: number = 0;
  date: string = '';
  time: string = '';
  guests: number = 0;
  tableDetails: string = '';
  showToast: boolean = false;

  constructor(private router: Router) {}

  ngOnInit() {
  this.bookingCode = localStorage.getItem('bookingCode') || '';
  this.email = localStorage.getItem('bookingEmail') || '';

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
    this.showToast = true;
  
    setTimeout(() => {
      this.showToast = false;
    }, 6000);
  }
}