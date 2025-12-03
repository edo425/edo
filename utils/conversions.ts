import type { ConversionCategory, CurrencyRates } from '../types';

export const CONVERSION_CATEGORIES: Record<string, ConversionCategory> = {
  length: {
    label: 'Length',
    baseUnit: 'm',
    units: {
      m: { name: 'Meter', factor: 1 },
      km: { name: 'Kilometer', factor: 1000 },
      cm: { name: 'Centimeter', factor: 0.01 },
      mm: { name: 'Millimeter', factor: 0.001 },
      mi: { name: 'Mile', factor: 1609.34 },
      yd: { name: 'Yard', factor: 0.9144 },
      ft: { name: 'Foot', factor: 0.3048 },
      in: { name: 'Inch', factor: 0.0254 },
    },
  },
  weight: {
    label: 'Weight',
    baseUnit: 'kg',
    units: {
      kg: { name: 'Kilogram', factor: 1 },
      g: { name: 'Gram', factor: 0.001 },
      mg: { name: 'Milligram', factor: 1e-6 },
      t: { name: 'Tonne', factor: 1000 },
      lb: { name: 'Pound', factor: 0.453592 },
      oz: { name: 'Ounce', factor: 0.0283495 },
    },
  },
  temperature: {
    label: 'Temperature',
    baseUnit: 'c',
    units: {
      c: { 
        name: 'Celsius', 
        toBase: (c) => c, 
        fromBase: (c) => c 
      },
      f: { 
        name: 'Fahrenheit', 
        toBase: (f) => (f - 32) * 5 / 9, 
        fromBase: (c) => (c * 9 / 5) + 32 
      },
      k: { 
        name: 'Kelvin', 
        toBase: (k) => k - 273.15, 
        fromBase: (c) => c + 273.15 
      },
    },
  },
  currency: {
    label: 'Currency',
    baseUnit: 'USD',
    units: {
        // This will be populated by the API call
    },
  }
};

export async function getCurrencyRates(): Promise<CurrencyRates> {
  try {
    const response = await fetch('https://api.frankfurter.app/latest?from=USD');
    if (!response.ok) {
      throw new Error('Failed to fetch currency rates');
    }
    const data = await response.json();
    // Add USD to the list for converting from itself
    return { ...data.rates, USD: 1 }; 
  } catch (error) {
    console.error("Currency API Error:", error);
    // Return a default object on failure so the app doesn't crash
    return { USD: 1 };
  }
}
