export interface SendMailOptions {
  to: string;
  subject: string;
  text?: string;
  htmlFileName?: string;
}

export interface SendBookingConfirmation {
  personName: string;
  personEmail: string;
  bookingCode: string;
  tableName: string;
  tableDetails?: string | undefined;
  date: string;
  time: string;
  numberOfGuests: number;
  url: string;
  restaurantAddress: string;
}

export interface SendUserConfirmationManager {
  managerName: string;
  managerEmail: string;
  userName: string;
  userEmail: string;
  userRole: string;
}

export interface SendUserConfirmationUser {
  userName: string;
  userEmail: string;
  userRole: string;
  userPassword: string;
}