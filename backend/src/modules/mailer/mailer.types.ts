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
  start: string;
  end: string;
  numberOfGuests: number;
  url: string;
}