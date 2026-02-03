import { Component, HostListener, OnDestroy, OnInit } from '@angular/core';
import { Subject, takeUntil } from 'rxjs';
import { WaiterService, BookingDTO } from '../../../services/waiter.service';

interface Booking {
  id: string;
  guestName: string;
  guestEmail: string;
  guestCount: string;
  bookingCode: string;
  start: string;
  status: 'late' | 'waiting' | 'inProgress' | 'available';
  tableName: string;
  seats: number;
}

@Component({
  selector: 'app-bookings',
  standalone: false,
  templateUrl: './bookings.component.html',
  styleUrl: './bookings.component.css'
})

export class BookingsComponent {
  private destroy$ = new Subject<void>();
  constructor(private waiterService: WaiterService) {}
  
  bookings: Booking[] = [
    {
      id: 'b1',
      guestName: 'Alice Johnson',
      guestEmail: 'alice.johnson@mail.com',
      guestCount: '2',
      bookingCode: 'AJ-001',
      start: '12:00 PM',
      status: 'inProgress',
      tableName: 'Table 1',
      seats: 2
    },
    {
      id: 'b2',
      guestName: 'Bob Smith',
      guestEmail: 'bob.smith@mail.com',
      guestCount: '4',
      bookingCode: 'BS-002',
      start: '14:15 PM',
      status: 'waiting',
      tableName: 'Table 2',
      seats: 4
    },
    {
      id: 'b3',
      guestName: 'Charlie Brown',
      guestEmail: 'charlie.brown@mail.com',
      guestCount: '1',
      bookingCode: 'CB-003',
      start: '11:45 AM',
      status: 'late',
      tableName: 'Table 3',
      seats: 1
    },
    {
      id: 'b4',
      guestName: 'Diana Prince',
      guestEmail: 'diana.prince@mail.com',
      guestCount: '3',
      bookingCode: 'DP-004',
      start: '12:30 PM',
      status: 'available',
      tableName: 'Table 4',
      seats: 3
    },
    {
      id: 'b5',
      guestName: 'Ethan Hunt',
      guestEmail: 'ethan.hunt@mail.com',
      guestCount: '2',
      bookingCode: 'EH-005',
      start: '12:45 PM',
      status: 'inProgress',
      tableName: 'Table 5',
      seats: 2
    },
    {
      id: 'b6',
      guestName: 'Fiona Gallagher',
      guestEmail: 'fiona.gallagher@mail.com',
      guestCount: '5',
      bookingCode: 'FG-006',
      start: '1:00 PM',
      status: 'waiting',
      tableName: 'Table 6',
      seats: 5
    },
    {
      id: 'b7',
      guestName: 'George Martin',
      guestEmail: 'george.martin@mail.com',
      guestCount: '2',
      bookingCode: 'GM-007',
      start: '11:50 AM',
      status: 'late',
      tableName: 'Table 7',
      seats: 2
    },
    {
      id: 'b8',
      guestName: 'Hannah Baker',
      guestEmail: 'hannah.baker@mail.com',
      guestCount: '3',
      bookingCode: 'HB-008',
      start: '1:15 PM',
      status: 'available',
      tableName: 'Table 8',
      seats: 3
    }
  ];

  loading = false;

  // mobile carousel
  currentColumnIndex = 1; // default In Progress
  columns: ('late' | 'inProgress' | 'waiting' | 'available')[] = ['late', 'inProgress', 'waiting', 'available'];

  // tablet 2x2
  collapsedColumns: Set<'late' | 'inProgress' | 'waiting' | 'available'> = new Set();

  private pollingIntervalId?: number;

  ngOnInit() {
    this.loadBookings();
    this.startPolling();
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

    private startPolling() {
    this.pollingIntervalId = window.setInterval(() => {
      this.loadBookings();
    }, 10_000);
  }

  private stopPolling() {
    if (this.pollingIntervalId) {
      clearInterval(this.pollingIntervalId);
    }
  }

  initialLoad = true;

  loadBookings() {
    if (this.initialLoad) {
      this.loading = true;
    }

    this.waiterService.getBookings()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (result) => {
          this.bookings = result.bookings.map(dto =>
            this.mapDtoToBooking(dto)
          );

          // После первого успешного запроса больше не показываем loading
          if (this.initialLoad) {
            this.loading = false;
            this.initialLoad = false;
          }
        },
        error: (err) => {
          console.error('Failed to load bookings', err);
          if (this.initialLoad) {
            this.loading = false;
            this.initialLoad = false;
          }
        }
      });
  }


  private mapDtoToBooking(dto: BookingDTO): Booking {
    const now = new Date();
    const startDate = new Date(dto.start);

    let status: Booking['status'];

    if (dto.status === 'inProgress') {
      status = 'inProgress';
    } else if (dto.status === 'availablePending') {
      status = startDate < now ? 'late' : 'waiting';
    } else {
      // accepted
      status = 'available';
    }

    return {
      id: dto.id,
      guestName: dto.guestName,
      guestEmail: dto.guestEmail,
      guestCount: dto.guestCount,
      bookingCode: dto.bookingCode,
      start: dto.start,
      status,
      tableName: dto.tableName,
      seats: dto.seats
    };
  }

  cancelBooking(b: Booking) {
  if (!confirm(`Are you sure you want to cancel booking ${b.bookingCode}?`)) return;

  this.loading = true;

  this.waiterService.deleteBooking(b.id).subscribe({
    next: () => {
      // обновляем букинги после успешной отмены
      this.loadBookings();
    },
    error: (err) => {
      console.error('Failed to cancel booking', err);
      alert('Failed to cancel booking. Please try again.');
      this.loading = false;
    },
    complete: () => {
      this.loading = false;
    }
  })}

  acceptBooking(booking: Booking) {
    this.loading = true;
    this.waiterService.acceptBooking(booking.id).subscribe({
      next: () => {
        this.loading = false;
        this.loadBookings();
      },
      error: ({message}) => {
        this.loading = false;
        console.log(message);
      }
    });
  }

  declineBooking(booking: Booking) {
    this.loading = true;
    this.waiterService.declineBooking(booking.id).subscribe({
      next: () => {
        this.loading = false;
        this.loadBookings();
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  toggleColumn(col: 'late' | 'inProgress' | 'waiting' | 'available') {
    if (this.collapsedColumns.has(col)) {
      this.collapsedColumns.delete(col);
    } else {
      this.collapsedColumns.add(col);
    }
  }

  // carousel controls
  prevColumn() {
    this.currentColumnIndex = (this.currentColumnIndex - 1 + this.columns.length) % this.columns.length;
  }

  nextColumn() {
    this.currentColumnIndex = (this.currentColumnIndex + 1) % this.columns.length;
  }

  get currentColumn() {
    return this.columns[this.currentColumnIndex];
  }

  getBookingsByCurrentColumn() {
    return this.bookings.filter(b => b.status === this.currentColumn);
  }

  getBookingsByColumn(col: 'late' | 'inProgress' | 'waiting' | 'available'): Booking[] {
    return this.bookings.filter(b => b.status === col);
  }

  getLateMinutes(startIso: string, now: Date = new Date()): number {
    const startDate = new Date(startIso); 
    const diffMs = now.getTime() - startDate.getTime();
    if (diffMs <= 0) return 0;
    return Math.floor(diffMs / 60000);
  }

  getMinutesUntilStart(startIso: string, now: Date = new Date()): number {
    const startDate = new Date(startIso);
    const diffMs = startDate.getTime() - now.getTime();
    if (diffMs <= 0) return 0;
    return Math.floor(diffMs / 60000);
  }

  // swipe for mobile
  @HostListener('swipeleft')
  onSwipeLeft() { this.nextColumn(); }

  @HostListener('swiperight')
  onSwipeRight() { this.prevColumn(); }
}
