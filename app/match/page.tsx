
import { Suspense } from "react";
import MatchRegistration from "./_components/match-registration";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Trophy } from "lucide-react";

export const dynamic = "force-dynamic";

export default function MatchPage() {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <div className="flex justify-center mb-4">
          <div className="p-3 bg-green-600 rounded-full">
            <Trophy className="h-8 w-8 text-white" />
          </div>
        </div>
        <h1 className="text-3xl font-bold text-green-800 mb-2">
          Registrar Partida
        </h1>
        <p className="text-green-600 max-w-2xl mx-auto">
          Registre o resultado de uma partida. O perdedor será automaticamente 
          movido para o final da fila, e o vencedor permanece na mesa.
        </p>
      </div>

      <Card className="border-green-200">
        <CardHeader>
          <CardTitle className="text-green-800">Nova Partida</CardTitle>
          <CardDescription>
            Selecione o vencedor e o perdedor da partida. Marque "Gato" se o vencedor ganhou sem o adversário marcar nenhuma bola.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Suspense fallback={
            <div className="flex items-center justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
            </div>
          }>
            <MatchRegistration />
          </Suspense>
        </CardContent>
      </Card>
    </div>
  );
}
