
import { Suspense } from "react";
import MonthlyRanking from "./_components/monthly-ranking";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3 } from "lucide-react";

export const dynamic = "force-dynamic";

export default function RankingPage() {
  const now = new Date();
  const monthName = now.toLocaleDateString('pt-BR', { 
    month: 'long', 
    year: 'numeric' 
  });

  return (
    <div className="space-y-6">
      <div className="text-center">
        <div className="flex justify-center mb-4">
          <div className="p-3 bg-red-600 rounded-full">
            <BarChart3 className="h-8 w-8 text-white" />
          </div>
        </div>
        <h1 className="text-3xl font-bold text-green-800 mb-2">
          Ranking Mensal
        </h1>
        <p className="text-green-600 max-w-2xl mx-auto mb-2">
          Classificação dos jogadores baseada no número de vitórias do mês atual.
        </p>
        <p className="text-lg font-medium text-red-600 capitalize">
          {monthName}
        </p>
      </div>

      <Card className="border-green-200">
        <CardHeader>
          <CardTitle className="text-green-800">Classificação por Vitórias</CardTitle>
          <CardDescription>
            Ranking dos jogadores com melhor desempenho no mês atual
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Suspense fallback={
            <div className="flex items-center justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-600"></div>
            </div>
          }>
            <MonthlyRanking />
          </Suspense>
        </CardContent>
      </Card>
    </div>
  );
}
