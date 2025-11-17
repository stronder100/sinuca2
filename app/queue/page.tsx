
import { Suspense } from "react";
import QueueManager from "./_components/queue-manager";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock } from "lucide-react";

export const dynamic = "force-dynamic";

export default function QueuePage() {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <div className="flex justify-center mb-4">
          <div className="p-3 bg-blue-600 rounded-full">
            <Clock className="h-8 w-8 text-white" />
          </div>
        </div>
        <h1 className="text-3xl font-bold text-green-800 mb-2">
          Fila de Jogadores
        </h1>
        <p className="text-green-600 max-w-2xl mx-auto">
          Gerencie a fila de espera dos jogadores. O vencedor permanece na mesa, 
          o perdedor vai para o final da fila automaticamente.
        </p>
      </div>

      <Card className="border-green-200">
        <CardHeader>
          <CardTitle className="text-green-800">Fila Atual</CardTitle>
          <CardDescription>
            Os primeiros dois jogadores da fila jogam na próxima partida
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Suspense fallback={
            <div className="flex items-center justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
          }>
            <QueueManager />
          </Suspense>
        </CardContent>
      </Card>
    </div>
  );
}
