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

  onDrop(event: DragEvent): void {
  event.preventDefault();
  event.stopPropagation();
  this.isDragOver = false;

  const files = event.dataTransfer?.files;
  if (files && files.length > 0) {
    const file = files[0];

    if (!file.type.startsWith('image/')) {
      this.photoError = 'Please select an image file';
      this.toast.show(this.photoError, 'error');
      return;
    }

    if (file.size > this.maxFileSize) {
      this.photoError = 'File size must be less than 5MB';
      this.toast.show(this.photoError, 'error');
      return;
    }

    this.newStaff.photoFile = file;

    const reader = new FileReader();
    reader.onload = (e) => {
      this.photoPreview = e.target?.result as string;
    };
    reader.onerror = () => {
      this.photoError = 'Failed to read file';
      this.toast.show(this.photoError, 'error');
    };
    reader.readAsDataURL(file);
  }
}


  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.newStaff.photoFile = input.files[0]; 
      const reader = new FileReader();
      reader.onload = e => this.photoPreview = e.target?.result as string;
      reader.readAsDataURL(this.newStaff.photoFile);
    }
  }


  // private processFile(file: File): void {
  //   this.photoError = '';

  //   // validate file type
  //   if (!file.type.startsWith('image/')) {
  //     this.photoError = 'Please select an image file';
  //     this.toast.show(this.photoError, 'error');
  //     return;
  //   }

  //   // validate file size 
  //   if (file.size > this.maxFileSize) {
  //     this.photoError = 'File size must be less than 5MB';
  //     this.toast.show(this.photoError, 'error');
  //     return;
  //   }

  //   // read and validate image
  //   const reader = new FileReader();
  //   reader.onload = (e) => {
  //     const img = new Image();
  //     img.onload = () => {
  //       // check aspect ratio (3:4)
  //       const ratio = img.width / img.height;
  //       const targetRatio = 3 / 4;
  //       const tolerance = 0.1;

  //       if (Math.abs(ratio - targetRatio) > tolerance) {
  //         this.photoError = `Image ratio should be 3:4. Current ratio: ${ratio.toFixed(2)}`;
  //         this.toast.show(this.photoError, 'error');
  //         this.photoPreview = null;
  //         return;
  //       }

  //       this.compressImage(img, (compressedBase64) => {
  //         this.photoPreview = compressedBase64;
  //         this.newStaff.photo = compressedBase64;
  //       });
  //     };
  //     img.onerror = () => {
  //       this.photoError = 'Failed to load image';
  //       this.toast.show(this.photoError, 'error');
  //     };
  //     img.src = e.target?.result as string;
  //   };
  //   reader.onerror = () => {
  //     this.photoError = 'Failed to read file';
  //     this.toast.show(this.photoError, 'error');
  //   };
  //   reader.readAsDataURL(file);
  // }

  // private compressImage(img: HTMLImageElement, callback: (base64: string) => void): void {
  //   const canvas = document.createElement('canvas');
  //   const ctx = canvas.getContext('2d');
    
  //   // set canvas dimensions
  //   canvas.width = 400;
  //   canvas.height = Math.round(400*4/3);
    
  //   if (ctx) {
  //     ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  //     const compressedBase64 = canvas.toDataURL('image/jpeg', 0.7);
  //     callback(compressedBase64);
  //   }
  // }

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
