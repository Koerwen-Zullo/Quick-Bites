import { createContext, useContext, useState, useEffect } from "react";

type PasswordContextType = {
  storedServices: string[];
  storedPasswords: string[];
  addEntry: (service: string, password: string) => void;
};

export const PasswordContext = createContext<PasswordContextType | null>(null);

export const PasswordProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [storedServices, setStoredServices] = useState<string[]>([]);
  const [storedPasswords, setStoredPasswords] = useState<string[]>([]);

  const addEntry = (service: string, password: string) => {
    setStoredServices((prev) => [...prev, service]);
    setStoredPasswords((prev) => [...prev, password]);
  };

  useEffect(() => {}, [storedServices, storedPasswords]);
  return (
    <PasswordContext.Provider
      value={{
        storedServices,
        storedPasswords,
        addEntry,
      }}
    >
      {children}
    </PasswordContext.Provider>
  );
};

export function usePass() {
  const context = useContext(PasswordContext);
  if (!context) {
    throw new Error("usePassword must be used within a PasswordProvider");
  }
  return context;
}
