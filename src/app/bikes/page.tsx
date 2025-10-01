import { motorcycles } from "@/lib/motorcycles";
import { BikeSearchAndList } from "@/components/bike-search-and-list";

export const metadata = {
  title: "Explore Bikes | Torque Talk",
  description: "Search, filter, and compare motorcycle models.",
};

export default function BikesPage() {
  const allBikes = motorcycles;

  return (
    <div>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold font-headline mb-2">Explore All Models</h1>
        <p className="text-lg text-muted-foreground">Find your next ride from our curated collection.</p>
      </div>
      <BikeSearchAndList bikes={allBikes} />
    </div>
  );
}
