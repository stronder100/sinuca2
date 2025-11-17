
"use client";

import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { 
  Trophy, 
  Medal,
  Award,
  Crown,
  User,
  BarChart3
} from "lucide-react";

interface Player {
  id: string;
  name: string;
}

interface RankingEntry {
  player: Player;
  victories: number;
}

export default function MonthlyRanking() {
  const [ranking, setRanking] = useState<RankingEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRanking();
  }, []);

  const fetchRanking = async () => {
    try {
      const response = await fetch("/api/matches/ranking");
      if (response.ok) {
        const data = await response.json();
        setRanking(data || []);
      } else {
        toast.error("Erro ao carregar ranking");
      }
    } catch (error) {
      toast.error("Erro ao carregar ranking");
    } finally {
      setLoading(false);
    }
  };

  const getRankIcon = (position: number) => {
    switch (position) {
      case 1:
        return <Crown className="h-6 w-6 text-yellow-500" />;
      case 2:
        return <Medal className="h-6 w-6 text-gray-400" />;
      case 3:
        return <Award className="h-6 w-6 text-amber-600" />;
      default:
        return <Trophy className="h-5 w-5 text-gray-500" />;
    }
  };

  const getRankBadgeColor = (position: number) => {
    switch (position) {
      case 1:
        return "bg-gradient-to-r from-yellow-400 to-yellow-600 text-white";
      case 2:
        return "bg-gradient-to-r from-gray-400 to-gray-600 text-white";
      case 3:
        return "bg-gradient-to-r from-amber-400 to-amber-600 text-white";
      default:
        return "bg-green-100 text-green-700";
    }
  };

  const getRankCardStyle = (position: number) => {
    switch (position) {
      case 1:
        return "border-yellow-300 bg-gradient-to-r from-yellow-50 to-amber-50 shadow-lg";
      case 2:
        return "border-gray-300 bg-gradient-to-r from-gray-50 to-slate-50 shadow-md";
      case 3:
        return "border-amber-300 bg-gradient-to-r from-amber-50 to-orange-50 shadow-md";
      default:
        return "border-green-200 hover:shadow-md transition-shadow";
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Top 3 Highlight */}
      {ranking.length > 0 && (
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          {ranking.slice(0, 3).map((entry, index) => {
            const position = index + 1;
            return (
              <Card key={entry?.player?.id} className={`${getRankCardStyle(position)} transform hover:scale-105 transition-transform`}>
                <CardContent className="pt-6 pb-4">
                  <div className="text-center">
                    <div className="flex justify-center mb-3">
                      <div className={`w-16 h-16 rounded-full flex items-center justify-center ${
                        position === 1 ? 'bg-yellow-100' : 
                        position === 2 ? 'bg-gray-100' : 
                        'bg-amber-100'
                      }`}>
                        {getRankIcon(position)}
                      </div>
                    </div>
                    <h3 className="font-bold text-lg text-green-800 mb-2">
                      {entry?.player?.name}
                    </h3>
                    <div className="space-y-2">
                      <Badge className={getRankBadgeColor(position)}>
                        {position === 1 ? "🥇 1º Lugar" : 
                         position === 2 ? "🥈 2º Lugar" : 
                         "🥉 3º Lugar"}
                      </Badge>
                      <p className="text-2xl font-bold text-green-600">
                        {entry?.victories} vitória{entry?.victories !== 1 ? 's' : ''}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {/* Complete Ranking */}
      <div className="space-y-3">
        <h3 className="text-lg font-semibold text-red-800 flex items-center gap-2">
          <BarChart3 className="h-5 w-5" />
          Ranking Completo
        </h3>
        
        {(!ranking || ranking.length === 0) ? (
          <Card className="border-red-200">
            <CardContent className="py-8 text-center">
              <BarChart3 className="h-12 w-12 text-red-400 mx-auto mb-4" />
              <p className="text-red-600">Nenhuma partida foi jogada este mês ainda.</p>
              <p className="text-red-500 text-sm">O ranking será atualizado após as primeiras partidas!</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-2">
            {ranking.map((entry, index) => {
              const position = index + 1;
              return (
                <Card key={entry?.player?.id} className={getRankCardStyle(position)}>
                  <CardContent className="py-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold ${
                          position <= 3 
                            ? position === 1 ? 'bg-yellow-200 text-yellow-800' :
                              position === 2 ? 'bg-gray-200 text-gray-800' :
                              'bg-amber-200 text-amber-800'
                            : 'bg-green-100 text-green-600'
                        }`}>
                          {position <= 3 ? getRankIcon(position) : position}
                        </div>
                        
                        <div>
                          <h4 className="font-semibold text-green-800 text-lg">
                            {entry?.player?.name}
                          </h4>
                          <p className="text-green-600">
                            {entry?.victories} vitória{entry?.victories !== 1 ? 's' : ''} neste mês
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        {position <= 3 && (
                          <Badge className={getRankBadgeColor(position)}>
                            Top {position}
                          </Badge>
                        )}
                        <div className="text-right">
                          <div className="text-2xl font-bold text-green-600">
                            {entry?.victories}
                          </div>
                          <div className="text-sm text-green-500">
                            vitórias
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>

      {/* Ranking Info */}
      {ranking.length > 0 && (
        <Card className="border-blue-200 bg-blue-50">
          <CardContent className="py-4">
            <p className="text-blue-800 text-sm text-center">
              <BarChart3 className="h-4 w-4 inline mr-1" />
              Ranking atualizado em tempo real baseado nas vitórias do mês atual.
              {ranking.length === 1 && " Apenas um jogador com vitórias registradas."}
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
