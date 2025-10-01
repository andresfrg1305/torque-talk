'use server';

import { db } from '@/lib/firebase';
import { motorcyclesSeedData } from '@/lib/seed-data';
import { collection, writeBatch, getDocs, query, limit, doc } from 'firebase/firestore';
import { invalidateMotorcycleCache } from '@/lib/motorcycles';

export async function seedDatabase() {
  try {
    const motorcyclesCollection = collection(db, 'motorcycles');

    // Comprobar si la colección ya tiene datos
    const snapshot = await getDocs(query(motorcyclesCollection, limit(1)));
    if (!snapshot.empty) {
      console.log('La base de datos ya contiene datos. No se realizará la siembra.');
      return { success: false, message: 'La base de datos ya tiene motocicletas.' };
    }

    const batch = writeBatch(db);

    motorcyclesSeedData.forEach((bike) => {
      // Firestore generará un ID de documento automáticamente
      const docRef = doc(collection(db, 'motorcycles')); 
      batch.set(docRef, bike);
    });

    await batch.commit();
    
    // Invalidar el caché después de poblar la base de datos
    invalidateMotorcycleCache();
    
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
