import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { ReservationService, AvailabilityWindow, Table, CreateBookingRequest } from '../../services/reservation.service';

@Component({
  selector: 'app-reservation',
  standalone: true,
  templateUrl: './reservation.component.html',
  styleUrl: './reservation.component.css',
  imports: [CommonModule, FormsModule, TranslateModule]
})
export class ReservationComponent implements OnInit {
  email: string = '';
  guests: number = 0;
  date: string = '';
  time: string = '';
  minDate: string = '';
  minTime: string = '10:00';
  maxTime: string = '22:00';
  
  availableTables: Table[] = [];
  selectedTable: Table | null = null;
  showTables: boolean = false;
  loading: boolean = false;
  error: string = '';

  constructor(
    private reservationService: ReservationService,
    private router: Router
  ) {}

  ngOnInit() {
    this.initializeDateTime();
  }

  initializeDateTime() {
    this.setMinDate();
    this.setDefaultDate();
    this.updateMinTime();
    this.setDefaultTime();
  }

  setMinDate() {
    const today = new Date();
    this.minDate = today.toISOString().split('T')[0];
  }

  setDefaultDate() {
    const today = new Date();
    this.date = today.toISOString().split('T')[0];
  }

  updateMinTime() {
    // minimum time = current time
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    
    let roundedMinutes = minutes < 30 ? 30 : 0;
    let roundedHours = minutes < 30 ? hours : hours + 1;
    
    if (roundedHours < 10) {
      this.minTime = '10:00';
    } 
    else if (roundedHours >= 22) {
      this.minTime = '10:00';
      // time after 22:00 -> minimum date is tomorrow
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      this.minDate = tomorrow.toISOString().split('T')[0];
      this.date = tomorrow.toISOString().split('T')[0];
    }
    else {
      this.minTime = `${roundedHours.toString().padStart(2, '0')}:${roundedMinutes.toString().padStart(2, '0')}`;
    }
  }

  setDefaultTime() {
    // set time as minimum avail time
    this.time = this.minTime;
  }

  checkFormComplete() {
    if (this.email && this.guests > 0 && this.date && this.time) {
      this.loadAvailableTables();
    } else {
      this.showTables = false;
    }
  }

  loadAvailableTables() {
    this.loading = true;
    this.error = '';
    
    // form datetime: date + time
    const datetime = `${this.date}T${this.time}:00`;
    
    console.log('Requesting available tables for:', datetime);
    
    this.reservationService.getAvailableBookings(datetime).subscribe({
      next: (response) => {
        console.log('Available bookings response:', response);
        
        // group tables
        const uniqueTables = new Map<string, Table>();
        
        response.bookings.forEach((slot: AvailabilityWindow) => {
          if (slot.table.id && !uniqueTables.has(slot.table.id)) {
            uniqueTables.set(slot.table.id, slot.table);
          }
        });
        
        this.availableTables = Array.from(uniqueTables.values());
        this.showTables = true;
        this.loading = false;
        
        if (this.availableTables.length === 0) {
          this.error = 'No available tables for this time';
        }
      },
      error: (err) => {
        console.error('Error loading available tables:', err);
        this.error = 'Error loading tables';
        this.loading = false;
      }
    });
  }

  selectTable(table: Table) {
    this.selectedTable = table;
  }

  isTableSelected(table: Table): boolean {
    return this.selectedTable?.id === table.id;
  }

  continue() {
    if (!this.selectedTable) {
      alert('Please select a table');
      return;
    }

    if (this.guests > this.selectedTable.seats) {
      alert(`This table can accommodate only ${this.selectedTable.seats} guests`);
      return;
    }

    this.loading = true;
    this.error = '';

    const guestName = this.email.split('@')[0];
    const datetime = `${this.date}T${this.time}:00`;

    const bookingRequest: CreateBookingRequest = {
      tableId: this.selectedTable.id,
      mainGuestName: guestName,
      mainGuestEmail: this.email,
      numberOfGuests: this.guests,
      datetime: datetime
    };

    console.log('Sending booking request:', bookingRequest);

    this.reservationService.createBooking(bookingRequest).subscribe({
      next: (response) => {
        this.reservationService.setReservation({
          email: this.email,
          guests: this.guests,
          date: this.date,
          time: this.time,
          tableNumber: this.selectedTable!.number,
          tableDetails: this.selectedTable!.details,
          seats: this.selectedTable!.seats
        });

        this.loading = false;
        this.router.navigate(['/reservation/review'], {
          state: { bookingId: response.bookingId, bookingCode: response.bookingCode }
        });
      },
      error: (err) => {
        console.error('Error creating booking:', err);
        console.error('Error details:', err.error);
        this.error = 'Error creating booking. Please try again later.';
        this.loading = false;
      }
    });
  }
}