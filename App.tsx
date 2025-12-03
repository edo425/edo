import React, { useState, useEffect, useCallback } from 'react';
import { useCalculator } from './hooks/useCalculator';
import Display from './components/Display';
import Button from './components/Button';
import HistoryPanel from './components/HistoryPanel';
import UnitConverter from './components/UnitConverter';
import { BUTTONS } from './constants';
import { ActionType } from './types';

const ToolbarButton: React.FC<{ onClick: () => void, children: React.ReactNode, 'aria-label': string, isActive?: boolean }> = ({ onClick, children, 'aria-label': ariaLabel, isActive = false }) => (
    <button 
      onClick={onClick} 
      aria-label={ariaLabel}
      className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-100
      ${isActive ? 'text-accent' : 'text-light-secondary dark:text-dark-secondary'}
      shadow-[3px_3px_6px_#a3b1c6,-3px_-3px_6px_#ffffff] 
      dark:shadow-[3px_3px_6px_#21242b,-3px_-3px_6px_#373c49]
      active:shadow-inner active:shadow-black/10 dark:active:shadow-black/20
      `}
    >
        {children}
    </button>
);

// --- Icon Components ---
const SunIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
  </svg>
);

const MoonIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
  </svg>
);

const HistoryIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const CopyIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
    </svg>
);

const CalculatorIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
    </svg>
);

const ConverterIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
    </svg>
);


const App: React.FC = () => {
  const { state, dispatch } = useCalculator();
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const [copyNotification, setCopyNotification] = useState(false);
  const [view, setView] = useState<'calculator' | 'converter'>('calculator');

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };
  
  const handleCopy = () => {
    if(state.currentOperand) {
      navigator.clipboard.writeText(state.currentOperand);
      setCopyNotification(true);
      setTimeout(() => setCopyNotification(false), 1500);
    }
  }

  const handleButtonClick = useCallback((buttonLabel: string, buttonType: string) => {
    if (/[0-9]/.test(buttonLabel) || buttonLabel === '.') {
        dispatch({ type: ActionType.ADD_DIGIT, payload: { digit: buttonLabel }});
    } else if (['+', '−', '×', '÷', '^'].includes(buttonLabel)) {
        dispatch({ type: ActionType.CHOOSE_OPERATION, payload: { operation: buttonLabel }});
    } else if (buttonLabel === '=') {
        dispatch({ type: ActionType.EVALUATE });
    } else if (buttonLabel === 'C') {
        dispatch({ type: ActionType.CLEAR });
    } else if (buttonLabel === 'DEL') {
        dispatch({ type: ActionType.DELETE_DIGIT });
    } else if (['√', 'x²', 'sin', 'cos', 'tan', 'log', 'ln', 'π', 'e', '%', '+/-', '1/x'].includes(buttonLabel)) {
        dispatch({ type: ActionType.PERFORM_UNARY, payload: { operation: buttonLabel } });
    } else if (buttonLabel === 'M+') {
        dispatch({ type: ActionType.MEMORY_ADD });
    } else if (buttonLabel === 'M-') {
        dispatch({ type: ActionType.MEMORY_SUBTRACT });
    } else if (buttonLabel === 'MR') {
        dispatch({ type: ActionType.MEMORY_RECALL });
    } else if (buttonLabel === 'MC') {
        dispatch({ type: ActionType.MEMORY_CLEAR });
    }
  }, [dispatch]);
  
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md md:max-w-4xl bg-light-bg dark:bg-dark-bg rounded-3xl p-4 sm:p-6 shadow-[20px_20px_60px_#bebebe,-20px_-20px_60px_#ffffff] dark:shadow-[20px_20px_60px_#252831,-20px_-20px_60px_#333843] flex flex-col md:flex-row overflow-hidden">
        <div className="flex-grow flex flex-col min-w-0">
            <div className="flex justify-between items-center p-2 mb-4">
                 <div className="flex items-center space-x-3">
                     <ToolbarButton onClick={() => setView('calculator')} aria-label="Switch to Calculator" isActive={view === 'calculator'}>
                        <CalculatorIcon />
                    </ToolbarButton>
                    <ToolbarButton onClick={() => setView('converter')} aria-label="Switch to Converter" isActive={view === 'converter'}>
                        <ConverterIcon />
                    </ToolbarButton>
                 </div>
                <div className="flex items-center space-x-3">
                    {view === 'calculator' && (
                        <>
                        <ToolbarButton onClick={handleCopy} aria-label="Copy result">
                            <CopyIcon />
                        </ToolbarButton>
                        <ToolbarButton onClick={() => setIsHistoryOpen(true)} aria-label="Show history">
                            <HistoryIcon />
                        </ToolbarButton>
                        </>
                    )}
                    <ToolbarButton onClick={toggleTheme} aria-label="Toggle theme">
                        {theme === 'light' ? <MoonIcon /> : <SunIcon />}
                    </ToolbarButton>
                </div>
            </div>
            
            <div className="flex-grow flex flex-col transition-opacity duration-300">
                {view === 'calculator' ? (
                    <>
                        <Display 
                            previousOperand={state.previousOperand} 
                            operation={state.operation} 
                            currentOperand={state.currentOperand} 
                        />
                        <div className="flex-grow p-2 mt-4 grid grid-cols-5 gap-3 sm:gap-4">
                            {BUTTONS.map(btn => (
                                <Button 
                                    key={btn.label}
                                    label={btn.label}
                                    onClick={() => handleButtonClick(btn.label, btn.type)}
                                    gridClass={btn.gridClass}
                                    type={btn.type as any}
                                />
                            ))}
                        </div>
                    </>
                ) : (
                    <UnitConverter />
                )}
            </div>
        </div>
        
        {view === 'calculator' && <HistoryPanel history={state.history} isOpen={isHistoryOpen} onClose={() => setIsHistoryOpen(false)} />}

        {copyNotification && (
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg z-30 transition-all duration-300 animate-fade-in-out">
            Result copied!
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
