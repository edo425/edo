export enum ActionType {
  ADD_DIGIT = 'ADD_DIGIT',
  CHOOSE_OPERATION = 'CHOOSE_OPERATION',
  CLEAR = 'CLEAR',
  DELETE_DIGIT = 'DELETE_DIGIT',
  EVALUATE = 'EVALUATE',
  PERFORM_UNARY = 'PERFORM_UNARY',
  MEMORY_CLEAR = 'MEMORY_CLEAR',
  MEMORY_RECALL = 'MEMORY_RECALL',
  MEMORY_ADD = 'MEMORY_ADD',
  MEMORY_SUBTRACT = 'MEMORY_SUBTRACT',
}

export interface CalculatorState {
  currentOperand: string | null;
  previousOperand: string | null;
  operation: string | null;
  memory: number;
  history: string[];
  overwrite: boolean;
}

export type Action =
  | { type: ActionType.ADD_DIGIT; payload: { digit: string } }
  | { type: ActionType.CHOOSE_OPERATION; payload: { operation: string } }
  | { type: ActionType.PERFORM_UNARY; payload: { operation: string } }
  | { type: ActionType.CLEAR }
  | { type: ActionType.DELETE_DIGIT }
  | { type: ActionType.EVALUATE }
  | { type: ActionType.MEMORY_CLEAR }
  | { type: ActionType.MEMORY_RECALL }
  | { type: ActionType.MEMORY_ADD }
  | { type: ActionType.MEMORY_SUBTRACT };


// --- Unit Converter Types ---

export interface Unit {
  name: string;
  // For linear conversions like length and weight
  factor?: number; 
  // For complex conversions like temperature
  toBase?: (value: number) => number;
  fromBase?: (value: number) => number;
}

export interface ConversionCategory {
  label: string;
  baseUnit: string;
  units: Record<string, Unit>;
}

export interface CurrencyRates {
  [key: string]: number;
}
