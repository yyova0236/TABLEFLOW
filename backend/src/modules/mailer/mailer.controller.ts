import {MailerService} from "./mailer.service";
import {SendBookingConfirmation, SendUserConfirmationManager, SendUserConfirmationUser} from "./mailer.types";

export class MailerController {
  private mailerService = new MailerService();

  async sendBookingConfirmationEmail(data: SendBookingConfirmation) {
    const to = data.personEmail;
    const subject = "Your booking is confirmed!";
    const text = 
    `Hello ${data.personName},

    We’re happy to confirm your reservation at our restaurant.

    Booking details:
    - Booking code: ${data.bookingCode}
    - Date: ${data.date}
    - Time: ${data.time}
    - Table: ${data.tableName}
    - Number of guests: ${data.numberOfGuests}

    We’re looking forward to welcoming you!
    If you need to make changes or cancel your reservation, please use the link provided in this email.

    Best regards,
    Tableflow Team`;

    const htmlFileName = "booking-confirmation.html";
    await this.mailerService.sendMail({ to, subject, text, htmlFileName }, data);
  }

  async sendCancelConfirmationEmail(data: SendBookingConfirmation) {
    const to = data.personEmail;
    const subject = "Your booking is canceled!";
    const text = 
    `Hello ${data.personName},

    This is a confirmation that your reservation has been successfully canceled.

    Canceled booking details:
    - Booking code: ${data.bookingCode}
    - Date: ${data.date}
    - Time: ${data.time}
    - Table: ${data.tableName}
    - Number of guests: ${data.numberOfGuests}

    If this was a mistake or you’d like to make a new reservation, you’re always welcome to book again via our platform.

    Best regards,
    Tableflow Team`;

    const htmlFileName = "cancel-confirmation.html";
    await this.mailerService.sendMail({ to, subject, text, htmlFileName }, data);
  }

  async sendUserCreationManagerEmail(data: SendUserConfirmationManager) {
    const to = data.managerEmail;
    const subject = "New user account was created!";
    const text = 
    `Hello ${data.managerName},

    You have successfully created a new user account in Tableflow.

    User details:
    - Name: ${data.userName}
    - Email: ${data.userEmail}
    - Role: ${data.userRole}

    The user has been notified separately and received instructions to access the platform.

    You can manage users and roles directly in the Tableflow manager dashboard.

    Best regards,
    Tableflow Team`;

    const htmlFileName = "user-creation-manager.html";
    await this.mailerService.sendMail({ to, subject, text, htmlFileName }, data);
  }

  async sendUserCreationUserEmail(data: SendUserConfirmationUser) {
    const to = data.userEmail;
    const subject = "New account was created for you!";
    const text = 
    `Hello ${data.userName},

    An account has been created for you on the Tableflow platform.

    Your access details:
    - Role: ${data.userRole}
    - Email (login): ${data.userEmail}

    Temporary password:
    --------------------
    ${data.userPassword}
    --------------------

    Please use this password to log in for the first time.
    For security reasons, we strongly recommend changing your password immediately after logging in.

    You can access the platform using the link provided in this email or by visiting:
    https://app.tableflow.example

    If you did not expect this email, please contact your manager.

    Welcome to Tableflow,
    Tableflow Team`;
    
    const htmlFileName = "user-creation-user.html";
    await this.mailerService.sendMail({ to, subject, text, htmlFileName }, data);
  }


}