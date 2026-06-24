export function generateRandomPhone(): string {
  const prefix = '1';
  const last8 = Math.floor(10000000 + Math.random() * 90000000);
  return prefix + last8;
}