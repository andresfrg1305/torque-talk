import type { Motorcycle } from '@/lib/types';
import { db } from '@/lib/firebase';
import { collection, getDocs } from 'firebase/firestore';

export async function getMotorcycles(): Promise<Motorcycle[]> {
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
  return motorcycleList;
}
