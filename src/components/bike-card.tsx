"use client";

import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Motorcycle } from "@/lib/types";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useCompare } from "@/context/compare-context";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "./ui/label";

interface BikeCardProps {
  bike: Motorcycle;
}

export function BikeCard({ bike }: BikeCardProps) {
  const { compareList, addToCompare, removeFromCompare } = useCompare();
  const isChecked = compareList.includes(bike.id);

  const firstImage = PlaceHolderImages.find((img) => img.id === bike.image_ids[0]);

  const handleCheckedChange = (checked: boolean | 'indeterminate') => {
    if (checked) {
      addToCompare(bike.id);
    } else {
      removeFromCompare(bike.id);
    }
  };

  return (
    <Card className="group relative w-full overflow-hidden transition-shadow duration-300 hover:shadow-lg hover:shadow-primary/20">
      <div className="absolute top-2 right-2 z-10 bg-background/70 rounded-md p-1 backdrop-blur-sm">
        <div className="flex items-center space-x-2">
            <Checkbox id={`compare-${bike.id}`} 
                checked={isChecked} 
                onCheckedChange={handleCheckedChange}
            />
            <Label htmlFor={`compare-${bike.id}`} className="text-xs">Comparar</Label>
        </div>
      </div>
      <Link href={`/bikes/${bike.id}`}>
        <div className="overflow-hidden">
          {firstImage && (
            <Image
              src={firstImage.imageUrl}
              alt={bike.model}
              width={400}
              height={300}
              className="h-48 w-full object-cover transition-transform duration-300 group-hover:scale-105"
              data-ai-hint={firstImage.imageHint}
            />
          )}
        </div>
        <CardHeader>
          <CardTitle className="font-headline tracking-tight">{bike.model}</CardTitle>
          <p className="text-sm text-muted-foreground">{bike.make}</p>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary">{bike.type}</Badge>
            <Badge variant="secondary">{bike.engine_size}cc</Badge>
            <Badge variant="secondary">{bike.year}</Badge>
          </div>
        </CardContent>
      </Link>
    </Card>
  );
}
