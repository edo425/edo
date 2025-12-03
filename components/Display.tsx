import React from 'react';
import { formatNumber } from '../hooks/useCalculator';

interface DisplayProps {
  previousOperand: string | null;
  operation: string | null;
  currentOperand: string | null;
}

const Display: React.FC<DisplayProps> = ({ previousOperand, operation, currentOperand }) => {
  const formattedCurrentOperand = formatNumber(currentOperand);

  const getFontSizeClass = (text: string) => {
    const length = text.length;
    if (length > 20) return 'text-2xl'; // For very long numbers
    if (length > 15) return 'text-3xl';
    if (length > 10) return 'text-4xl';
    return 'text-5xl';
  };

  const fontSizeClass = getFontSizeClass(formattedCurrentOperand);

  return (
    <div className="w-full bg-light-bg dark:bg-dark-bg rounded-xl p-6 text-right break-words shadow-inner shadow-black/10 dark:shadow-black/20">
      <div className="text-light-secondary dark:text-dark-secondary text-2xl h-8 truncate">
        {formatNumber(previousOperand)} {operation}
      </div>
      <div 
        className={`text-light-primary dark:text-dark-primary font-semibold h-14 flex items-end justify-end transition-all duration-200 ${fontSizeClass}`}
        id="display"
      >
        <span>{formattedCurrentOperand}</span>
      </div>
    </div>
  );
};

export default Display;