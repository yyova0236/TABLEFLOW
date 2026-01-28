import { Component, OnInit, OnDestroy } from '@angular/core';
import { StaffService, StaffData } from '../../../services/staff.service';
import { ToastService } from '../../../shared/services/toast.service';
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
  isCreating = false;

  // photo upload
  photoPreview: string | null = null;
  photoError: string = '';
  isDragOver: boolean = false;
  private maxFileSize = 5 * 1024 * 1024;
  private minImageWidth = 200; // px
  private minImageHeight = 200; // px
  private allowedFileTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

  newStaff: {
  name: string;
  email: string;
  photoFile?: File;
  role: 'manager' | 'waiter' | 'kitchen';
} = {
  name: '',
  email: '',
  photoFile: undefined,
  role: 'manager'
};

  private pollingSub?: Subscription;

  constructor(private staffService: StaffService, private toast: ToastService) {}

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
        error: () => {
          this.toast.show('Failed to load staff', 'error');
          this.isLoading = false;
        }
      });

    this.staffService.getStaff().subscribe({
      next: (staff) => {
        console.log(staff);
        this.staffList = staff.staff;
        this.isLoading = false;
      },
      error: () => {
        this.toast.show('Failed to load staff', 'error');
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

  setInitials(event: Event, name: string) {
    const img = event.target as HTMLImageElement;
    img.src = `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(name)}`;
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
        this.toast.show('Employee deleted successfully', 'success');
        this.cancelDelete();
        this.isDeleting = false;
      },
      error: () => {
        this.toast.show('Failed to delete employee', 'error');
        this.isDeleting = false;
      }
    });
  }

  isFormValid(): boolean {
    return !!(this.newStaff.name.trim() && 
              this.newStaff.email.trim() && 
              this.newStaff.role);
  }

  onDragOver(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragOver = true;
  }

  onDragLeave(): void {
    this.isDragOver = false;
  }

  private validateImage(file: File): Promise<boolean> {
    return new Promise((resolve) => {
      // validate file type
      if (!this.allowedFileTypes.includes(file.type)) {
        this.photoError = 'Only image files allowed: JPG, PNG, WebP, GIF';
        this.toast.show(this.photoError, 'error');
        resolve(false);
        return;
      }

      // validate file size
      if (file.size > this.maxFileSize) {
        this.photoError = `File size must be less than 5MB (yours: ${(file.size / 1024 / 1024).toFixed(2)}MB)`;
        this.toast.show(this.photoError, 'error');
        resolve(false);
        return;
      }

      // validate image dimensions
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          if (img.width < this.minImageWidth || img.height < this.minImageHeight) {
            this.photoError = `Image must be at least ${this.minImageWidth}×${this.minImageHeight}px (yours: ${img.width}×${img.height}px)`;
            this.toast.show(this.photoError, 'error');
            resolve(false);
            return;
          }
          this.photoError = '';
          resolve(true);
        };
        img.onerror = () => {
          this.photoError = 'Failed to load image';
          this.toast.show(this.photoError, 'error');
          resolve(false);
        };
        img.src = e.target?.result as string;
      };
      reader.onerror = () => {
        this.photoError = 'Failed to read file';
        this.toast.show(this.photoError, 'error');
        resolve(false);
      };
      reader.readAsDataURL(file);
    });
  }

  onDrop(event: DragEvent): void {
  event.preventDefault();
  event.stopPropagation();
  this.isDragOver = false;

  const files = event.dataTransfer?.files;
  if (files && files.length > 0) {
    const file = files[0];
    this.validateImage(file).then((isValid) => {
      if (isValid) {
        this.newStaff.photoFile = file;
        const reader = new FileReader();
        reader.onload = (e) => {
          this.photoPreview = e.target?.result as string;
        };
        reader.readAsDataURL(file);
      }
    });
  }
}


  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      this.validateImage(file).then((isValid) => {
        if (isValid) {
          this.newStaff.photoFile = file;
          const reader = new FileReader();
          reader.onload = e => this.photoPreview = e.target?.result as string;
          reader.readAsDataURL(file);
        }
      });
    }
  }

  cancelAddStaff() {
    this.showAddStaff = false;
    this.newStaff = {
      name: '',
      email: '',
      photoFile: undefined,
      role: 'manager'
    };    this.photoPreview = null;
    this.photoError = '';  }

  createStaff() {
    if (!this.isFormValid()) {
      this.toast.show('Please fill in all fields', 'error');
      return;
    }

    this.isCreating = true;

    this.staffService.createStaff(this.newStaff).subscribe({
      next: (response) => {
        this.staffList.push(response.staff);
        this.cancelAddStaff();
        this.isCreating = false;
        this.toast.show('Employee created', 'success');
      },
      error: () => {
        this.toast.show('Failed to create employee', 'error');
        this.isCreating = false;
      }
    });
  }
}
