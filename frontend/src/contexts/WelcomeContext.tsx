import { createContext, useContext } from "react";

interface WelcomeContextType {
  showWelcome: () => void;
}

export const WelcomeContext = createContext<WelcomeContextType>({ showWelcome: () => {} });
export const useWelcome = () => useContext(WelcomeContext);