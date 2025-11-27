import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { MenuComponent } from './pages/menu/menu.component';
import { ReservationComponent } from './pages/reservation/reservation.component';
import { ConfirmationComponent } from './pages/confirmation/confirmation.component';
import { CancelReservationComponent } from './pages/cancel-reservation/cancel-reservation.component';

const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'menu', component: MenuComponent },
  { 
    path: 'reservation', 
    children: [
      { path: '', component: ReservationComponent },
      { path: 'confirmation', component: ConfirmationComponent }
    ]
  },
  { path: 'cancel-reservation', component: CancelReservationComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }