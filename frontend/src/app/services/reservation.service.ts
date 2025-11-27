import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface ReservationData {
  email: string;
  guests: number;
  date: string;
  time: string;
  tableNumber: number;
  tableDetails: string;
  seats: number;
}

@Injectable({
  providedIn: 'root'
})
export class ReservationService {
  private reservationData = new BehaviorSubject<ReservationData | null>(null);
  currentReservation = this.reservationData.asObservable();

  constructor() { }

  setReservation(data: ReservationData) {
    this.reservationData.next(data);
  }

  getReservation(): ReservationData | null {
    return this.reservationData.value;
  }

  clearReservation() {
    this.reservationData.next(null);
  }
}