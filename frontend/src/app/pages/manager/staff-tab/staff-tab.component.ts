import { Component, OnInit, OnDestroy } from '@angular/core';
import { StaffService } from '../../../services/staff.service';
import { Subscription, interval } from 'rxjs';
import { switchMap } from 'rxjs/operators';

interface Staff {
  name: string;
  email: string;
  role: 'waiter' | 'kitchen';
  photo?: string;
  isWorking: boolean;
}

@Component({
  selector: 'app-staff-tab',
  standalone: false,
  templateUrl: './staff-tab.component.html',
  styleUrls: ['./staff-tab.component.css']
})
export class StaffTabComponent implements OnInit, OnDestroy{
  search = '';
  staffList: Staff[] = [];

  showAddStaff = false;
  showDeleteStaff = false;
  isLoading = true;

  private pollingSub?: Subscription;

  constructor(private staffService: StaffService) {}

  ngOnInit(): void {
    this.startPolling();
  }

  ngOnDestroy(): void {
    this.pollingSub?.unsubscribe();
  }

  startPolling() {
    this.pollingSub = interval(30000)
      .pipe(
        switchMap(() => this.staffService.getStaff())
      )
      .subscribe({
        next: (staff) => {
          this.staffList = staff.staff;
          this.isLoading = false;
        },
        error: (err) => {
          console.error('Failed to load staff:', err);
          this.isLoading = false;
        }
      });

    this.staffService.getStaff().subscribe({
      next: (staff) => {
        this.staffList = staff.staff;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Failed to load staff:', err);
        this.isLoading = false;
      }
    });
  }

  get filteredStaff() {
    return this.staffList.filter(s =>
      s.name.toLowerCase().includes(this.search.toLowerCase()) ||
      s.email.toLowerCase().includes(this.search.toLowerCase())
    );
  }

  deleteStaff(staff: Staff) {
    this.staffList = this.staffList.filter(s => s !== staff);
  }

  addStaff(newStaff: Staff) {
    this.staffList.push(newStaff);
  }
}
