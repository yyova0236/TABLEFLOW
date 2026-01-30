import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { LoadingAnimationComponent } from '@/app/shared/components/loading-animation/loading-animation.component';
import { ReservationService, AvailabilityWindow, Table } from '../../../services/reservation.service';
import { ToastService } from '../../../shared/services/toast.service';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-reservation',
  standalone: true,
  templateUrl: './reservation.component.html',
  styleUrl: './reservation.component.css',
  imports: [CommonModule, FormsModule, TranslateModule, LoadingAnimationComponent]
})
export class ReservationComponent implements OnInit {
  name: string = '';
  email: string = '';
  guests: number = 1;
  date: string = '';
  time: string = '';
  minDate: string = '';
  minTime: string = '12:00';
  maxTime: string = '22:00';
  lastClosedToastDate: string | null = null;
  
  availableTables: Table[] = [];
  selectedTable: Table | null = null;
  showTables: boolean = false;
  loading: boolean = false;
  error: string = '';

  // translations
  t = {
    title: 'RESERVATION.TITLE',
    subtitle: 'RESERVATION.SUBTITLE',
    name: 'RESERVATION.NAME',
    enterName: 'RESERVATION.ENTER_NAME',
    email: 'RESERVATION.EMAIL',
    enterEmail: 'RESERVATION.ENTER_EMAIL',
    guests: 'RESERVATION.GUESTS',
    date: 'RESERVATION.DATE',
    time: 'RESERVATION.TIME',
    availableTablesList: 'RESERVATION.AVAILABLE_TABLES_LIST',
    chooseTable: 'RESERVATION.CHOOSE_TABLE',
    tableNumber: 'RESERVATION.TABLE_NUMBER',
    seats: 'RESERVATION.SEATS',
    fillDetails: 'RESERVATION.FILL_DETAILS',
    submit: 'RESERVATION.SUBMIT'
  };

  constructor(
    private reservationService: ReservationService,
    private router: Router,
    private toastService: ToastService
  ) {}

  ngOnInit() {
    const saved = this.reservationService.getReservation();
    if (saved) {
      this.name = saved.name;
      this.email = saved.email;
      this.guests = saved.guests;
      this.date = saved.date;
      this.time = saved.time;
      this.selectedTable = {
        id: saved.tableId,
        number: saved.tableNumber,
        seats: saved.seats,
        details: saved.tableDetails
      };
      this.setMinDate();
      this.updateMinTime();
      return;
    }
    this.initializeDateTime();
  }

  getOpeningTimeForDate(dateStr: string): string {
    const date = new Date(dateStr + 'T00:00:00');
    const dayOfWeek = date.getDay();
    
    if (dayOfWeek === 0) {
      return '00:00';
    }
    
    if (dayOfWeek >= 1 && dayOfWeek <= 4) {
      return '12:00';
    }
    if (dayOfWeek === 5 || dayOfWeek === 6) {
      return '15:00';
    }
    
    return '12:00';
  }

  getClosingTimeForDate(dateStr: string): string {
    const date = new Date(dateStr + 'T00:00:00');
    const dayOfWeek = date.getDay();
    
    if (dayOfWeek === 0) {
      return '00:00';
    }
    
    if (dayOfWeek >= 1 && dayOfWeek <= 4) {
      return '22:00';
    }
    
    if (dayOfWeek === 5 || dayOfWeek === 6) {
      return '23:59';
    }
    
    return '22:00';
  }

  isRestaurantClosed(dateStr: string): boolean {
    const date = new Date(dateStr + 'T00:00:00');
    const dayOfWeek = date.getDay();
    return dayOfWeek === 0;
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
    const now = new Date();
    const currentHours = now.getHours();
    const currentMinutes = now.getMinutes();
    let roundedMinutes = currentMinutes < 30 ? 30 : 0;
    let roundedHours = currentMinutes < 30 ? currentHours : currentHours + 1;
    let targetDate = new Date(now);
    
    if (roundedHours >= 24) {
      targetDate.setDate(targetDate.getDate() + 1);
      roundedHours = 0;
    }
    
    targetDate.setHours(roundedHours, roundedMinutes, 0, 0);

    for (let i = 0; i < 8; i++) {
      const dateStr = targetDate.getFullYear() + '-' + 
                      String(targetDate.getMonth() + 1).padStart(2, '0') + '-' + 
                      String(targetDate.getDate()).padStart(2, '0');

      const openTime = this.getOpeningTimeForDate(dateStr);
      const closeTime = this.getClosingTimeForDate(dateStr);
      
      if (this.isRestaurantClosed(dateStr)) {
        console.log('Restaurant closed, moving to next day');
        targetDate.setDate(targetDate.getDate() + 1);
        targetDate.setHours(0, 0, 0, 0);
        continue;
      }
      
      const [openHour, openMin] = openTime.split(':').map(Number);
      const [closeHour, closeMin] = closeTime.split(':').map(Number);
      const targetHours = targetDate.getHours();
      const targetMinutes = targetDate.getMinutes();
      const targetTimeInMinutes = targetHours * 60 + targetMinutes;
      const openTimeInMinutes = openHour * 60 + openMin;
      const closeTimeInMinutes = closeHour * 60 + closeMin;

      if (targetTimeInMinutes >= openTimeInMinutes && targetTimeInMinutes < closeTimeInMinutes) {
        this.date = dateStr;
        return;
      } else if (targetTimeInMinutes < openTimeInMinutes) {
        this.date = dateStr;
        return;
      } else {
        targetDate.setDate(targetDate.getDate() + 1);
        targetDate.setHours(0, 0, 0, 0);
        continue;
      }
    }
    
    const fallbackDate = now.getFullYear() + '-' + 
                         String(now.getMonth() + 1).padStart(2, '0') + '-' + 
                         String(now.getDate()).padStart(2, '0');
    this.date = fallbackDate;
  }

  updateMinTime() {
    const now = new Date();
    const selectedDate = new Date(this.date + 'T00:00:00');
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    selectedDate.setHours(0, 0, 0, 0);
    
    const openTime = this.getOpeningTimeForDate(this.date);
    const closeTime = this.getClosingTimeForDate(this.date);
    
    // сheck if rest. closed on particular day
    if (this.isRestaurantClosed(this.date)) {
      let nextDate = new Date(selectedDate);
      for (let i = 1; i <= 7; i++) {
        nextDate.setDate(nextDate.getDate() + 1);
        const nextDateStr = nextDate.toISOString().split('T')[0];
        if (!this.isRestaurantClosed(nextDateStr)) {
          this.minDate = nextDateStr;
          this.date = nextDateStr;
          this.minTime = this.getOpeningTimeForDate(nextDateStr);
          this.maxTime = this.getClosingTimeForDate(nextDateStr);
          return;
        }
      }
    }
    
    // сheck if date is today
    if (selectedDate.getTime() === today.getTime()) {
      const currentHours = now.getHours();
      const currentMinutes = now.getMinutes();
      
      let roundedMinutes = currentMinutes < 30 ? 30 : 0;
      let roundedHours = currentMinutes < 30 ? currentHours : currentHours + 1;
      
      const currentTime = `${roundedHours.toString().padStart(2, '0')}:${roundedMinutes.toString().padStart(2, '0')}`;
      if (currentTime < openTime) {
        this.minTime = openTime;
      } else if (currentTime >= closeTime) {
        let nextDate = new Date(selectedDate);
        nextDate.setDate(nextDate.getDate() + 1);
        const nextDateStr = nextDate.toISOString().split('T')[0];
        
        for (let i = 0; i < 7; i++) {
          if (!this.isRestaurantClosed(nextDateStr)) {
            this.date = nextDateStr;
            this.minDate = nextDateStr;
            this.minTime = this.getOpeningTimeForDate(nextDateStr);
            this.maxTime = this.getClosingTimeForDate(nextDateStr);
            return;
          }
          nextDate.setDate(nextDate.getDate() + 1);
        }
      } else {
        this.minTime = currentTime;
      }
    } else {
      this.minTime = openTime;
    }
    
    this.maxTime = closeTime;
  }

  setDefaultTime() {
    const now = new Date();
    const selectedDate = new Date(this.date + 'T00:00:00');
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    selectedDate.setHours(0, 0, 0, 0);
    
    const openTime = this.getOpeningTimeForDate(this.date);
    const closeTime = this.getClosingTimeForDate(this.date);
    
    if (selectedDate.getTime() === today.getTime()) {
      const currentHours = now.getHours();
      const currentMinutes = now.getMinutes();
      
      let roundedMinutes = currentMinutes < 30 ? 30 : 0;
      let roundedHours = currentMinutes < 30 ? currentHours : currentHours + 1;
      
      const roundedTime = `${roundedHours.toString().padStart(2, '0')}:${roundedMinutes.toString().padStart(2, '0')}`;
      
      if (roundedTime >= closeTime) {
        this.time = openTime;
      } else if (roundedTime < openTime) {
        this.time = openTime;
      } else {
        this.time = roundedTime;
      }
    } else {
      this.time = openTime;
    }
  }

  onGuestsChange() {
    const value = Number(this.guests);
    if (!Number.isFinite(value) || value < 1) {
      this.showTables = false;
      return;
    } else {
      this.guests = Math.floor(value);
      if (this.date && this.time) {
        this.checkDateAndTimeComplete();
      }
    }
  }

  checkDateAndTimeComplete() {
    if (!(this.name && this.email && this.guests > 0 && this.date && this.time)) {
      this.showTables = false;
      return;
    }

    if (this.date && this.isRestaurantClosed(this.date)) {
      if (this.lastClosedToastDate !== this.date) {
        this.toastService.show('Restaurant is closed on this date. Please choose another date.', 'error');
        this.lastClosedToastDate = this.date;
      }
      this.showTables = false;
      this.error = 'Restaurant is closed on this date.';
      return;
    } else {
      this.lastClosedToastDate = null;
    }

    // check if time within working hours
    const openTime = this.getOpeningTimeForDate(this.date);
    const closeTime = this.getClosingTimeForDate(this.date);
    if (this.time < openTime || this.time >= closeTime) {
      this.toastService.show('Restaurant is closed at this time. Please choose another time.', 'error');
      this.showTables = false;
      this.error = 'Restaurant is closed at this time.';
      return;
    }

    this.error = '';
    this.loadAvailableTables();
  }

  checkFormComplete() {
    if (!(this.name && this.email && this.guests > 0 && this.date && this.time)) {
      this.showTables = false;
    }
  }

  onDateChange() {
    this.updateMinTime();
    this.setDefaultTime();
    this.checkDateAndTimeComplete();
  }

  loadAvailableTables() {
    this.loading = true;
    this.error = '';
    
    // form datetime: date + time
    const datetimeObj = new Date(`${this.date}T${this.time}:00`);
    const datetime = datetimeObj.toISOString();
    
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
        this.availableTables = Array.from(uniqueTables.values()).filter(table => table.seats >= this.guests);
        this.showTables = true;
        this.loading = false;
        if (this.availableTables.length === 0) {
          this.error = 'No available tables for this time';
          this.showTables = false;
        } else {
          this.error = '';
        }
      },
      error: (err: HttpErrorResponse) => {
        this.loading = false;
        this.availableTables = [];
        this.showTables = false;
        if (err.status === 400) {
          const message = err.error?.error || err.error?.message || 'Restaurant is closed at the selected time.';
          this.error = message;
        } else {
          this.toastService.show('Something went wrong. Please try again.', 'error');
          this.error = 'Something went wrong. Please try again.';
        }
      }
    });
  }

  selectTable(table: Table) {
    this.selectedTable = table;
  }

  isTableSelected(table: Table): boolean {
    return this.selectedTable?.id === table.id;
  }

  isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  continue() {
    // Validate name
    if (!this.name || this.name.trim() === '') {
      this.toastService.show('Please fill in your name', 'error');
      return;
    }

    // validate email
    if (!this.email || this.email.trim() === '') {
      this.toastService.show('Please fill in your email', 'error');
      return;
    }

    if (!this.isValidEmail(this.email)) {
      this.toastService.show('Please enter a valid email address', 'error');
      return;
    }

    // validate table selection
    if (!this.selectedTable) {
      this.toastService.show('Please select a table', 'error');
      return;
    }

    if (this.guests > this.selectedTable.seats) {
      alert(`This table can accommodate only ${this.selectedTable.seats} guests`);
      return;
    }

    // save reservation data
    this.reservationService.setReservation({
      name: this.name,
      email: this.email,
      guests: this.guests,
      date: this.date,
      time: this.time,
      tableId: this.selectedTable.id,
      tableNumber: this.selectedTable.number,
      tableDetails: this.selectedTable.details,
      seats: this.selectedTable.seats
    });

    this.router.navigate(['/guest/reservation/review']);
  }

  // load nearest 10 available windows
  loadNearestTables() {
    this.loading = true;
    this.error = '';

    this.reservationService.getAvailableBookings().subscribe({
      next: (response) => {
        // group by unique table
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
          this.error = 'No available tables right now';
        }
      },
      error: (err: HttpErrorResponse) => {
        this.loading = false;
        this.availableTables = [];
        this.showTables = false;

        if (err.status === 400) {
          const message = err.error?.error || err.error?.message || 'Bad request';
          this.toastService.show(message, 'error');
        } else {
          this.toastService.show('Something went wrong. Please try again.', 'error');
        }
      }
    });
  }
}