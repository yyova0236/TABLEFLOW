import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { MenuComponent } from './pages/menu/menu.component';
import { ReservationComponent } from './pages/reservation/reservation.component';
import { ContactsComponent } from './pages/contacts/contacts.component';
import { CancelReservationComponent } from './pages/cancel-reservation/cancel-reservation.component';
import { KitchenComponent } from './pages/kitchen/kitchen.component';

import { ReviewComponent } from './pages/review/review.component';
import { SuccessComponent } from './pages/success/success.component';

const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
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
  { path: 'cancel-reservation', component: CancelReservationComponent },
  { path: 'kitchen', component: KitchenComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, {
    scrollPositionRestoration: 'top',
    anchorScrolling: 'enabled'
  })],
  exports: [RouterModule]
})
export class AppRoutingModule { }