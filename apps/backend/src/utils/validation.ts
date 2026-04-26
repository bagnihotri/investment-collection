export function validateSwedishPersonalNumber(personalNumber: string): boolean {
  return /^\d{8}-\d{4}$/.test(personalNumber);
}
