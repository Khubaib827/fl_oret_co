"use client";

import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";

interface Settings {
  storeName: string;
  email: string;
  phone: string;
  currency: string;
  currencySymbol: string;
  theme: string;
}

interface SettingsContextType extends Settings {
  settings: Settings;
  updateSettings: (newSettings: Partial<Settings>) => void;
}

const defaultSettings: Settings = {
  storeName: "Floret",
  email: "",
  phone: "",
  currency: "PKR",
  currencySymbol: "Rs",
  theme: "light",
};

const SettingsContext = createContext<SettingsContextType | undefined>(
  undefined
);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<Settings>(defaultSettings);

  const updateSettings = (newSettings: Partial<Settings>) => {
    setSettings((currentSettings) => ({
      ...currentSettings,
      ...newSettings,
    }));
  };

  return (
    <SettingsContext.Provider
      value={{
        ...settings,
        settings,
        updateSettings,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);

  if (!context) {
    throw new Error("useSettings must be used inside SettingsProvider");
  }

  return context;
}