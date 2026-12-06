export function toISODate(date: Date = new Date()): string {
  if (Number.isNaN(date.getTime())) {
    throw new Error('Cannot format an invalid date.');
  }

  return date.toISOString().slice(0, 10);
}

export function addDays(date: Date, numberOfDays: number): Date {
  if (Number.isNaN(date.getTime())) {
    throw new Error('Cannot add days to an invalid date.');
  }
  if (!Number.isInteger(numberOfDays)) {
    throw new Error('numberOfDays must be an integer.');
  }

  const result = new Date(date);
  result.setDate(result.getDate() + numberOfDays);
  return result;
}
