import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getMotorcycles } from "@/lib/motorcycles";
import { ComparisonTable } from "@/components/comparison-table";
import Loading from "./loading";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Comparar Motos | Torque Talk",
  description: "Compara dos modelos de motocicleta lado a lado.",
};

export default async function ComparePage({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const bike1Id = searchParams.bike1;
  const bike2Id = searchParams.bike2;

  if (typeof bike1Id !== 'string' || typeof bike2Id !== 'string') {
    return (
        <div className="container mx-auto px-4 py-16 text-center">
            <h1 className="text-3xl font-bold mb-4 font-headline">Comparación Inválida</h1>
            <p className="text-muted-foreground mb-6">Por favor, selecciona dos motos para comparar desde la página de motos.</p>
            <Button asChild>
                <Link href="/bikes">Volver a Motos</Link>
            </Button>
        </div>
    );
  }
  
  const motorcycles = await getMotorcycles();
  const bike1 = motorcycles.find((m) => m.id === bike1Id);
  const bike2 = motorcycles.find((m) => m.id === bike2Id);

  if (!bike1 || !bike2) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center mb-2 font-headline">Comparación de Modelos</h1>
      <p className="text-lg text-muted-foreground text-center mb-8">
        {bike1.model} vs. {bike2.model}
      </p>
      <Suspense fallback={<Loading />}>
        <ComparisonTable bike1={bike1} bike2={bike2} />
      </Suspense>
    </div>
  );
}
