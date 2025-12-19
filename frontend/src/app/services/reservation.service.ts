import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface ReservationData {
  email: string;
  guests: number;
  date: string;
  time: string;
  tableNumber: number;
  tableDetails: string;
  seats: number;
}

export interface Table {
  id: string;
  number: number;
  seats: number;
  details: string;
}

export interface AvailabilityWindow {
  table: Table;
  availableSlots: string[];
}

export interface CreateBookingRequest {
  tableId: string;
  mainGuestName: string;
  mainGuestEmail: string;
  numberOfGuests: number;
  datetime: string;
}

export interface CreateBookingResponse {
  bookingCode: string;
  bookingId: string;
  bookingTimeTo: string;
}

@Injectable({
  providedIn: 'root'
})
export class ReservationService {
  private apiUrl = environment.apiUrl || 'http://localhost:3000/api';
  private reservationData = new BehaviorSubject<ReservationData | null>(null);
  currentReservation = this.reservationData.asObservable();

  constructor(private http: HttpClient) {}

  setReservation(data: ReservationData) {
    this.reservationData.next(data);
  }

  getReservation(): ReservationData | null {
    return this.reservationData.value;
  }

  clearReservation() {
    this.reservationData.next(null);
  }

  // API methods
  getAvailableBookings(datetime?: string): Observable<{ bookings: AvailabilityWindow[] }> {
    let params = new HttpParams();
    if (datetime) {
      params = params.set('datetime', datetime);
    }
    return this.http.get<any>(
      `${this.apiUrl}/bookings/available`,
      { params }
    ).pipe(
      (source) => new Observable(observer => {
        source.subscribe({
          next: (response) => {
            console.log('Raw response from backend:', response);
            
            const groupedByTable = new Map<string, any>();
            
            response.bookings.forEach((booking: any) => {
              const tableId = booking.id || booking._id;
              
              console.log('Processing booking:', { 
                tableId, 
                name: booking.name, 
                existsInMap: groupedByTable.has(tableId) 
              });
              
              if (!groupedByTable.has(tableId)) {
                groupedByTable.set(tableId, {
                  table: {
                    id: tableId,
                    number: parseInt(booking.name?.replace('T', '') || '0'),
                    seats: booking.seats,
                    details: booking.label || ''
                  },
                  availableSlots: []
                });
              }
              
              if (booking.nextAvailable) {
                groupedByTable.get(tableId).availableSlots.push(booking.nextAvailable);
              }
            });
            
            const bookings = Array.from(groupedByTable.values());
            console.log('Processed bookings:', bookings);
            observer.next({ bookings });
            observer.complete();
          },
          error: (err) => observer.error(err)
        });
      })
    );
  }

  createBooking(data: CreateBookingRequest): Observable<CreateBookingResponse> {
    return this.http.post<CreateBookingResponse>(
      `${this.apiUrl}/bookings`,
      data
    );
  }
}