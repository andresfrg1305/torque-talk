"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Loader2, Sparkles } from "lucide-react";
import { useState, useEffect } from "react";
import Link from "next/link";
import { recommendMotorcycles as recommendMotorcyclesFlow } from "@/ai/flows/ai-powered-recommendations";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Motorcycle } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { getMotorcycles } from "@/lib/motorcycles";

const formSchema = z.object({
  ridingStyle: z.string().min(1, { message: "Por favor selecciona un estilo de conducción." }),
  budget: z.coerce.number().min(1000, { message: "El presupuesto debe ser de al menos $1000." }),
  intendedUse: z.string().min(1, { message: "Por favor especifica el uso previsto." }),
});

type Recommendation = {
  id: string;
  make: string;
  model: string;
  imageUrl: string;
  imageHint: string;
}

export function RecommendationForm() {
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [motorcycles, setMotorcycles] = useState<Motorcycle[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    async function loadMotorcycles() {
      const bikes = await getMotorcycles();
      setMotorcycles(bikes);
    }
    loadMotorcycles();
  }, [])

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      ridingStyle: "",
      budget: 10000,
      intendedUse: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setRecommendations([]);

    try {
      const result = await recommendMotorcyclesFlow(values);
      const recommendedModels = result.recommendations.map(recString => {
        // AI might return "Make Model" or just "Model"
        const found = motorcycles.find(m => recString.includes(m.model));
        return found;
      }).filter((m): m is Motorcycle => m !== undefined);

      if (recommendedModels.length > 0) {
        const uniqueRecommendations = Array.from(new Set(recommendedModels.map(m => m.id)))
          .map(id => recommendedModels.find(m => m.id === id)!)
          .slice(0, 3); // Limit to 3 unique bikes

        const formattedRecs = uniqueRecommendations.map(bike => {
          const placeholder = PlaceHolderImages.find(img => img.id === bike.image_ids[0]);
          return {
            id: bike.id,
            make: bike.make,
            model: bike.model,
            imageUrl: placeholder?.imageUrl || "",
            imageHint: placeholder?.imageHint || "motorcycle",
          };
        });
        setRecommendations(formattedRecs);
      } else {
        toast({
          variant: "destructive",
          title: "No se encontraron recomendaciones",
          description: "Nuestra IA no pudo encontrar una coincidencia. Por favor, intenta con criterios diferentes.",
        });
      }
    } catch (error) {
      console.error("Error al obtener recomendaciones:", error);
      toast({
        variant: "destructive",
        title: "Ocurrió un error",
        description: "No se pudieron obtener las recomendaciones. Por favor, inténtalo de nuevo más tarde.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      <Card className="w-full max-w-2xl mx-auto backdrop-blur-sm bg-card/80">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-headline">
            <Sparkles className="text-primary w-6 h-6" />
            Encuentra tu Moto Perfecta
          </CardTitle>
          <p className="text-muted-foreground">
            Deja que nuestro asistente de IA te recomiende motocicletas según tus preferencias.
          </p>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <FormField
                  control={form.control}
                  name="ridingStyle"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Estilo de Conducción</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="ej., Deportiva, Cruiser" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="Sport">Deportiva</SelectItem>
                          <SelectItem value="Touring">Turismo</SelectItem>
                          <SelectItem value="Cruiser">Cruiser</SelectItem>
                          <SelectItem value="Adventure">Aventura</SelectItem>
                          <SelectItem value="Naked">Naked</SelectItem>
                          <SelectItem value="Off-road">Off-road</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="budget"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Presupuesto Máximo ($)</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="ej., 15000" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={form.control}
                name="intendedUse"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Uso Previsto</FormLabel>
                    <FormControl>
                      <Input placeholder="ej., Desplazamientos diarios, viajes de fin de semana" {...field} />
                    </FormControl>
                    <FormDescription>
                      ¿Cómo planeas usar tu motocicleta?
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading || motorcycles.length === 0} className="w-full md:w-auto">
                {isLoading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Sparkles className="mr-2 h-4 w-4" />
                )}
                Obtener Recomendaciones
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      {isLoading && (
         <div className="mt-8 text-center">
            <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
            <p className="mt-2 text-muted-foreground">Nuestra IA está calentando motores...</p>
         </div>
      )}

      {recommendations.length > 0 && (
        <div className="mt-12">
            <h2 className="text-3xl font-bold text-center mb-8 font-headline">Tus Recomendaciones con IA</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {recommendations.map(bike => (
                    <Link href={`/bikes/${bike.id}`} key={bike.id}>
                        <Card className="overflow-hidden h-full transition-all hover:scale-105 hover:shadow-lg hover:shadow-primary/20">
                            <Image 
                                src={bike.imageUrl}
                                alt={`${bike.make} ${bike.model}`}
                                width={400}
                                height={300}
                                className="w-full h-48 object-cover"
                                data-ai-hint={bike.imageHint}
                            />
                            <CardHeader>
                                <CardTitle className="font-headline">{bike.make} {bike.model}</CardTitle>
                            </CardHeader>
                        </Card>
                    </Link>
                ))}
            </div>
        </div>
      )}
    </>
  );
}
