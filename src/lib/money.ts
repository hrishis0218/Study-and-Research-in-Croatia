// 2026 rules. Sources: income-tax-2026 and contribution-rates in the source register.
const PENSION_RATE = 0.2;
const PENSION_CEILING = 11958; // highest monthly base for contributions, NN 150/25 Art. 4
const ALLOWANCE = 600;
const HIGHER_RATE_FROM = 60000 / 12;

const cents = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;

export function monthlyPay(gross: number, lowPercent: number, highPercent: number) {
  const pension = cents(Math.min(gross, PENSION_CEILING) * PENSION_RATE);
  const taxable = Math.max(0, gross - pension - ALLOWANCE);
  const tax = cents(
    (Math.min(taxable, HIGHER_RATE_FROM) * lowPercent +
      Math.max(0, taxable - HIGHER_RATE_FROM) * highPercent) / 100,
  );
  return { gross, pension, tax, net: cents(gross - pension - tax) };
}

export interface BudgetInput {
  weeks: number;
  temporary: number;
  rent: number;
  upfrontMonths: number;
  weekly: number;
  oneOff: number;
  fees: number;
}

export function startBudget(b: BudgetInput) {
  // One upfront month is the deposit, so it does not pay for a month of living there.
  const months = Math.ceil((b.weeks * 12) / 52);
  const paidMonths = Math.max(0, b.upfrontMonths - 1);
  const extraRent = Math.max(0, months - paidMonths) * b.rent;
  const housing = cents(b.temporary + b.rent * b.upfrontMonths + extraRent);
  const living = cents(b.weeks * b.weekly);
  const other = cents(b.oneOff + b.fees);
  return { housing, living, other, total: cents(housing + living + other) };
}
