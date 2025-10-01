'use server';

import { db } from '@/lib/firebase';
import { motorcyclesSeedData } from '@/lib/seed-data';
import { collection, writeBatch, doc } from 'firebase/firestore';
import { revalidateTag } from 'next/cache';

export async function seedDatabase() {
  try {
    const batch = writeBatch(db);

    motorcyclesSeedData.forEach((bike) => {
      // Firestore will generate an automatic document ID
      const docRef = doc(collection(db, 'motorcycles')); 
      batch.set(docRef, bike);
    });

    await batch.commit();
    
    // Revalidate the cache for the 'motorcycles' tag
    revalidateTag('motorcycles');
    
    console.log('Base de datos poblada con éxito.');
    return { success: true, message: `${motorcyclesSeedData.length} motocicletas añadidas a la base de datos.` };
  } catch (error) {
    console.error('Error poblando la base de datos:', error);
    if (error instanceof Error) {
        return { success: false, message: `Error: ${error.message}` };
    }
    return { success: false, message: 'Ocurrió un error desconocido.' };
  }
}
