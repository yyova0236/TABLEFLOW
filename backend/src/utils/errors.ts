export class UserDoesNotExistError extends Error {
  constructor() {
    super("User does not exist");
    this.name = "UserDoesNotExistError";
  }
}

export class PasswordAlreadyExistsError extends Error {
  constructor() {
    super("Password already exists");
    this.name = "PasswordAlreadyExistsError";
  }
}

export class BookingNotFoundError extends Error {
  constructor() {
    super("Booking not found");
    this.name = "BookingNotFoundError";
  }
}