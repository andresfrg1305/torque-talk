'use client';

import { useState } from 'react';
import { seedDatabase } from '@/actions/seed-database';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, CheckCircle, AlertTriangle } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function AdminPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<{ success: boolean; message: string } | null>(null);
  const router = useRouter();

  const handleSeed = async () => {
    setIsLoading(true);
    setResult(null);
    const response = await seedDatabase();
    setResult(response);
    setIsLoading(false);

    if (response.success) {
        setTimeout(() => {
            router.push('/bikes');
        }, 2000);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 flex items-center justify-center min-h-[calc(100vh-150px)]">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <CardTitle>Panel de Administración</CardTitle>
          <CardDescription>
            Usa estas herramientas para configurar tu aplicación.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="p-4 border rounded-lg flex items-center justify-between">
              <div>
                <h3 className="font-semibold">Poblar Base de Datos</h3>
                <p className="text-sm text-muted-foreground">
                  Añade los datos iniciales de las motocicletas a Firestore.
                </p>
              </div>
              <Button onClick={handleSeed} disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Poblar Datos
              </Button>
            </div>
            {result && (
              <div className={`mt-4 p-4 rounded-md text-sm ${result.success ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-200' : 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-200'} flex items-start gap-3`}>
                {result.success ? <CheckCircle className="h-5 w-5" /> : <AlertTriangle className="h-5 w-5" />}
                <div className="flex-1">
                    <p className="font-semibold">{result.success ? "Éxito" : "Operación Fallida"}</p>
                    <p>{result.message}</p>
                    {result.success && <p className="mt-2 text-xs">Serás redirigido a la página de motos...</p>}
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
