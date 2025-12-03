import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { CONVERSION_CATEGORIES, getCurrencyRates } from '../utils/conversions';
import type { ConversionCategory, Unit, CurrencyRates } from '../types';

// --- Styled sub-components to match the Neumorphic theme ---

const NeumorphicSelect: React.FC<React.SelectHTMLAttributes<HTMLSelectElement>> = (props) => (
  <select 
    {...props}
    className="w-full bg-light-bg dark:bg-dark-bg text-light-primary dark:text-dark-primary rounded-lg p-3 appearance-none focus:outline-none focus:ring-2 focus:ring-accent shadow-inner shadow-black/10 dark:shadow-black/20"
  />
);

const NeumorphicInput: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = (props) => (
  <input
    {...props}
    type="number"
    className="w-full bg-light-bg dark:bg-dark-bg text-light-primary dark:text-dark-primary text-3xl font-semibold rounded-lg p-4 text-right focus:outline-none focus:ring-2 focus:ring-accent shadow-inner shadow-black/10 dark:shadow-black/20"
  />
);

const SwapIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
    </svg>
);


const UnitConverter: React.FC = () => {
  const [category, setCategory] = useState<keyof typeof CONVERSION_CATEGORIES>('length');
  const [fromUnit, setFromUnit] = useState(CONVERSION_CATEGORIES.length.baseUnit);
  const [toUnit, setToUnit] = useState('ft');
  const [inputValue, setInputValue] = useState('1');
  const [outputValue, setOutputValue] = useState('');
  const [currencyRates, setCurrencyRates] = useState<CurrencyRates | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const currentCategory: ConversionCategory = useMemo(() => {
    if (category === 'currency' && currencyRates) {
        const currencyUnits = Object.keys(currencyRates).sort().reduce((acc, code) => {
            acc[code] = { name: code, factor: currencyRates[code] };
            return acc;
        }, {} as Record<string, Unit>);
        return { ...CONVERSION_CATEGORIES.currency, units: currencyUnits };
    }
    return CONVERSION_CATEGORIES[category];
  }, [category, currencyRates]);

  useEffect(() => {
    const fetchRates = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const rates = await getCurrencyRates();
        if(Object.keys(rates).length <= 1) throw new Error("Could not load currency rates.");
        setCurrencyRates(rates);
      } catch (e: any) {
        setError(e.message);
      } finally {
        setIsLoading(false);
      }
    };

    if (category === 'currency' && !currencyRates) {
      fetchRates();
    }
    // Reset units when category changes
    const newBaseUnit = CONVERSION_CATEGORIES[category].baseUnit;
    const firstUnit = Object.keys(CONVERSION_CATEGORIES[category].units)[0] || newBaseUnit;
    const secondUnit = Object.keys(CONVERSION_CATEGORIES[category].units)[1] || firstUnit;
    setFromUnit(firstUnit);
    setToUnit(secondUnit);
    setInputValue('1');
  }, [category]);


  const convert = useCallback((value: number, from: string, to: string, cat: ConversionCategory) => {
    if (isNaN(value) || !from || !to || !cat) return 0;

    const fromU = cat.units[from];
    const toU = cat.units[to];

    if (!fromU || !toU) return 0;
    
    // Handle temperature with custom functions
    if (fromU.toBase && fromU.fromBase && toU.toBase && toU.fromBase) {
      const baseValue = fromU.toBase(value);
      return toU.fromBase(baseValue);
    }
    
    // Handle linear conversions (length, weight, currency)
    const baseValue = value * (fromU.factor || 1);
    const result = baseValue / (toU.factor || 1);
    
    return result;
  }, []);

  useEffect(() => {
    const value = parseFloat(inputValue);
    const result = convert(value, fromUnit, toUnit, currentCategory);
    setOutputValue(result.toLocaleString('en-US', { maximumFractionDigits: 6 }));
  }, [inputValue, fromUnit, toUnit, currentCategory, convert]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const handleOutputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(e.target.value);
    const result = convert(value, toUnit, fromUnit, currentCategory);
    setInputValue(result.toLocaleString('en-US', { maximumFractionDigits: 6 }));
    setOutputValue(e.target.value); // Keep the output field as the user types
  };

  const handleSwap = () => {
    setFromUnit(toUnit);
    setToUnit(fromUnit);
    setInputValue(outputValue);
  };

  return (
    <div className="flex flex-col h-full w-full p-2 space-y-4">
      {/* Category Tabs */}
      <div className="flex justify-center space-x-2 p-1 bg-light-bg dark:bg-dark-bg rounded-xl shadow-inner shadow-black/10 dark:shadow-black/20">
        {Object.keys(CONVERSION_CATEGORIES).map(key => (
          <button
            key={key}
            onClick={() => setCategory(key)}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 w-full
              ${category === key 
                ? 'bg-accent text-white shadow-[2px_2px_4px_#3b63c3,-2px_-2px_4px_#5995ff]'
                : 'text-light-secondary dark:text-dark-secondary'
              }`}
          >
            {CONVERSION_CATEGORIES[key].label}
          </button>
        ))}
      </div>
      
      {isLoading && <div className="text-center p-8">Loading Exchange Rates...</div>}
      {error && <div className="text-center text-red-500 p-8">{error}</div>}

      {!isLoading && !error && (
        <div className="flex-grow flex flex-col items-center justify-center space-y-4">
          {/* From */}
          <div className="w-full space-y-2">
            <NeumorphicInput value={inputValue} onChange={handleInputChange} />
            <NeumorphicSelect value={fromUnit} onChange={e => setFromUnit(e.target.value)}>
              {Object.entries(currentCategory.units).map(([code, unit]) => (
                <option key={code} value={code}>{unit.name}</option>
              ))}
            </NeumorphicSelect>
          </div>

          {/* Swap Button */}
          <div className="w-full flex justify-center">
             <button
                onClick={handleSwap}
                aria-label="Swap units"
                className="w-14 h-14 rounded-full flex items-center justify-center text-accent
                shadow-[5px_5px_10px_#a3b1c6,-5px_-5px_10px_#ffffff] 
                dark:shadow-[5px_5px_10px_#21242b,-5px_-5px_10px_#373c49]
                active:shadow-inner active:shadow-black/10 dark:active:shadow-black/20
                transition-all duration-100"
            >
                <SwapIcon />
            </button>
          </div>

          {/* To */}
          <div className="w-full space-y-2">
            <NeumorphicInput value={outputValue} onChange={handleOutputChange} />
            <NeumorphicSelect value={toUnit} onChange={e => setToUnit(e.target.value)}>
              {Object.entries(currentCategory.units).map(([code, unit]) => (
                <option key={code} value={code}>{unit.name}</option>
              ))}
            </NeumorphicSelect>
          </div>
        </div>
      )}
    </div>
  );
};

export default UnitConverter;
