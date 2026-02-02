import { Component, HostListener } from '@angular/core';

interface Booking {
  id: string;
  guestName: string;
  table: string;
  guests: number;
  status: 'late' | 'inProgress' | 'waiting' | 'available';
  time: string;
}

@Component({
  selector: 'app-bookings',
  standalone: false,
  templateUrl: './bookings.component.html',
  styleUrl: './bookings.component.css'
})

export class BookingsComponent {
  bookings: Booking[] = [
    {
      id: 'b1',
      guestName: 'Alice Johnson',
      table: '1',
      guests: 2,
      status: 'inProgress',
      time: '12:00 PM'
    },
    {
      id: 'b2',
      guestName: 'Bob Smith',
      table: '2',
      guests: 4,
      status: 'waiting',
      time: '12:15 PM'
    },
    {
      id: 'b3',
      guestName: 'Charlie Brown',
      table: '3',
      guests: 1,
      status: 'late',
      time: '11:45 AM'
    },
    {
      id: 'b4',
      guestName: 'Diana Prince',
      table: '4',
      guests: 3,
      status: 'available',
      time: '12:30 PM'
    },
    {
      id: 'b5',
      guestName: 'Ethan Hunt',
      table: '5',
      guests: 2,
      status: 'inProgress',
      time: '12:45 PM'
    },
    {
      id: 'b6',
      guestName: 'Fiona Gallagher',
      table: '6',
      guests: 5,
      status: 'waiting',
      time: '1:00 PM'
    },
    {
      id: 'b7',
      guestName: 'George Martin',
      table: '7',
      guests: 2,
      status: 'late',
      time: '11:50 AM'
    },
    {
      id: 'b8',
      guestName: 'Hannah Baker',
      table: '8',
      guests: 3,
      status: 'available',
      time: '1:15 PM'
    }
  ];
  loading = false;

  // mobile carousel
  currentColumnIndex = 1; // default In Progress
  columns: ('late' | 'inProgress' | 'waiting' | 'available')[] = [
    'late', 'inProgress', 'waiting', 'available'
  ];

  // tablet 2x2
  collapsedColumns: Set<'late' | 'inProgress' | 'waiting' | 'available'> = new Set();

  // delete mode
  deleteMode = false;
  selectedBookingIds: Set<string> = new Set();

  // modals
  showDeleteConfirm = false;
  showAddModal = false;

  newBooking: Partial<Booking> = {};

  // toggle delete mode
  toggleDeleteMode() {
    this.deleteMode = !this.deleteMode;
    if (!this.deleteMode) this.selectedBookingIds.clear();
  }

  toggleBookingSelection(id: string) {
    if (this.selectedBookingIds.has(id)) {
      this.selectedBookingIds.delete(id);
    } else {
      this.selectedBookingIds.add(id);
    }
  }

  getSelectedBookings() {
    return this.bookings.filter(b => this.selectedBookingIds.has(b.id));
  }

  deleteSelectedBookings() {
    this.showDeleteConfirm = true;
  }

  confirmDeleteBookings() {
    this.bookings = this.bookings.filter(b => !this.selectedBookingIds.has(b.id));
    this.selectedBookingIds.clear();
    this.showDeleteConfirm = false;
    this.deleteMode = false;
  }

  cancelDeleteConfirm() {
    this.showDeleteConfirm = false;
  }

  // add booking
  openAddModal() { this.showAddModal = true; }
  closeAddModal() { this.showAddModal = false; }

  createBooking() {
    if (!this.newBooking.guestName || !this.newBooking.table) return;
    const newB: Booking = {
      id: Math.random().toString(36).substr(2, 9),
      guestName: this.newBooking.guestName!,
      table: this.newBooking.table!,
      guests: this.newBooking.guests || 1,
      status: this.newBooking.status || 'available',
      time: this.newBooking.time || new Date().toLocaleTimeString()
    };
    this.bookings.push(newB);
    this.newBooking = {};
    this.showAddModal = false;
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

  // swipe for mobile
  @HostListener('swipeleft', ['$event'])
  onSwipeLeft() { this.nextColumn(); }

  @HostListener('swiperight', ['$event'])
  onSwipeRight() { this.prevColumn(); }
}
