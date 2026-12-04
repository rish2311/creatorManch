/** All currency is stored as integer paise. 1 INR = 100 paise. */

export function inrToPaise(inr: number): number {
  if (!Number.isFinite(inr)) {
    throw new Error("INR amount must be a finite number");
  }
  return Math.round(inr * 100);
}

export function paiseToInr(paise: number): number {
  if (!Number.isInteger(paise)) {
    throw new Error("Paise amount must be an integer");
  }
  return paise / 100;
}

export function formatInrFromPaise(paise: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(paiseToInr(paise));
}
