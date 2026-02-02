import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login.component';
import { RoleGuard } from './guards/role.guard';

// guest components
import { HomeComponent } from './pages/guest/home/home.component';
import { MenuComponent } from './pages/guest/menu/menu.component';
import { ReservationComponent } from './pages/guest/reservation/reservation.component';
import { ContactsComponent } from './pages/guest/contacts/contacts.component';
import { CancelReservationComponent } from './pages/guest/cancel-reservation/cancel-reservation.component';
import { ReviewComponent } from './pages/guest/review/review.component';
import { SuccessComponent } from './pages/guest/success/success.component';

import { KitchenComponent } from './pages/kitchen/kitchen.component';
// <<<<<<< Updated upstream
import { OrdersManagerComponent } from './pages/manager/ordersManager/ordersManager.component';
import { StaffTabComponent } from './pages/manager/staff-tab/staff-tab.component';
import { ManagerSettingsComponent } from './pages/manager/settings/settings.component';
import { ManagerTablesComponent } from './pages/manager/tables/tables.component';
import { ManagerStatsComponent } from './pages/manager/stats/stats.component';
import { ManagerMenuComponent } from './pages/manager/manager-menu/manager-menu.component';
// =======
import { ManagerComponent } from "./pages/manager/manager.component";

import { WaiterProfileComponent } from './pages/waiter/profile/waiter-profile.component';
import { WaiterComponent } from './pages/waiter/waiter.component';
import { BookingsComponent } from './pages/waiter/bookings/bookings.component';
// >>>>>>> Stashed changes

const routes: Routes = [
  { path: '', redirectTo: '/guest/home', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },

  // guest routes
  {
    path: 'guest',
    children: [
      { path: 'home', component: HomeComponent },
      { path: 'menu', component: MenuComponent },
      {
        path: 'reservation',
        children: [
          { path: '', component: ReservationComponent },
          { path: 'review', component: ReviewComponent },
          { path: 'success', component: SuccessComponent }
        ]
      },
      { path: 'contacts', component: ContactsComponent },
      { path: 'cancel-reservation', component: CancelReservationComponent }
    ]
  },

  // legacy routes
  { path: 'home', redirectTo: '/guest/home', pathMatch: 'full' },
  { path: 'menu', redirectTo: '/guest/menu', pathMatch: 'full' },
  { path: 'reservation', redirectTo: '/guest/reservation', pathMatch: 'full' },
  { path: 'reservation/review', redirectTo: '/guest/reservation/review', pathMatch: 'full' },
  { path: 'reservation/success', redirectTo: '/guest/reservation/success', pathMatch: 'full' },
  { path: 'contacts', redirectTo: '/guest/contacts', pathMatch: 'full' },
  { path: 'cancel-reservation', redirectTo: '/guest/cancel-reservation', pathMatch: 'full' },

    // waiter routes
    {
      path: 'waiter',
      canActivate: [RoleGuard],
      data: { role: 'waiter' },
      children: [
        { path: 'work-status', component: WaiterComponent },
        { path: 'bookings', component: BookingsComponent },
        { path: 'profile', component: WaiterProfileComponent },
        { path: '', redirectTo: 'bookings', pathMatch: 'full' },
      ]
    },
  // manager routes
  {
    path: 'manager',
    canActivate: [RoleGuard],
    data: { role: 'manager' },
    children: [
      { path: 'orders', component: OrdersManagerComponent },
      { path: 'staff', component: StaffTabComponent },
      { path: 'settings', component: ManagerSettingsComponent },
      { path: 'tables', component: ManagerTablesComponent },
      { path: 'menu', component: ManagerMenuComponent },
      { path: 'stats', component: ManagerStatsComponent },
      { path: '', redirectTo: 'staff', pathMatch: 'full' }
    ]
  },

  // kitchen routes
  {
    path: 'kitchen',
    canActivate: [RoleGuard],
    data: { role: 'kitchen' },
    children: [
      { path: '', component: KitchenComponent }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, {
    scrollPositionRestoration: 'top',
    anchorScrolling: 'enabled'
  })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
