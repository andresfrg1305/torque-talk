"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { useToast } from "@/hooks/use-toast";

interface CompareContextType {
  compareList: string[];
  addToCompare: (id: string) => void;
  removeFromCompare: (id: string) => void;
  clearCompare: () => void;
}

const CompareContext = createContext<CompareContextType | undefined>(undefined);

export function CompareProvider({ children }: { children: ReactNode }) {
  const [compareList, setCompareList] = useState<string[]>([]);
  const { toast } = useToast();

  const addToCompare = (id: string) => {
    if (compareList.length >= 2) {
      toast({
        title: "Limit Reached",
        description: "You can only compare up to 2 motorcycles at a time.",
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
      value={{ compareList, addToCompare, removeFromCompare, clearCompare }}
    >
      {children}
    </CompareContext.Provider>
  );
}

export function useCompare() {
  const context = useContext(CompareContext);
  if (context === undefined) {
    throw new Error("useCompare must be used within a CompareProvider");
  }
  return context;
}
