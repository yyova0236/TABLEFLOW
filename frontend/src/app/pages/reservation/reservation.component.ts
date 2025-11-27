import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ReservationService } from '../../services/reservation.service';

@Component({
  selector: 'app-reservation',
  standalone: false,
  templateUrl: './reservation.component.html',
  styleUrl: './reservation.component.css'
})
export class ReservationComponent implements OnInit {
  email: string = '';
  guests: number = 0;
  date: string = '';
  time: string = '';
  minDate: string = '';
  minTime: string = '10:00';
  maxTime: string = '22:00';
  
  availableTables: any[] = [];
  selectedTable: any = null;
  showTables: boolean = false;

  constructor(
    private reservationService: ReservationService,
    private router: Router
  ) {}

  ngOnInit() {
    this.setMinDate();
    this.setDefaultDate();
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

  setDefaultTime() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    
    let roundedMinutes = minutes < 30 ? 30 : 0;
    let roundedHours = minutes < 30 ? hours : hours + 1;
    
    if (roundedHours < 10) {
      this.time = '10:00';
    } 
    else if (roundedHours >= 22) {
      this.time = '10:00';
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      this.date = tomorrow.toISOString().split('T')[0];
    }
    else {
      this.time = `${roundedHours.toString().padStart(2, '0')}:${roundedMinutes.toString().padStart(2, '0')}`;
    }
  }

  checkFormComplete() {
    if (this.email && this.guests > 0 && this.date && this.time) {
      this.showTables = true;
      this.loadAvailableTables();
    } else {
      this.showTables = false;
    }
  }

  loadAvailableTables() {
    this.availableTables = [
      { number: 1, seats: 4, details: 'By the window' },
      { number: 2, seats: 4, details: 'Center area' },
      { number: 3, seats: 6, details: 'Private corner' },
      { number: 4, seats: 2, details: 'Bar seating' }
    ];
  }

  selectTable(table: any) {
    this.selectedTable = table;
  }

  continue() {
    if (!this.selectedTable) {
      alert('Please select a table');
      return;
    }

    this.reservationService.setReservation({
      email: this.email,
      guests: this.guests,
      date: this.date,
      time: this.time,
      tableNumber: this.selectedTable.number,
      tableDetails: this.selectedTable.details,
      seats: this.selectedTable.seats
    });

    this.router.navigate(['/reservation/confirmation']);
  }
}