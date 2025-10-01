import { RecommendationForm } from "@/components/recommendation-form";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === "hero");

  return (
    <div className="flex flex-col min-h-screen">
      <section className="relative w-full h-[60vh] md:h-[70vh]">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt="A winding road"
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
        <div className="relative container mx-auto flex flex-col items-center justify-end h-full pb-16 md:pb-24 text-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter mb-4 font-headline text-foreground">
            Your Next Ride Awaits
          </h1>
          <p className="max-w-3xl text-lg md:text-xl text-muted-foreground mb-8">
            Discover the perfect motorcycle with AI-driven recommendations, detailed specs, and side-by-side comparisons.
          </p>
          <div className="flex gap-4">
            <Button asChild size="lg">
              <Link href="/bikes">Explore Models</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="#recommend">Get Recommendation</a>
            </Button>
          </div>
        </div>
      </section>

      <section id="recommend" className="w-full py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <RecommendationForm />
        </div>
      </section>
    </div>
  );
}
