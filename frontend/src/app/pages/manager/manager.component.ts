import { Component } from '@angular/core';

@Component({
  selector: 'app-manager-page',
  standalone: false,
  templateUrl: './manager.component.html',
  styleUrls: ['./manager.component.css']
})
export class ManagerComponent {
  tabs = [
    { label: 'Staff', icon: 'people', key: 'staff' },
    { label: 'Settings', icon: 'settings', key: 'settings' },
    { label: 'Tables', icon: 'table_restaurant', key: 'tables' },
    { label: 'Menu', icon: 'menu_book', key: 'menu' },
    { label: 'Statistics', icon: 'bar_chart', key: 'stats' },
  ];

  activeTab = 'staff';

  selectTab(tabKey: string) {
    this.activeTab = tabKey;
  }
}
