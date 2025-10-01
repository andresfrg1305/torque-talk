import type { Motorcycle } from '@/lib/types';
import { db } from '@/lib/firebase';
import { collection, getDocs } from 'firebase/firestore';

// This cache is a simple in-memory cache to avoid fetching from Firestore on every request.
// For a production application, you might want to use a more robust caching strategy.
let motorcycleCache: Motorcycle[] | null = null;

export async function getMotorcycles(): Promise<Motorcycle[]> {
  if (motorcycleCache) {
    return motorcycleCache;
  }

  const motorcyclesCol = collection(db, 'motorcycles');
  const motorcycleSnapshot = await getDocs(motorcyclesCol);
  const motorcycleList = motorcycleSnapshot.docs.map(doc => {
    const data = doc.data();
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
    } as Motorcycle;
  });

  motorcycleCache = motorcycleList;
  return motorcycleList;
}

export function invalidateMotorcycleCache() {
    motorcycleCache = null;
}
