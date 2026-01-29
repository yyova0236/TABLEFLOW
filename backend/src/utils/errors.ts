export class UserDoesNotExistError extends Error {
  constructor() {
    super("User does not exist");
    this.name = "UserDoesNotExistError";
  }
}

// =============================== BOOKING ===============================

export class BookingNotFoundError extends Error {
  constructor() {
    super("Booking not found");
    this.name = "BookingNotFoundError";
  }
}

// ============================= RESTAURANT ==============================

export class RestaurantIsNotWorkingError extends Error {
  constructor() {
    super("The restaurant is closed at the selected time. Please choose another time.");
    this.name = "RestaurantIsNotWorkingError";
  }
}

// ============================== PASSWORD ===============================

export class PasswordAlreadyExistsError extends Error {
  constructor() {
    super("Password already exists");
    this.name = "PasswordAlreadyExistsError";
  }
}

export class PasswordIsNotSetError extends Error {
  constructor() {
      super("Password is not set error");
      this.name = "PasswordIsNotSetError";
    }
}

export class PasswordsDoNotMatchError extends Error {
  constructor() {
      super("Passwords do not match");
      this.name = "PasswordsDoNotMatchError";
    }
}

// =============================== USERS ===============================

export class RoleIsUndefinedError extends Error {
  constructor() {
    super("Role is undefined");
    this.name = "RoleIsUndefinedError";
  }
}

export class InvalideIdError extends Error { 
  constructor(message = 'Invalid id') {
    super(message);
    this.name = 'InvalidIdError';
  }
}

export class UserAlreadyExistsError extends Error {
  constructor() {
    super("User with given input data already exists");
    this.name = "UserAlreadyExistsError";
  }
}

// =============================== WAITER ================================

export class AlreadyWorkingError extends Error {
  constructor() {
    super("Waiter is already working");
    this.name = "AlreadyWorkingError";
  }
}

export class AlreadyFinishedWorkingError extends Error {
  constructor() {
    super("Waiter has already finished the shift");
    this.name = "AlreadyFinishedWorkingError";
  }
}

export class HasOpenTablesError extends Error {
  constructor() {
    super("Waiter still has open tables");
    this.name = "HasOpenedTablesError";
  }
}



export class NotFoundError extends Error {
  constructor(message = 'Data were not found') {
    super(message);
    this.name = 'NotFoundError';
  }
}

export class ResourceIsBusyError extends Error {
  constructor(message = 'Resource is in use') {
    super(message);
    this.name = 'ResourceIsBusyError';
  }
}