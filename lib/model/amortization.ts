export function monthlyPayment(principal: number, annualRatePct: number, termYears: number) {
  const r = (annualRatePct / 100) / 12;
  const n = termYears * 12;
  if (r === 0) return principal / n;
  return (principal * (r * Math.pow(1 + r, n))) / (Math.pow(1 + r, n) - 1);
}

export function amortize(principal: number, annualRatePct: number, termYears: number, months: number) {
  const pmt = monthlyPayment(principal, annualRatePct, termYears);
  let bal = principal;
  let equityPaid = 0;

  const schedule: { interest: number; principal: number; balance: number; paidPrincipalTotal: number }[] = [];

  for (let m = 1; m <= months; m++) {
    const r = (annualRatePct / 100) / 12;
    const interest = bal * r;
    const principalPaid = Math.min(pmt - interest, bal);
    bal = Math.max(0, bal - principalPaid);
    equityPaid += principalPaid;
    schedule.push({ interest, principal: principalPaid, balance: bal, paidPrincipalTotal: equityPaid });
    if (bal <= 0) break;
  }
  return { payment: pmt, schedule };
}
