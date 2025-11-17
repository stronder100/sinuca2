
import { Suspense } from "react";
import TodayScoreboard from "./_components/today-scoreboard";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar } from "lucide-react";

export const dynamic = "force-dynamic";

export default function ScoreboardPage() {
  const today = new Date();
  const todayFormatted = today.toLocaleDateString('pt-BR', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="space-y-6">
      <div className="text-center">
        <div className="flex justify-center mb-4">
          <div className="p-3 bg-orange-600 rounded-full">
            <Calendar className="h-8 w-8 text-white" />
          </div>
        </div>
        <h1 className="text-3xl font-bold text-green-800 mb-2">
          Placar do Dia
        </h1>
        <p className="text-green-600 max-w-2xl mx-auto mb-2">
          Veja todas as partidas jogadas hoje e seus resultados.
        </p>
        <p className="text-lg font-medium text-orange-600 capitalize">
          {todayFormatted}
        </p>
      </div>

      <Card className="border-green-200">
        <CardHeader>
          <CardTitle className="text-green-800">Partidas de Hoje</CardTitle>
          <CardDescription>
            Histórico completo das partidas jogadas no dia atual
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Suspense fallback={
            <div className="flex items-center justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-600"></div>
            </div>
          }>
            <TodayScoreboard />
          </Suspense>
        </CardContent>
      </Card>
    </div>
  );
}
