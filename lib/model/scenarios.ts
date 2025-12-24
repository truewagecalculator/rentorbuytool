import { amortize } from "./amortization";
import { Inputs, ProjectionBand, ProjectionPoint, Range, Results, RangeKey } from "./types";

function clampRange(r: Range): Range {
  return {
    min: Math.min(r.min, r.mid, r.max),
    mid: r.mid,
    max: Math.max(r.min, r.mid, r.max)
  };
}

function yearlyToMonthlyGrowthPct(annualPct: number) {
  return (Math.pow(1 + annualPct / 100, 1 / 12) - 1) * 100;
}

function compoundMonthly(balance: number, annualPct: number) {
  const r = (annualPct / 100) / 12;
  return balance * (1 + r);
}

function projectSingle(inputs: Inputs, mode: RangeKey): ProjectionPoint[] {
  const months = inputs.horizonYears * 12;

  const rentMo0 = inputs.rentMo[mode];
  const rentGrowMoPct = yearlyToMonthlyGrowthPct(inputs.rentGrowthPct[mode]);

  const homePrice = inputs.homePrice[mode];
  const downPct = inputs.downPaymentPct[mode] / 100;
  const loan = homePrice * (1 - downPct);
  const mortgageRate = inputs.mortgageRatePct[mode];
  const apprMoPct = yearlyToMonthlyGrowthPct(inputs.homeAppreciationPct[mode]);

  const investReturn = inputs.investmentReturnPct[mode];
  const maintPct = inputs.maintenancePct[mode] / 100;
  const closingPct = inputs.closingCostPct[mode] / 100;
  const sellingPct = inputs.sellingCostPct[mode] / 100;

  const propTaxRate = inputs.propTaxRate[mode];
  const insuranceMo = inputs.insuranceMo[mode];
  const utilitiesMo = inputs.utilitiesMo[mode];
  const hoaMo = inputs.hoaMo[mode];

  const closingCost = homePrice * closingPct;

  let homeValue = homePrice;
  const { payment, schedule } = amortize(loan, mortgageRate, inputs.loanTermYears, months);

  // Rent+Invest starts with the down payment + closing costs invested
  let investBal = homePrice * downPct + closingCost;

  let rent = rentMo0;
  const points: ProjectionPoint[] = [];

  for (let m = 1; m <= months; m++) {
    if (m > 1) rent *= 1 + rentGrowMoPct / 100;
    homeValue *= 1 + apprMoPct / 100;

    const sched = schedule[Math.min(m - 1, schedule.length - 1)];
    const mortgageBal = sched?.balance ?? 0;

    const propTaxMo = (homeValue * propTaxRate) / 12;
    const maintenanceMo = (homeValue * maintPct) / 12;
    const ownerMoAllIn = payment + propTaxMo + insuranceMo + utilitiesMo + hoaMo + maintenanceMo;

    // Monthly savings from renting (only when renting is cheaper than owning)
    const savingsFromRenting = Math.max(0, ownerMoAllIn - rent);
    investBal = compoundMonthly(investBal + savingsFromRenting, investReturn);

    const equity = homeValue - mortgageBal;
    const saleFriction = homeValue * sellingPct;

    // Better approximation: saleable equity minus selling friction
    const buyWorth = Math.max(0, equity - saleFriction);

    const yr = Math.floor((m - 1) / 12) + 1;
    points.push({
      month: m,
      year: yr,
      rent_netWorth: 0,
      buy_netWorth: buyWorth,
      rentInvest_netWorth: investBal
    });
  }

  return points;
}

export function project(inputsRaw: Inputs): Results {
  const inputs: Inputs = {
    ...inputsRaw,
    rentMo: clampRange(inputsRaw.rentMo),
    rentGrowthPct: clampRange(inputsRaw.rentGrowthPct),
    homePrice: clampRange(inputsRaw.homePrice),
    downPaymentPct: clampRange(inputsRaw.downPaymentPct),
    mortgageRatePct: clampRange(inputsRaw.mortgageRatePct),
    homeAppreciationPct: clampRange(inputsRaw.homeAppreciationPct),
    investmentReturnPct: clampRange(inputsRaw.investmentReturnPct),
    inflationPct: clampRange(inputsRaw.inflationPct),
    insuranceMo: clampRange(inputsRaw.insuranceMo),
    utilitiesMo: clampRange(inputsRaw.utilitiesMo),
    hoaMo: clampRange(inputsRaw.hoaMo),
    maintenancePct: clampRange(inputsRaw.maintenancePct),
    closingCostPct: clampRange(inputsRaw.closingCostPct),
    sellingCostPct: clampRange(inputsRaw.sellingCostPct)
  };

  const min = projectSingle(inputs, "min");
  const mid = projectSingle(inputs, "mid");
  const max = projectSingle(inputs, "max");

  const band: ProjectionBand = { min, mid, max };

  // break-even: first year-end where buy > rentInvest in MID band
  let breakEven: Results["breakEven"] = undefined;
  const yearEnds = mid.filter((p) => p.month % 12 === 0);
  for (const y of yearEnds) {
    if (y.buy_netWorth > y.rentInvest_netWorth) {
      breakEven = { startYear: y.year, endYear: y.year, scenario: "buy_over_rentinvest" };
      break;
    }
  }

  const endMin = min[min.length - 1];
  const endMid = mid[mid.length - 1];
  const endMax = max[max.length - 1];

  return {
    band,
    breakEven,
    summary: {
      end: {
        min: { buy: endMin.buy_netWorth, rentInvest: endMin.rentInvest_netWorth },
        mid: { buy: endMid.buy_netWorth, rentInvest: endMid.rentInvest_netWorth },
        max: { buy: endMax.buy_netWorth, rentInvest: endMax.rentInvest_netWorth }
      },
      drivers: ["Home appreciation rate", "Investment return rate", "Rent growth rate"]
    }
  };
}
