import Image from "next/image";
import type { Motorcycle } from "@/lib/types";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Table, TableBody, TableCell, TableRow, TableHeader, TableHead } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

interface ComparisonTableProps {
  bike1: Motorcycle;
  bike2: Motorcycle;
}

function SpecRow({ label, value1, value2, highlight }: { label: string; value1: string | number | React.ReactNode; value2: string | number | React.ReactNode, highlight?: 'higher' | 'lower' }) {
    const num1 = typeof value1 === 'string' ? parseFloat(value1) : typeof value1 === 'number' ? value1 : NaN;
    const num2 = typeof value2 === 'string' ? parseFloat(value2) : typeof value2 === 'number' ? value2 : NaN;
    
    const isHighlightable = highlight && !isNaN(num1) && !isNaN(num2);
    const highlight1 = isHighlightable && (highlight === 'higher' ? num1 > num2 : num1 < num2);
    const highlight2 = isHighlightable && (highlight === 'higher' ? num2 > num1 : num2 < num1);

  return (
    <TableRow>
      <TableCell className="font-semibold text-muted-foreground">{label}</TableCell>
      <TableCell className={`text-center ${highlight1 ? 'text-primary font-bold' : ''}`}>{value1}</TableCell>
      <TableCell className={`text-center ${highlight2 ? 'text-primary font-bold' : ''}`}>{value2}</TableCell>
    </TableRow>
  );
}

export function ComparisonTable({ bike1, bike2 }: ComparisonTableProps) {
  const image1 = PlaceHolderImages.find((img) => img.id === bike1.image_ids[0]);
  const image2 = PlaceHolderImages.find((img) => img.id === bike2.image_ids[0]);

  return (
    <Table className="border rounded-lg">
      <TableHeader>
        <TableRow>
          <TableHead className="w-1/4">Característica</TableHead>
          <TableHead className="w-3/8 text-center">{bike1.make} {bike1.model}</TableHead>
          <TableHead className="w-3/8 text-center">{bike2.make} {bike2.model}</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell></TableCell>
          <TableCell className="p-2">
            {image1 && (
              <Image src={image1.imageUrl} alt={bike1.model} width={400} height={300} className="rounded-md mx-auto" data-ai-hint={image1.imageHint} />
            )}
          </TableCell>
          <TableCell className="p-2">
            {image2 && (
              <Image src={image2.imageUrl} alt={bike2.model} width={400} height={300} className="rounded-md mx-auto" data-ai-hint={image2.imageHint}/>
            )}
          </TableCell>
        </TableRow>
        <SpecRow label="Marca" value1={bike1.make} value2={bike2.make} />
        <SpecRow label="Modelo" value1={bike1.model} value2={bike2.model} />
        <SpecRow label="Año" value1={bike1.year} value2={bike2.year} highlight="higher" />
        <SpecRow label="Tipo" value1={<Badge variant="outline">{bike1.type}</Badge>} value2={<Badge variant="outline">{bike2.type}</Badge>} />
        <TableRow><TableCell colSpan={3} className="font-bold text-lg bg-secondary/50 font-headline">Motor</TableCell></TableRow>
        <SpecRow label="Cilindrada (cc)" value1={bike1.engine_size} value2={bike2.engine_size} highlight="higher" />
        <SpecRow label="Potencia (HP)" value1={bike1.specs.power_hp} value2={bike2.specs.power_hp} highlight="higher" />
        <SpecRow label="Par Motor (Nm)" value1={bike1.specs.torque_nm} value2={bike2.specs.torque_nm} highlight="higher" />
        <TableRow><TableCell colSpan={3} className="font-bold text-lg bg-secondary/50 font-headline">Dimensiones</TableCell></TableRow>
        <SpecRow label="Peso (húmedo, kg)" value1={bike1.specs.weight_kg} value2={bike2.specs.weight_kg} highlight="lower" />
        <SpecRow label="Altura del Asiento (mm)" value1={bike1.specs.seat_height_mm} value2={bike2.specs.seat_height_mm} highlight="lower" />
      </TableBody>
    </Table>
  );
}
