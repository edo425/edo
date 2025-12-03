import { useReducer } from 'react';
import type { CalculatorState, Action } from '../types';
import { ActionType } from '../types';

const initialState: CalculatorState = {
  currentOperand: '0',
  previousOperand: null,
  operation: null,
  memory: 0,
  history: [],
  overwrite: true,
};

function reducer(state: CalculatorState, action: Action): CalculatorState {
  switch (action.type) {
    case ActionType.ADD_DIGIT: {
      const { digit } = action.payload;
      if (state.overwrite) {
        return { ...state, currentOperand: digit, overwrite: false };
      }
      if (digit === '0' && state.currentOperand === '0') return state;
      if (digit === '.' && state.currentOperand?.includes('.')) return state;
      return { ...state, currentOperand: `${state.currentOperand || ''}${digit}` };
    }

    case ActionType.CHOOSE_OPERATION: {
      const { operation } = action.payload;
      if (state.currentOperand == null && state.previousOperand == null) return state;

      if (state.previousOperand == null) {
        return {
          ...state,
          operation,
          previousOperand: state.currentOperand,
          currentOperand: null,
        };
      }
      
      if (state.currentOperand == null) {
        return { ...state, operation };
      }

      const evaluatedState = evaluate(state);
      return {
        ...evaluatedState,
        operation,
        previousOperand: evaluatedState.currentOperand,
        currentOperand: null,
      };
    }

    case ActionType.PERFORM_UNARY: {
      if (state.currentOperand == null) return state;
      const { operation } = action.payload;
      const current = parseFloat(state.currentOperand);
      if (isNaN(current)) return state; // Don't allow operations on "Error"

      let result: number | string = 0;
      let expression = '';

      switch (operation) {
        case '√': result = Math.sqrt(current); expression = `√(${current})`; break;
        case 'x²': result = Math.pow(current, 2); expression = `(${current})²`; break;
        case 'sin': result = Math.sin(current * Math.PI / 180); expression = `sin(${current})`; break; // degrees to radians
        case 'cos': result = Math.cos(current * Math.PI / 180); expression = `cos(${current})`; break;
        case 'tan': result = Math.tan(current * Math.PI / 180); expression = `tan(${current})`; break;
        case 'log': result = Math.log10(current); expression = `log(${current})`; break;
        case 'ln': result = Math.log(current); expression = `ln(${current})`; break;
        case '%':
          result = current / 100;
          expression = `${current}%`;
          break;
        case '+/-':
          result = current * -1;
          expression = `negate(${current})`;
          break;
        case '1/x':
          if (current === 0) {
            result = 'Error';
            expression = `1/(${current})`;
          } else {
            result = 1 / current;
            expression = `1/(${current})`;
          }
          break;
        case 'π': result = Math.PI; expression = `π`; break;
        case 'e': result = Math.E; expression = `e`; break;
        default: return state;
      }
      
      const resultString = typeof result === 'number' ? formatNumber(result.toString()) : result;
      const newHistory = [...state.history, `${expression} = ${resultString}`];
      return {
          ...state,
          currentOperand: result.toString(),
          history: newHistory,
          overwrite: true
      };
    }

    case ActionType.EVALUATE: {
       if (state.operation == null || state.currentOperand == null || state.previousOperand == null) {
        return state;
      }
      return evaluate(state);
    }
    
    case ActionType.DELETE_DIGIT: {
        if (state.overwrite) return { ...state, currentOperand: '0', overwrite: true };
        if (state.currentOperand == null || state.currentOperand.length === 1) {
            return { ...state, currentOperand: '0', overwrite: true };
        }
        return { ...state, currentOperand: state.currentOperand.slice(0, -1) };
    }

    case ActionType.CLEAR: {
      return { ...initialState, history: state.history, memory: state.memory };
    }
    
    case ActionType.MEMORY_ADD: {
        const current = parseFloat(state.currentOperand || '0');
        return { ...state, memory: state.memory + current };
    }

    case ActionType.MEMORY_SUBTRACT: {
        const current = parseFloat(state.currentOperand || '0');
        return { ...state, memory: state.memory - current };
    }

    case ActionType.MEMORY_RECALL: {
        return { ...state, currentOperand: state.memory.toString(), overwrite: true };
    }

    case ActionType.MEMORY_CLEAR: {
        return { ...state, memory: 0 };
    }

    default:
      return state;
  }
}

function evaluate(state: CalculatorState): CalculatorState {
    const prev = parseFloat(state.previousOperand!);
    const current = parseFloat(state.currentOperand!);
    if (isNaN(prev) || isNaN(current)) return state;
    
    let computation: number = 0;
    switch (state.operation) {
        case '+': computation = prev + current; break;
        case '−': computation = prev - current; break;
        case '×': computation = prev * current; break;
        case '÷': computation = prev / current; break;
        case '^': computation = Math.pow(prev, current); break;
    }
    const result = computation.toString();
    const expression = `${formatNumber(state.previousOperand!)} ${state.operation} ${formatNumber(state.currentOperand!)} = ${formatNumber(result)}`;

    return {
        ...state,
        overwrite: true,
        previousOperand: null,
        operation: null,
        currentOperand: result,
        history: [...state.history, expression],
    };
}

export function formatNumber(numberString: string | null) {
  if (numberString == null) return "";
  if (numberString === "Error") return "Error";
  const number = parseFloat(numberString);
  if (isNaN(number)) return "";
  
  // Enhance scientific notation for a wider range of numbers.
  if (Math.abs(number) > 1e9 || (Math.abs(number) < 1e-6 && number !== 0)) {
    return number.toExponential(6);
  }
  
  const [integer, decimal] = numberString.split('.');
  // Use Intl.NumberFormat for thousands separators, ensuring decimals aren't improperly rounded.
  const options = { maximumFractionDigits: 20 };
  if (decimal == null) return new Intl.NumberFormat('en-US', options).format(parseFloat(integer));
  return `${new Intl.NumberFormat('en-US', options).format(parseFloat(integer))}.${decimal}`;
}


export const useCalculator = () => {
  const [state, dispatch] = useReducer(reducer, initialState);
  return { state, dispatch };
};