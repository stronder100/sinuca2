
"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import { 
  Trophy, 
  Target,
  User,
  Crown,
  Award,
  Users,
  Clock
} from "lucide-react";

interface Player {
  id: string;
  name: string;
}

interface QueueEntry {
  id: string;
  playerId: string;
  position: number;
  player: Player;
}

export default function MatchRegistration() {
  const [players, setPlayers] = useState<Player[]>([]);
  const [queue, setQueue] = useState<QueueEntry[]>([]);
  const [winnerId, setWinnerId] = useState<string>("");
  const [loserId, setLoserId] = useState<string>("");
  const [isGato, setIsGato] = useState<boolean>(false);
  const [loading, setLoading] = useState(true);
  const [registering, setRegistering] = useState(false);

  useEffect(() => {
    fetchPlayers();
    fetchQueue();
  }, []);

  const fetchPlayers = async () => {
    try {
      const response = await fetch("/api/players");
      if (response.ok) {
        const data = await response.json();
        setPlayers(data || []);
      }
    } catch (error) {
      console.error("Erro ao carregar jogadores:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchQueue = async () => {
    try {
      const response = await fetch("/api/queue");
      if (response.ok) {
        const data = await response.json();
        setQueue(data || []);
      }
    } catch (error) {
      console.error("Erro ao carregar fila:", error);
    }
  };

  const registerMatch = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!winnerId || !loserId) {
      toast.error("Selecione o vencedor e o perdedor");
      return;
    }

    if (winnerId === loserId) {
      toast.error("Vencedor e perdedor devem ser jogadores diferentes");
      return;
    }

    setRegistering(true);
    try {
      const response = await fetch("/api/matches", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          winnerId,
          loserId,
          isGato,
        }),
      });

      if (response.ok) {
        const match = await response.json();
        toast.success(
          `Partida registrada! ${match?.winner?.name} venceu ${match?.loser?.name}${
            isGato ? " (Gato)" : ""
          }`
        );
        
        // Reset form
        setWinnerId("");
        setLoserId("");
        setIsGato(false);
        
        // Refresh queue
        fetchQueue();
      } else {
        const error = await response.json();
        toast.error(error?.error || "Erro ao registrar partida");
      }
    } catch (error) {
      toast.error("Erro ao registrar partida");
    } finally {
      setRegistering(false);
    }
  };

  const quickMatchFromQueue = () => {
    if (queue.length >= 2) {
      setWinnerId("");
      setLoserId("");
      // Don't auto-select, let user choose
      toast.info("Selecione quem venceu entre os dois primeiros da fila");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
      </div>
    );
  }

  const topTwoPlayers = queue?.slice(0, 2) || [];

  return (
    <div className="space-y-6">
      {/* Quick Match from Queue */}
      {topTwoPlayers.length >= 2 && (
        <Card className="border-yellow-300 bg-yellow-50">
          <CardHeader>
            <CardTitle className="text-yellow-800 flex items-center gap-2">
              <Crown className="h-5 w-5" />
              Partida Atual
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center gap-8 mb-4">
              <div className="text-center">
                <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-2">
                  <User className="h-8 w-8 text-white" />
                </div>
                <h3 className="font-semibold text-yellow-800">{topTwoPlayers[0]?.player?.name}</h3>
                <Badge className="bg-yellow-200 text-yellow-800">Jogador 1</Badge>
              </div>
              <div className="text-2xl font-bold text-yellow-600">VS</div>
              <div className="text-center">
                <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-2">
                  <User className="h-8 w-8 text-white" />
                </div>
                <h3 className="font-semibold text-yellow-800">{topTwoPlayers[1]?.player?.name}</h3>
                <Badge className="bg-yellow-200 text-yellow-800">Jogador 2</Badge>
              </div>
            </div>
            <Button
              onClick={quickMatchFromQueue}
              className="w-full bg-yellow-600 hover:bg-yellow-700"
            >
              <Trophy className="h-4 w-4 mr-2" />
              Registrar resultado desta partida
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Match Registration Form */}
      <Card className="border-green-200">
        <CardHeader>
          <CardTitle className="text-green-800 flex items-center gap-2">
            <Trophy className="h-5 w-5" />
            Registrar Resultado
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={registerMatch} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Winner Selection */}
              <div className="space-y-3">
                <label className="text-sm font-medium text-green-800 flex items-center gap-2">
                  <Award className="h-4 w-4" />
                  Vencedor
                </label>
                <Select value={winnerId} onValueChange={setWinnerId}>
                  <SelectTrigger className="border-green-300 focus:border-green-500">
                    <SelectValue placeholder="Selecione o vencedor" />
                  </SelectTrigger>
                  <SelectContent>
                    {players?.map((player) => (
                      <SelectItem key={player.id} value={player.id}>
                        <div className="flex items-center gap-2">
                          <Trophy className="h-4 w-4 text-green-600" />
                          {player.name}
                          {topTwoPlayers.some(p => p.playerId === player.id) && (
                            <Badge variant="secondary" className="ml-2 bg-yellow-200 text-yellow-800">
                              Na mesa
                            </Badge>
                          )}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Loser Selection */}
              <div className="space-y-3">
                <label className="text-sm font-medium text-green-800 flex items-center gap-2">
                  <Target className="h-4 w-4" />
                  Perdedor
                </label>
                <Select value={loserId} onValueChange={setLoserId}>
                  <SelectTrigger className="border-green-300 focus:border-green-500">
                    <SelectValue placeholder="Selecione o perdedor" />
                  </SelectTrigger>
                  <SelectContent>
                    {players?.filter(p => p.id !== winnerId)?.map((player) => (
                      <SelectItem key={player.id} value={player.id}>
                        <div className="flex items-center gap-2">
                          <Target className="h-4 w-4 text-gray-600" />
                          {player.name}
                          {topTwoPlayers.some(p => p.playerId === player.id) && (
                            <Badge variant="secondary" className="ml-2 bg-yellow-200 text-yellow-800">
                              Na mesa
                            </Badge>
                          )}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Gato Checkbox */}
            <div className="flex items-center space-x-2 p-4 bg-green-50 rounded-lg border border-green-200">
              <Checkbox
                id="gato"
                checked={isGato}
                onCheckedChange={(checked) => setIsGato(checked as boolean)}
              />
              <label
                htmlFor="gato"
                className="text-sm font-medium text-green-800 cursor-pointer"
              >
                Foi "Gato" (vencedor ganhou sem o adversário marcar nenhuma bola)
              </label>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={registering || !winnerId || !loserId || winnerId === loserId}
              className="w-full bg-green-600 hover:bg-green-700"
            >
              {registering ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Registrando...
                </>
              ) : (
                <>
                  <Trophy className="h-4 w-4 mr-2" />
                  Registrar Partida
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Current Queue Preview */}
      {queue.length > 0 && (
        <Card className="border-blue-200">
          <CardHeader>
            <CardTitle className="text-blue-800 flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Fila Atual
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {queue.map((entry, index) => (
                <Badge
                  key={entry.id}
                  variant={index < 2 ? "default" : "secondary"}
                  className={
                    index < 2
                      ? "bg-yellow-500 text-white"
                      : "bg-blue-100 text-blue-700"
                  }
                >
                  {index + 1}. {entry?.player?.name}
                </Badge>
              ))}
            </div>
            <p className="text-sm text-blue-600 mt-2">
              Após registrar a partida, o perdedor vai para o final da fila automaticamente.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
