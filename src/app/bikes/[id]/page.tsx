import { notFound } from "next/navigation";
import Image from "next/image";
import { getMotorcycles } from "@/lib/motorcycles";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Separator } from "@/components/ui/separator";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import { Flame, Gauge, Scaling, Weight } from "lucide-react";

export async function generateStaticParams() {
  const motorcycles = await getMotorcycles();
  return motorcycles.map((bike) => ({
    id: bike.id,
  }));
}

export async function generateMetadata({ params }: { params: { id: string } }) {
  const motorcycles = await getMotorcycles();
  const bike = motorcycles.find((m) => m.id === params.id);

  if (!bike) {
    return {
      title: "No encontrado",
    };
  }

  return {
    title: `${bike.make} ${bike.model} | Torque Talk`,
    description: `Detalles y especificaciones de la ${bike.year} ${bike.make} ${bike.model}.`,
  };
}

const specIcons = {
    power_hp: <Flame className="h-5 w-5 text-primary" />,
    torque_nm: <Gauge className="h-5 w-5 text-primary" />,
    weight_kg: <Weight className="h-5 w-5 text-primary" />,
    seat_height_mm: <Scaling className="h-5 w-5 text-primary" />,
};

export default async function BikeDetailPage({ params }: { params: { id: string } }) {
  const motorcycles = await getMotorcycles();
  const bike = motorcycles.find((m) => m.id === params.id);

  if (!bike) {
    notFound();
  }

  const bikeImages = bike.image_ids
    .map((id) => PlaceHolderImages.find((img) => img.id === id))
    .filter(Boolean);

  const specItems = [
    { label: "Potencia", value: `${bike.specs.power_hp} HP`, icon: specIcons.power_hp },
    { label: "Par motor", value: `${bike.specs.torque_nm} Nm`, icon: specIcons.torque_nm },
    { label: "Peso (húmedo)", value: `${bike.specs.weight_kg} kg`, icon: specIcons.weight_kg },
    { label: "Altura del asiento", value: `${bike.specs.seat_height_mm} mm`, icon: specIcons.seat_height_mm },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <div className="lg:col-span-3">
          <Carousel className="w-full">
            <CarouselContent>
              {bikeImages.map((image, index) => (
                image && <CarouselItem key={index}>
                  <Card className="overflow-hidden">
                    <Image
                      src={image.imageUrl}
                      alt={`Imagen ${index + 1} de ${bike.make} ${bike.model}`}
                      width={800}
                      height={600}
                      className="w-full h-auto object-cover aspect-[4/3]"
                      priority={index === 0}
                      data-ai-hint={image.imageHint}
                    />
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden sm:flex" />
            <CarouselNext className="hidden sm:flex" />
          </Carousel>
        </div>
        <div className="lg:col-span-2">
          <div className="sticky top-20">
            <Badge variant="secondary" className="mb-2">{bike.type}</Badge>
            <h1 className="text-4xl font-bold font-headline">{bike.make} {bike.model}</h1>
            <p className="text-xl text-muted-foreground mb-4">{bike.year}</p>
            <p className="text-foreground/80 mb-6">{bike.description}</p>
            
            <Separator className="my-6" />

            <h2 className="text-2xl font-semibold font-headline mb-4">Especificaciones Clave</h2>
             <div className="grid grid-cols-2 gap-4">
                {specItems.map(item => (
                    <div key={item.label} className="flex items-center gap-3 rounded-lg border bg-card p-3">
                        {item.icon}
                        <div>
                            <p className="text-sm text-muted-foreground">{item.label}</p>
                            <p className="font-semibold">{item.value}</p>
                        </div>
                    </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
