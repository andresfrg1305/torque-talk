"use client";

import Link from "next/link";
import { X, GitCompareArrows } from "lucide-react";
import { useCompare } from "@/context/compare-context";
import { motorcycles } from "@/lib/motorcycles";
import { Button } from "@/components/ui/button";
import { AnimatePresence, motion } from "framer-motion";

export function CompareBar() {
  const { compareList, removeFromCompare, clearCompare } = useCompare();

  if (compareList.length === 0) {
    return null;
  }
  
  const selectedBikes = compareList.map(id => motorcycles.find(m => m.id === id)).filter(Boolean);

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-2xl">
      <AnimatePresence>
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="rounded-lg border bg-background/80 p-4 shadow-lg backdrop-blur-sm"
        >
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4 flex-wrap">
              <h3 className="text-sm font-semibold hidden sm:block">Comparar:</h3>
              {selectedBikes.map(bike => (
                bike && <div key={bike.id} className="flex items-center gap-2 rounded-full bg-secondary px-3 py-1 text-sm">
                  <span>{bike.model}</span>
                  <button onClick={() => removeFromCompare(bike.id)} className="rounded-full hover:bg-muted-foreground/20">
                    <X className="h-3 w-3" />
                  </button>
                </div>
              ))}
               {Array.from({ length: 2 - selectedBikes.length }).map((_, i) => (
                <div key={`placeholder-${i}`} className="hidden sm:block text-sm text-muted-foreground border border-dashed rounded-full px-3 py-1">
                  Selecciona una moto
                </div>
               ))}
            </div>
            <div className="flex gap-2">
                <Button 
                    asChild 
                    disabled={compareList.length < 2}
                >
                <Link href={`/compare?bike1=${compareList[0]}&bike2=${compareList[1]}`}>
                    <GitCompareArrows className="mr-2 h-4 w-4" />
                    Comparar
                </Link>
                </Button>
                <Button variant="ghost" size="icon" onClick={clearCompare}>
                    <X className="h-4 w-4" />
                </Button>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
