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