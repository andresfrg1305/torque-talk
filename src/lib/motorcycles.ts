import type { Motorcycle } from '@/lib/types';
import { db } from '@/lib/firebase';
import { collection, getDocs, DocumentData } from 'firebase/firestore';
import { unstable_cache } from 'next/cache';

// Using Next.js's unstable_cache for server-side caching and revalidation.
// This is more reliable than a simple in-memory cache.
export const getMotorcycles = unstable_cache(
  async (): Promise<Motorcycle[]> => {
    console.log('Fetching motorcycles from Firestore...');
    const motorcyclesCol = collection(db, 'motorcycles');
    const motorcycleSnapshot = await getDocs(motorcyclesCol);
    const motorcycleList = motorcycleSnapshot.docs.map((doc): Motorcycle => {
      const data = doc.data() as DocumentData;
      return {
        id: doc.id,
        make: data.make,
        model: data.model,
        year: data.year,
        engine_size: data.engine_size,
        type: data.type,
        specs: data.specs,
        image_ids: data.image_ids,
        description: data.description,
      };
    });
    return motorcycleList;
  },
  ['motorcycles'], // Cache key
  {
    tags: ['motorcycles'], // Tag for revalidation
  }
);

export function invalidateMotorcycleCache() {
  // This function is kept for explicit cache invalidation if needed elsewhere,
  // but revalidateTag will be used in the seed action.
}
