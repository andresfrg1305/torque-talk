"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { useToast } from "@/hooks/use-toast";
import type { Motorcycle } from "@/lib/types";

interface CompareContextType {
  compareList: string[];
  addToCompare: (id: string) => void;
  removeFromCompare: (id: string) => void;
  clearCompare: () => void;
  motorcycles: Motorcycle[];
  setMotorcycles: (motorcycles: Motorcycle[]) => void;
}

const CompareContext = createContext<CompareContextType | undefined>(undefined);

export function CompareProvider({ children }: { children: ReactNode }) {
  const [compareList, setCompareList] = useState<string[]>([]);
  const [motorcycles, setMotorcycles] = useState<Motorcycle[]>([]);
  const { toast } = useToast();

  const addToCompare = (id: string) => {
    if (compareList.length >= 2) {
      toast({
        title: "Límite Alcanzado",
        description: "Solo puedes comparar hasta 2 motocicletas a la vez.",
        variant: "destructive",
      });
      return;
    }
    if (!compareList.includes(id)) {
      setCompareList((prev) => [...prev, id]);
    }
  };

  const removeFromCompare = (id: string) => {
    setCompareList((prev) => prev.filter((item) => item !== id));
  };

  const clearCompare = () => {
    setCompareList([]);
  };

  return (
    <CompareContext.Provider
      value={{ compareList, addToCompare, removeFromCompare, clearCompare, motorcycles, setMotorcycles }}
    >
      {children}
    </CompareContext.Provider>
  );
}

export function useCompare() {
  const context = useContext(CompareContext);
  if (context === undefined) {
    throw new Error("useCompare debe ser usado dentro de un CompareProvider");
  }
  return context;
}
