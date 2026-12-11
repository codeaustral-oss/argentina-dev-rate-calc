// 2026 Argentina nearshore software & AI engineering team cost & US savings calculator.
export const ROLE_BANDS_USD_MONTHLY = {
  mid_fullstack: { label: "Mid Full-Stack Engineer", arMonthly: 4200, usMonthly: 11200 },
  senior_fullstack: { label: "Senior Full-Stack Engineer", arMonthly: 6100, usMonthly: 15800 },
  senior_ai_ml: { label: "Senior AI / LLM Engineer", arMonthly: 6900, usMonthly: 18500 },
  staff_architect: { label: "Staff / Principal Architect", arMonthly: 7800, usMonthly: 20500 },
  qa_automation: { label: "QA Automation Engineer", arMonthly: 3900, usMonthly: 10200 },
  product_designer: { label: "Senior Product Designer", arMonthly: 5200, usMonthly: 13800 },
};

export const TIMEZONE_OVERLAP_HRS = {
  EST: { label: "US Eastern (EST/EDT)", overlapHours: 7, offsetLabel: "+1h to +2h from EST" },
  CST: { label: "US Central (CST/CDT)", overlapHours: 6, offsetLabel: "+2h to +3h from CST" },
  PST: { label: "US Pacific (PST/PDT)", overlapHours: 4, offsetLabel: "+4h to +5h from PST" },
  CET: { label: "Central Europe (CET/CEST)", overlapHours: 4, offsetLabel: "-4h to -5h from CET" },
};

export function calculateTeamCost(roles = [], { months = 12, usBenefitsLoadPct = 22, tz = "EST" } = {}) {
  let arMonthlyTotal = 0;
  let usMonthlyTotal = 0;
  let headcount = 0;
  const breakdown = [];
  for (const item of roles) {
    const band = ROLE_BANDS_USD_MONTHLY[item.role];
    const qty = Math.max(0, Number(item.count) || 0);
    if (!band || qty === 0) continue;
    const ar = band.arMonthly * qty;
    const usLoaded = Math.round(band.usMonthly * (1 + usBenefitsLoadPct / 100)) * qty;
    arMonthlyTotal += ar;
    usMonthlyTotal += usLoaded;
    headcount += qty;
    breakdown.push({ role: item.role, label: band.label, count: qty, arMonthly: ar, usLoadedMonthly: usLoaded });
  }
  const monthlySavings = usMonthlyTotal - arMonthlyTotal;
  const totalArCost = arMonthlyTotal * months;
  const totalUsCost = usMonthlyTotal * months;
  const totalSavings = monthlySavings * months;
  const savingsPct = usMonthlyTotal > 0 ? Number(((monthlySavings / usMonthlyTotal) * 100).toFixed(1)) : 0;
  return {
    headcount,
    months,
    arMonthlyTotal,
    usMonthlyTotal,
    monthlySavings,
    totalArCost,
    totalUsCost,
    totalSavings,
    savingsPct,
    timezone: TIMEZONE_OVERLAP_HRS[tz] || TIMEZONE_OVERLAP_HRS.EST,
    breakdown,
  };
}
