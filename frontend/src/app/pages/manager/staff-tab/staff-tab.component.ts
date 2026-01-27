import { Component, OnInit, OnDestroy } from '@angular/core';
import { StaffService, StaffData } from '../../../services/staff.service';
import { Subscription, interval } from 'rxjs';
import { switchMap } from 'rxjs/operators';

@Component({
  selector: 'app-staff-tab',
  standalone: false,
  templateUrl: './staff-tab.component.html',
  styleUrls: ['./staff-tab.component.css']
})
export class StaffTabComponent implements OnInit, OnDestroy{
  // translation
  t = {
    title: 'MANAGER.STAFF_TITLE'
  }
  search = '';
  staffList: StaffData[] = [];
  staffToDelete?: StaffData;

  showAddStaff = false;
  showDeleteStaff = false;

  isLoading = true;
  isDeleting = false;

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

  confirmDelete(staff: StaffData) {
    this.staffToDelete = staff;
    this.showDeleteStaff = true;
  }

  cancelDelete() {
    this.showDeleteStaff = false;
    this.staffToDelete = undefined;
  }

  deleteStaff() {
    if (!this.staffToDelete) return;

    this.isDeleting = true;

    this.staffService.deleteStaff(this.staffToDelete.id).subscribe({
      next: () => {
        this.staffList = this.staffList.filter(
          s => s.id !== this.staffToDelete!.id
        );
        this.cancelDelete();
        this.isDeleting = false;
      },
      error: (err) => {
        console.error('Failed to delete staff:', err);
        this.isDeleting = false;
      }
    });
  }

  addStaff(newStaff: StaffData) {
    this.staffList.push(newStaff);
  }
}
