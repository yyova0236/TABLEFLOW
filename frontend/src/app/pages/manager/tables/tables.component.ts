import { Component, OnInit } from '@angular/core';
import { TableService, TableDTO, CreateTableDTO } from '@/app/services/table.service';
import { ToastService } from '@/app/shared/services/toast.service';

interface TableWithEdit extends TableDTO {
  isEditing?: boolean;
}

@Component({
  selector: 'app-manager-tables',
  standalone: false,
  templateUrl: './tables.component.html',
  styleUrls: ['./tables.component.css']
})
export class ManagerTablesComponent implements OnInit {
  tables: TableWithEdit[] = [];
  loading = true;
  showAddModal = false;
  deleteMode = false;
  selectedTableIds = new Set<string>();

  newTable: CreateTableDTO = {
    name: '',
    seats: 4,
    label: ''
  };

  constructor(
    private tableService: TableService,
    private toast: ToastService
  ) {}

  ngOnInit(): void {
    this.loadTables();
  }

  loadTables(): void {
    this.loading = true;
    this.tableService.getTables().subscribe({
      next: (res) => {
        this.tables = res.tables.map(t => ({ ...t, isEditing: false }));
        this.loading = false;
      },
      error: (err) => {
        // DATA FOR TESTING
        this.tables = [
          { id: 'table_1', name: '1', seats: 2, label: 'by the window', isEditing: false },
          { id: 'table_2', name: '2', seats: 4, label: 'near entrance', isEditing: false },
          { id: 'table_3', name: '3', seats: 4, label: '', isEditing: false },
          { id: 'table_4', name: '4', seats: 6, label: 'VIP section', isEditing: false },
          { id: 'table_5', name: '5', seats: 8, label: 'center hall', isEditing: false },
          { id: 'table_6', name: '6', seats: 2, label: 'bar area', isEditing: false },
          { id: 'table_7', name: '7', seats: 4, label: '', isEditing: false },
          { id: 'table_8', name: '8', seats: 6, label: 'outdoor terrace', isEditing: false },
        ];
        this.loading = false;
        this.toast.show('Using test data (backend not available)', 'error');
      }
    });
  }

  openAddModal(): void {
    this.newTable = { name: '', seats: 4, label: '' };
    this.showAddModal = true;
  }

  closeAddModal(): void {
    this.showAddModal = false;
  }

  createTable(): void {
    if (!this.newTable.name || !this.newTable.seats || this.newTable.seats < 1) {
      this.toast.show('Please fill in table name and seats', 'error');
      return;
    }

    this.tableService.createTable(this.newTable).subscribe({
      next: (res) => {
        this.toast.show(res.message || 'Table created', 'success');
        this.tables.push({ ...res.table, isEditing: false });
        this.closeAddModal();
      },
      error: (err) => {
        const msg = err?.error?.message || 'Failed to create table';
        this.toast.show(msg, 'error');
      }
    });
  }

  startEdit(table: TableWithEdit): void {
    this.tables.forEach(t => t.isEditing = false);
    table.isEditing = true;
  }

  stopEdit(table: TableWithEdit): void {
    if (!table.name || !table.seats || table.seats < 1) {
      this.toast.show('Name and seats are required', 'error');
      return;
    }

    const { id, name, seats, label } = table;
    this.tableService.updateTable(id, { name, seats, label }).subscribe({
      next: (res) => {
        this.toast.show(res.message || 'Table updated', 'success');
        table.isEditing = false;
      },
      error: (err) => {
        const msg = err?.error?.message || 'Failed to update table';
        this.toast.show(msg, 'error');
      }
    });
  }

  deleteTable(table: TableWithEdit): void {
    if (!confirm(`Delete table ${table.name}?`)) return;

    this.tableService.deleteTable(table.id).subscribe({
      next: (res) => {
        this.toast.show(res.message || 'Table deleted', 'success');
        this.tables = this.tables.filter(t => t.id !== table.id);
      },
      error: (err) => {
        const msg = err?.error?.message || 'Failed to delete table';
        this.toast.show(msg, 'error');
      }
    });
  }

  toggleDeleteMode(): void {
    this.deleteMode = !this.deleteMode;
    if (!this.deleteMode) {
      this.selectedTableIds.clear();
    }
  }

  toggleTableSelection(tableId: string): void {
    if (this.selectedTableIds.has(tableId)) {
      this.selectedTableIds.delete(tableId);
    } else {
      this.selectedTableIds.add(tableId);
    }
  }

  deleteSelectedTables(): void {
    if (this.selectedTableIds.size === 0) {
      this.toast.show('Please select tables to delete', 'error');
      return;
    }

    const count = this.selectedTableIds.size;
    const tableNames = this.tables
      .filter(t => this.selectedTableIds.has(t.id))
      .map(t => t.name)
      .join(', ');
    
    if (!confirm(`Delete tables: ${tableNames}?`)) return;

    let deleted = 0;
    this.selectedTableIds.forEach(tableId => {
      this.tableService.deleteTable(tableId).subscribe({
        next: () => {
          deleted++;
          this.tables = this.tables.filter(t => t.id !== tableId);
          if (deleted === count) {
            this.toast.show(`Deleted ${count} table(s)`, 'success');
            this.selectedTableIds.clear();
            this.deleteMode = false;
          }
        },
        error: (err) => {
          this.toast.show('Failed to delete some tables', 'error');
        }
      });
    });
  }
}
