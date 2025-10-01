"use client";

import { useState, useMemo, useEffect } from "react";
import type { Motorcycle } from "@/lib/types";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { BikeCard } from "@/components/bike-card";
import { CompareBar } from "@/components/compare-bar";
import { Search } from "lucide-react";
import { CompareProvider, useCompare } from "@/context/compare-context";

interface BikeSearchAndListProps {
  bikes: Motorcycle[];
}

const bikeTypes = ["Todas", "Deportiva", "Cruiser", "Aventura", "Naked", "Turismo"];

function BikeList({ bikes }: { bikes: Motorcycle[] }) {
    const { setMotorcycles } = useCompare();

    useEffect(() => {
        setMotorcycles(bikes);
    }, [bikes, setMotorcycles]);

    const [searchTerm, setSearchTerm] = useState("");
    const [typeFilter, setTypeFilter] = useState("Todas");
    const [yearFilter, setYearFilter] = useState<[number]>([new Date().getFullYear()]);
    const [engineSizeFilter, setEngineSizeFilter] = useState<[number]>([2000]);

    const maxYear = Math.max(...bikes.map(b => b.year), new Date().getFullYear());
    const minYear = Math.min(...bikes.map(b => b.year));
    const maxEngine = Math.max(...bikes.map(b => b.engine_size));
    const minEngine = Math.min(...bikes.map(b => b.engine_size));
    
    useEffect(() => {
        if(bikes.length > 0) {
            setYearFilter([maxYear]);
            setEngineSizeFilter([maxEngine]);
        }
    }, [bikes, maxYear, maxEngine]);

    const filteredBikes = useMemo(() => {
        return bikes.filter((bike) => {
        const searchTermMatch =
            bike.make.toLowerCase().includes(searchTerm.toLowerCase()) ||
            bike.model.toLowerCase().includes(searchTerm.toLowerCase());
        const typeMatch = typeFilter === "Todas" || bike.type === typeFilter;
        const yearMatch = bike.year <= yearFilter[0];
        const engineMatch = bike.engine_size <= engineSizeFilter[0];

        return searchTermMatch && typeMatch && yearMatch && engineMatch;
        });
    }, [bikes, searchTerm, typeFilter, yearFilter, engineSizeFilter]);
    
    return (
    <>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 p-6 rounded-lg border bg-card text-card-foreground shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-end">
            <div className="lg:col-span-2">
              <label htmlFor="search" className="block text-sm font-medium mb-2">Buscar Modelo o Marca</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="search"
                  placeholder="ej., Panigale V4..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div>
              <label htmlFor="type" className="block text-sm font-medium mb-2">Tipo</label>
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger id="type">
                  <SelectValue placeholder="Selecciona un tipo" />
                </SelectTrigger>
                <SelectContent>
                  {bikeTypes.map(type => (
                    <SelectItem key={type} value={type}>{type}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Año Máx: {yearFilter[0]}</label>
              <Slider
                min={minYear}
                max={maxYear}
                step={1}
                value={yearFilter}
                onValueChange={(value) => setYearFilter(value as [number])}
              />
            </div>
            <div className="lg:col-span-2">
              <label className="block text-sm font-medium mb-2">Cilindrada Máx: {engineSizeFilter[0]}cc</label>
              <Slider
                min={minEngine}
                max={maxEngine}
                step={50}
                value={engineSizeFilter}
                onValueChange={(value) => setEngineSizeFilter(value as [number])}
              />
            </div>
          </div>
        </div>

        {filteredBikes.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-24">
            {filteredBikes.map((bike) => (
              <BikeCard key={bike.id} bike={bike} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <h2 className="text-2xl font-semibold mb-2">No se encontraron resultados</h2>
            <p className="text-muted-foreground">Intenta ajustar tus filtros de búsqueda o espera a que carguen los datos.</p>
          </div>
        )}
      </div>
      <CompareBar />
    </>
  )
}


export function BikeSearchAndList({ bikes }: BikeSearchAndListProps) {
  return (
    <CompareProvider>
      <BikeList bikes={bikes} />
    </CompareProvider>
  )
}
