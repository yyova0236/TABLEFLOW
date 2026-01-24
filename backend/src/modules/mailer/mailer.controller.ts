import {MailerService} from "./mailer.service";
import {SendBookingConfirmation} from "./mailer.types";

export class MailerController {
  private mailerService = new MailerService();

  async sendBookingConfirmationEmail(data: SendBookingConfirmation) {
    const to = data.personEmail;
    const subject = "Your booking is confirmed!";
    const text = `Hi ${data.personName}, your booking ${data.bookingCode} is confirmed. Table: ${data.tableName}, ${data.date} at ${data.time}, Guests: ${data.numberOfGuests}`;
    const htmlFileName = "booking-confirmation.html";
    await this.mailerService.sendMail({ to, subject, text, htmlFileName }, data);
  }

  async sendCancelConfirmationEmail(data: SendBookingConfirmation) {
    const to = data.personEmail;
    const subject = "Your booking is canceled!";
    const text = `Hi ${data.personName}, your booking ${data.bookingCode} is canceled. Table: ${data.tableName}, ${data.date} at ${data.time}, Guests: ${data.numberOfGuests}`;
    const htmlFileName = "cancel-confirmation.html";
    await this.mailerService.sendMail({ to, subject, text, htmlFileName }, data);
  }
}