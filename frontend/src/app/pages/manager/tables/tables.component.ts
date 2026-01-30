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
  showDeleteConfirm = false;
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
        this.tables = res.tables
          .map(t => ({ ...t, isEditing: false }))
          .sort((a, b) => Number(a.name) - Number(b.name));
        this.loading = false;
      },
      error: (err) => {
        this.toast.show('Failed to load tables', 'error');
        this.loading = false;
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

    // parse table names for range (1-5 creates 1 2 3 4 5)
    const tableNames = this.parseTableNames(this.newTable.name);
    
    if (tableNames.length === 0) {
      this.toast.show('Invalid table name format', 'error');
      return;
    }

    // check for duplicates
    const existingNames = new Set(this.tables.map(t => t.name));
    const duplicates = tableNames.filter(name => existingNames.has(name));
    
    if (duplicates.length > 0) {
      this.toast.show(`Table${duplicates.length > 1 ? 's' : ''} ${duplicates.join(', ')} already exist${duplicates.length > 1 ? '' : 's'}`, 'error');
      return;
    }

    let createdCount = 0;
    const totalCount = tableNames.length;

    tableNames.forEach((name, index) => {
      const table: CreateTableDTO = {
        name,
        seats: this.newTable.seats,
        label: this.newTable.label
      };

      this.tableService.createTable(table).subscribe({
        next: (res) => {
          createdCount++;
          this.tables.push({ ...res.table, isEditing: false });
          
          if (createdCount === totalCount) {
            const message = totalCount === 1 
              ? 'Table created' 
              : `${totalCount} tables created`;
            this.toast.show(message, 'success');
            this.closeAddModal();
          }
        },
        error: (err) => {
          this.toast.show(`Failed to create table ${name}`, 'error');
        }
      });
    });
  }

  private parseTableNames(input: string): string[] {
    const input_trimmed = input.trim();
    
    // check if range
    const rangeMatch = input_trimmed.match(/^(\d+)\s*-\s*(\d+)$/);
    if (rangeMatch) {
      const start = parseInt(rangeMatch[1], 10);
      const end = parseInt(rangeMatch[2], 10);
      
      if (start > end) {
        return [];
      }
      
      const names: string[] = [];
      for (let i = start; i <= end; i++) {
        names.push(i.toString());
      }
      return names;
    }

    // check if comma 
    if (input_trimmed.includes(',')) {
      return input_trimmed.split(',').map(name => name.trim()).filter(name => name.length > 0);
    }

    if (input_trimmed.length > 0) {
      return [input_trimmed];
    }

    return [];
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

    this.showDeleteConfirm = true;
  }

  cancelDeleteConfirmOld(): void {
    this.showDeleteConfirm = false;
  }

  confirmDeleteTables(): void {
    const count = this.selectedTableIds.size;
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
            this.showDeleteConfirm = false;
          }
        },
        error: (err) => {
          this.toast.show('Failed to delete some tables', 'error');
        }
      });
    });
  }

  getSelectedTables(): TableWithEdit[] {
    return this.tables.filter(t => this.selectedTableIds.has(t.id));
  }

  cancelDeleteConfirm(): void {
    this.showDeleteConfirm = false;
  }}