import {
  createContext,
  useContext,
  useReducer,
  type Dispatch,
  type ReactNode,
} from 'react';
import {
  flasherReducer,
  initialState,
  type FlasherAction,
  type FlasherState,
} from './flasher';

export interface FlasherContextValue {
  state: FlasherState;
  dispatch: Dispatch<FlasherAction>;
}

const FlasherContext = createContext<FlasherContextValue | null>(null);

export interface FlasherProviderProps {
  children: ReactNode;
  /**
   * An action to fold into the initial state on mount — used to enter the
   * flow already in a selected mode (e.g. the home "Switch to Bluetooth mode"
   * CTA, which is the reference `selectBruce` and skips mode selection).
   */
  initialAction?: FlasherAction;
}

export function FlasherProvider({ children, initialAction }: FlasherProviderProps) {
  const [state, dispatch] = useReducer(
    flasherReducer,
    initialState,
    (init) => (initialAction ? flasherReducer(init, initialAction) : init),
  );
  return (
    <FlasherContext.Provider value={{ state, dispatch }}>
      {children}
    </FlasherContext.Provider>
  );
}

export function useFlasher(): FlasherContextValue {
  const value = useContext(FlasherContext);
  if (!value) {
    throw new Error('useFlasher must be used within a FlasherProvider');
  }
  return value;
}
