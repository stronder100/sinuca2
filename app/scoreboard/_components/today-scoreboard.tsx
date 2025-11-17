
"use client";

import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { 
  Trophy, 
  Target,
  Clock,
  Calendar,
  Award,
  User
} from "lucide-react";

interface Player {
  id: string;
  name: string;
}

interface Match {
  id: string;
  winnerId: string;
  loserId: string;
  isGato: boolean;
  playedAt: string;
  winner: Player;
  loser: Player;
}

export default function TodayScoreboard() {
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTodayMatches();
  }, []);

  const fetchTodayMatches = async () => {
    try {
      const response = await fetch("/api/matches/today");
      if (response.ok) {
        const data = await response.json();
        setMatches(data || []);
      } else {
        toast.error("Erro ao carregar partidas de hoje");
      }
    } catch (error) {
      toast.error("Erro ao carregar partidas de hoje");
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getMatchStats = () => {
    if (!matches || matches.length === 0) {
      return {
        totalMatches: 0,
        gatoMatches: 0,
        topWinner: null,
        totalPlayers: 0,
      };
    }

    const gatoMatches = matches.filter(m => m.isGato).length;
    const winnerCounts: Record<string, { name: string; wins: number }> = {};
    const allPlayers = new Set<string>();

    matches.forEach(match => {
      allPlayers.add(match.winner.name);
      allPlayers.add(match.loser.name);
      
      if (!winnerCounts[match.winnerId]) {
        winnerCounts[match.winnerId] = {
          name: match.winner.name,
          wins: 0,
        };
      }
      winnerCounts[match.winnerId].wins++;
    });

    const topWinner = Object.values(winnerCounts).reduce((prev, current) => 
      (current.wins > prev.wins) ? current : prev, { name: '', wins: 0 }
    );

    return {
      totalMatches: matches.length,
      gatoMatches,
      topWinner: topWinner.wins > 0 ? topWinner : null,
      totalPlayers: allPlayers.size,
    };
  };

  const stats = getMatchStats();

  if (loading) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-green-200">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-600">Partidas</p>
                <p className="text-2xl font-bold text-green-800">{stats.totalMatches}</p>
              </div>
              <Trophy className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-yellow-200">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-yellow-600">Gatos</p>
                <p className="text-2xl font-bold text-yellow-800">{stats.gatoMatches}</p>
              </div>
              <Award className="h-8 w-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-blue-200">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-600">Jogadores</p>
                <p className="text-2xl font-bold text-blue-800">{stats.totalPlayers}</p>
              </div>
              <User className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-purple-200">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-purple-600">Destaque</p>
                <p className="text-sm font-bold text-purple-800">
                  {stats?.topWinner?.name || "Nenhum"}
                </p>
              </div>
              <Award className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Matches List */}
      <div className="space-y-3">
        <h3 className="text-lg font-semibold text-orange-800 flex items-center gap-2">
          <Calendar className="h-5 w-5" />
          Histórico de Partidas
        </h3>
        
        {(!matches || matches.length === 0) ? (
          <Card className="border-orange-200">
            <CardContent className="py-8 text-center">
              <Calendar className="h-12 w-12 text-orange-400 mx-auto mb-4" />
              <p className="text-orange-600">Nenhuma partida foi jogada hoje ainda.</p>
              <p className="text-orange-500 text-sm">Registre a primeira partida para ver o histórico!</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-3">
            {matches.map((match, index) => (
              <Card key={match.id} className="border-orange-200 hover:shadow-md transition-shadow">
                <CardContent className="py-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-6">
                      <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center text-sm font-bold text-orange-600">
                        {index + 1}
                      </div>
                      
                      <div className="flex items-center gap-4">
                        {/* Winner */}
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                            <Trophy className="h-4 w-4 text-white" />
                          </div>
                          <span className="font-semibold text-green-800">
                            {match?.winner?.name}
                          </span>
                        </div>

                        <span className="text-gray-400 font-bold">VS</span>

                        {/* Loser */}
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 bg-gray-400 rounded-full flex items-center justify-center">
                            <Target className="h-4 w-4 text-white" />
                          </div>
                          <span className="font-medium text-gray-600">
                            {match?.loser?.name}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      {match.isGato && (
                        <Badge className="bg-yellow-500 text-white">
                          Gato
                        </Badge>
                      )}
                      <div className="flex items-center gap-1 text-orange-600">
                        <Clock className="h-4 w-4" />
                        <span className="text-sm font-medium">
                          {formatTime(match.playedAt)}
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
