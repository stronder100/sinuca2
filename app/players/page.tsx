
import { Suspense } from "react";
import PlayersManager from "./_components/players-manager";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Users } from "lucide-react";

export const dynamic = "force-dynamic";

export default function PlayersPage() {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <div className="flex justify-center mb-4">
          <div className="p-3 bg-purple-600 rounded-full">
            <Users className="h-8 w-8 text-white" />
          </div>
        </div>
        <h1 className="text-3xl font-bold text-green-800 mb-2">
          Gerenciar Jogadores
        </h1>
        <p className="text-green-600 max-w-2xl mx-auto">
          Cadastre novos jogadores e gerencie a lista de participantes do sistema de sinuca.
        </p>
      </div>

      <Card className="border-green-200">
        <CardHeader>
          <CardTitle className="text-green-800">Lista de Jogadores</CardTitle>
          <CardDescription>
            Adicione novos jogadores e veja estatísticas de vitórias e derrotas
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Suspense fallback={
            <div className="flex items-center justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
            </div>
          }>
            <PlayersManager />
          </Suspense>
        </CardContent>
      </Card>
    </div>
  );
}
