import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatRippleModule } from '@angular/material/core';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule, provideHttpClient, withInterceptorsFromDi, HTTP_INTERCEPTORS } from '@angular/common/http';
import { TranslateModule, TranslateLoader } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { AuthInterceptor } from './auth/auth.interceptor';

export function HttpLoaderFactory(http: HttpClient) {
  return new TranslateHttpLoader(http, './assets/i18n/', '.json');
}

import { NavbarComponent } from './components/navbar/navbar.component';
import { FooterComponent } from './components/footer/footer.component';
import { HomeComponent } from './pages/guest/home/home.component';
import { MenuComponent } from './pages/guest/menu/menu.component';
import { ReviewComponent } from './pages/guest/review/review.component';
import { SuccessComponent } from './pages/guest/success/success.component';
import { CancelReservationComponent } from './pages/guest/cancel-reservation/cancel-reservation.component';
import { ToastComponent } from './shared/components/toast/toast.component';
import { LoadingAnimationComponent } from './shared/components/loading-animation/loading-animation.component';
import { ContactsComponent } from './pages/guest/contacts/contacts.component';
import { KitchenComponent } from './pages/kitchen/kitchen.component';
import { LoginComponent } from './auth/login/login.component';
import { ManagerComponent } from './pages/manager/manager.component';
import { StaffTabComponent } from './pages/manager/staff-tab/staff-tab.component';
// <<<<<<< Updated upstream
import { OrdersManagerComponent } from './pages/manager/ordersManager/ordersManager.component';
import { ManagerSettingsComponent } from './pages/manager/settings/settings.component';
import { ManagerTablesComponent } from './pages/manager/tables/tables.component';
import { ManagerStatsComponent } from './pages/manager/stats/stats.component';
import { ManagerMenuComponent } from './pages/manager/manager-menu/manager-menu.component';
// =======
import { WaiterComponent } from './pages/waiter/waiter.component';
// >>>>>>> Stashed changes

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    FooterComponent,
    HomeComponent,
    MenuComponent,
    ReviewComponent,
    SuccessComponent,
    CancelReservationComponent,
    ContactsComponent,
    LoginComponent,
    KitchenComponent,
    ManagerComponent,
    StaffTabComponent,
// <<<<<<< Updated upstream
    OrdersManagerComponent,
    ManagerSettingsComponent,
    ManagerTablesComponent,
    ManagerStatsComponent,
    ManagerMenuComponent,
// =======
    WaiterComponent,
// >>>>>>> Stashed changes
  ],
  imports: [
    BrowserModule,
    CommonModule,
    HttpClientModule,
    AppRoutingModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatRippleModule,
    ToastComponent,
    LoadingAnimationComponent,
    TranslateModule.forRoot({
      defaultLanguage: 'en',
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient]
      }
    })
  ],
  providers: [
    provideHttpClient(withInterceptorsFromDi()),
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
