import {
  createContext,
  useContext,
  useState,
  ReactNode,
} from "react";

interface AppContextType {
  sleepOnboardingSeen: boolean;
  setSleepOnboardingSeen: (value: boolean) => void;
  isAppReady: boolean;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [sleepOnboardingSeen, setSleepOnboardingSeenState] =
    useState<boolean>(false);

  const setSleepOnboardingSeen = (value: boolean) => {
    setSleepOnboardingSeenState(value);
  };

  return (
    <AppContext.Provider
      value={{
        sleepOnboardingSeen,
        setSleepOnboardingSeen,
        isAppReady: true,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext(): AppContextType {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error("useAppContext must be used within an AppProvider");
  }

  return context;
}