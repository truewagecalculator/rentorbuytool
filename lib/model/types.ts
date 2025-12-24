export type Range = { min: number; mid: number; max: number };
export type RangeKey = keyof Range; // "min" | "mid" | "max"

export type Inputs = {
  horizonYears: number;
  bedrooms: "studio" | "1br" | "2br" | "3br";
  rentMo: Range;
  rentGrowthPct: Range;
  homePrice: Range;
  downPaymentPct: Range;
  mortgageRatePct: Range;
  loanTermYears: number;
  homeAppreciationPct: Range;
  investmentReturnPct: Range;
  inflationPct: Range;
  propTaxRate: { min: number; mid: number; max: number };
  insuranceMo: Range;
  utilitiesMo: Range;
  hoaMo: Range;
  maintenancePct: Range;
  closingCostPct: Range;
  sellingCostPct: Range;
};

export type ProjectionPoint = {
  month: number;
  year: number;
  rent_netWorth: number;
  buy_netWorth: number;
  rentInvest_netWorth: number;
};

export type ProjectionBand = {
  min: ProjectionPoint[];
  mid: ProjectionPoint[];
  max: ProjectionPoint[];
};

export type Results = {
  band: ProjectionBand;
  breakEven?: { startYear: number; endYear: number; scenario: "buy_over_rentinvest" };
  summary: {
    end: {
      min: { buy: number; rentInvest: number };
      mid: { buy: number; rentInvest: number };
      max: { buy: number; rentInvest: number };
    };
    drivers: string[];
  };
};

