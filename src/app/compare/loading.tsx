import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableHeader, TableHead, TableRow } from "@/components/ui/table";

export default function Loading() {
  return (
    <div className="container mx-auto px-4 py-8">
      <Skeleton className="h-10 w-1/2 mx-auto mb-2" />
      <Skeleton className="h-6 w-1/3 mx-auto mb-8" />
      
      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-1/4"><Skeleton className="h-6 w-24" /></TableHead>
              <TableHead className="w-3/8"><Skeleton className="h-6 w-3/4 mx-auto" /></TableHead>
              <TableHead className="w-3/8"><Skeleton className="h-6 w-3/4 mx-auto" /></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell></TableCell>
              <TableCell className="p-2"><Skeleton className="h-64 w-full" /></TableCell>
              <TableCell className="p-2"><Skeleton className="h-64 w-full" /></TableCell>
            </TableRow>
            {Array.from({ length: 6 }).map((_, i) => (
                <TableRow key={i}>
                    <TableCell><Skeleton className="h-6 w-1/2" /></TableCell>
                    <TableCell><Skeleton className="h-6 w-1/2 mx-auto" /></TableCell>
                    <TableCell><Skeleton className="h-6 w-1/2 mx-auto" /></TableCell>
                </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
