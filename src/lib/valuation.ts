import { ValuationInput, ValuationResult } from '@/types';
import { SECTORS } from './constants';

export function calculateValuation(input: ValuationInput): ValuationResult {
  const sector = SECTORS.find((s) => s.value === input.sector);
  const revenueMultiple = sector?.multiple_revenue ?? 0.5;
  const ebitdaMultiple = sector?.multiple_ebitda ?? 3.5;

  // Revenue-based valuation
  const revenueValue = input.annual_revenue * revenueMultiple;

  // EBITDA-based valuation
  const ebitdaValue = input.annual_ebitda * ebitdaMultiple;

  // DCF-like adjustment based on growth and years
  const growthDiscount = Math.min(input.growth_rate / 100, 1.5);
  const yearsDiscount = Math.min(input.years_established / 10, 1.0);
  const stabilityPremium = yearsDiscount * 0.2;
  const growthPremium = growthDiscount * 0.3;

  // Asset-based floor
  const assetFloor = (input.asset_value ?? 0) * 0.7;

  // Combine methods with weights
  const blendedValue = revenueValue * 0.35 + ebitdaValue * 0.45 + assetFloor * 0.2;
  const adjustedValue = blendedValue * (1 + stabilityPremium + growthPremium);

  // Confidence based on data quality
  let confidence: 'low' | 'medium' | 'high' = 'medium';
  if (input.years_established >= 3 && input.annual_ebitda > 0 && input.growth_rate > 10) {
    confidence = 'high';
  } else if (input.years_established < 2 || input.annual_revenue < 500000) {
    confidence = 'low';
  }

  // Range
  const low = Math.max(adjustedValue * 0.6, assetFloor);
  const mid = adjustedValue;
  const high = adjustedValue * 1.4;

  return {
    low: Math.round(low),
    mid: Math.round(mid),
    high: Math.round(high),
    method: `Blended (Revenue ${(revenueMultiple).toFixed(1)}x + EBITDA ${(ebitdaMultiple).toFixed(1)}x)`,
    confidence,
  };
}

export function getValuationConfidenceLabel(confidence: string): string {
  switch (confidence) {
    case 'high': return 'High Confidence';
    case 'medium': return 'Medium Confidence';
    case 'low': return 'Low Confidence - Consider Professional Review';
    default: return 'Unknown';
  }
}

export function getValuationConfidenceColor(confidence: string): string {
  switch (confidence) {
    case 'high': return 'text-emerald-600 bg-emerald-50';
    case 'medium': return 'text-amber-600 bg-amber-50';
    case 'low': return 'text-red-600 bg-red-50';
    default: return 'text-slate-600 bg-slate-50';
  }
}
