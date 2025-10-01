import { getMotorcycles } from "@/lib/motorcycles";
import { BikeSearchAndList } from "@/components/bike-search-and-list";

export const metadata = {
  title: "Explora Motocicletas | Torque Talk",
  description: "Busca, filtra y compara modelos de motocicletas.",
};

export default async function BikesPage() {
  const allBikes = await getMotorcycles();

  return (
    <div>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold font-headline mb-2">Explora Todos los Modelos</h1>
        <p className="text-lg text-muted-foreground">Encuentra tu próxima moto en nuestra colección seleccionada.</p>
      </div>
      <BikeSearchAndList bikes={allBikes} />
    </div>
  );
}
