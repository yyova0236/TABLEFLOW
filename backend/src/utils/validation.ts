export function validateCreateBookingRequest(body: any): string | null {
  if (!body.tableId) return "Table id should be provided";
  if (!body.mainGuestName) return "Main guest name is required";
  if (!body.mainGuestEmail) return "Main guest email is required";

  if (typeof body.numberOfGuests !== "number" || body.numberOfGuests <= 0)
    return "Number of guests must be a positive number";

  if (!body.datetime || isNaN(Date.parse(body.datetime)))
    return "Datetime must be a valid ISO date string";

  return null;
}