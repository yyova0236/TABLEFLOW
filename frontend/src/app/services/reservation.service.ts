import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface ReservationData {
  name: string;
  email: string;
  guests: number;
  date: string;
  time: string;
  tableId: string;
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

export interface BookingDetailsResponse {
  id: string;
  bookingCode: string;
  tableNumber: number;
  date: string;
  timeFrom: string;
  timeTo: string;
  guests: number;
  status: string;
  mainGuest: {
    name: string;
    email: string;
  };
}

export interface UpdateBookingRequest {
  numberOfGuests?: number;
  date?: string;
  time?: string;
}

export interface UpdateBookingResponse {
  message: string;
  booking: BookingDetailsResponse;
}

export interface DeleteBookingResponse {
  message: string;
}

export interface OpeningHours {
  _id: string;
  dayOfWeek: string;
  openTime: string;
  closeTime: string;
}

export interface OpeningHoursResponse {
  openingHours: OpeningHours[];
}

export interface RestaurantInfo {
  name: string;
  description: string;
  street: string;
  houseNumber: string;
  postalCode: string;
  city: string;
  country: string;
  phone: string;
  fax: string;
  email: string;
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
      `${this.apiUrl}/guest/bookings/available`,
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
      `${this.apiUrl}/guest/bookings`,
      data
    );
  }

  getBookingByCode(bookingCode: string): Observable<BookingDetailsResponse> {
    return this.http.get<BookingDetailsResponse>(
      `${this.apiUrl}/bookings/${bookingCode}`
    );
  }

  updateBooking(bookingCode: string, data: UpdateBookingRequest): Observable<UpdateBookingResponse> {
    return this.http.put<UpdateBookingResponse>(
      `${this.apiUrl}/bookings/${bookingCode}`,
      data
    );
  }

  deleteBooking(bookingCode: string): Observable<DeleteBookingResponse> {
    return this.http.delete<DeleteBookingResponse>(
      `${this.apiUrl}/guest/bookings/${bookingCode}`
    );
  }

  getOpeningHours(): Observable<OpeningHoursResponse> {
    return this.http.get<OpeningHoursResponse>(
      `${this.apiUrl}/restaurant/opening-hours`
    );
  }

  getRestaurantInfo(): Observable<RestaurantInfo> {
    return this.http.get<RestaurantInfo>(
      `${this.apiUrl}/restaurant`
    );
  }
}