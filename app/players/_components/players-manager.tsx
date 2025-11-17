
"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { 
  Plus, 
  Trash2, 
  Trophy, 
  Target,
  User
} from "lucide-react";

interface Player {
  id: string;
  name: string;
  createdAt: string;
  _count: {
    wonMatches: number;
    lostMatches: number;
  };
}

export default function PlayersManager() {
  const [players, setPlayers] = useState<Player[]>([]);
  const [newPlayerName, setNewPlayerName] = useState("");
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    fetchPlayers();
  }, []);

  const fetchPlayers = async () => {
    try {
      const response = await fetch("/api/players");
      if (response.ok) {
        const data = await response.json();
        setPlayers(data || []);
      } else {
        toast.error("Erro ao carregar jogadores");
      }
    } catch (error) {
      toast.error("Erro ao carregar jogadores");
    } finally {
      setLoading(false);
    }
  };

  const addPlayer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPlayerName?.trim()) {
      toast.error("Nome do jogador é obrigatório");
      return;
    }

    setAdding(true);
    try {
      const response = await fetch("/api/players", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name: newPlayerName.trim() }),
      });

      if (response.ok) {
        const newPlayer = await response.json();
        setPlayers([...players, { ...newPlayer, _count: { wonMatches: 0, lostMatches: 0 } }]);
        setNewPlayerName("");
        toast.success("Jogador adicionado com sucesso!");
      } else {
        const error = await response.json();
        toast.error(error?.error || "Erro ao adicionar jogador");
      }
    } catch (error) {
      toast.error("Erro ao adicionar jogador");
    } finally {
      setAdding(false);
    }
  };

  const removePlayer = async (playerId: string) => {
    if (!confirm("Tem certeza que deseja remover este jogador?")) {
      return;
    }

    try {
      const response = await fetch(`/api/players/${playerId}`, {
        method: "DELETE",
      });

      if (response.ok) {
        setPlayers(players.filter((p) => p.id !== playerId));
        toast.success("Jogador removido com sucesso!");
      } else {
        toast.error("Erro ao remover jogador");
      }
    } catch (error) {
      toast.error("Erro ao remover jogador");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Add Player Form */}
      <Card className="border-green-200">
        <CardHeader>
          <CardTitle className="text-green-800 flex items-center gap-2">
            <Plus className="h-5 w-5" />
            Adicionar Jogador
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={addPlayer} className="flex gap-3">
            <Input
              type="text"
              placeholder="Nome do jogador"
              value={newPlayerName}
              onChange={(e) => setNewPlayerName(e.target.value)}
              className="flex-1 border-green-300 focus:border-green-500"
              disabled={adding}
            />
            <Button
              type="submit"
              disabled={adding || !newPlayerName?.trim()}
              className="bg-green-600 hover:bg-green-700"
            >
              {adding ? (
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
              ) : (
                "Adicionar"
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Players List */}
      <div className="space-y-3">
        <h3 className="text-lg font-semibold text-green-800">
          Jogadores Cadastrados ({players?.length || 0})
        </h3>
        
        {(!players || players.length === 0) ? (
          <Card className="border-green-200">
            <CardContent className="py-8 text-center">
              <User className="h-12 w-12 text-green-400 mx-auto mb-4" />
              <p className="text-green-600">Nenhum jogador cadastrado ainda.</p>
              <p className="text-green-500 text-sm">Adicione o primeiro jogador para começar!</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-3">
            {players.map((player) => (
              <Card key={player.id} className="border-green-200 hover:shadow-md transition-shadow">
                <CardContent className="py-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                        <User className="h-5 w-5 text-green-600" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-green-800">{player?.name}</h4>
                        <div className="flex items-center gap-4 text-sm text-green-600">
                          <div className="flex items-center gap-1">
                            <Trophy className="h-4 w-4" />
                            <span>{player?._count?.wonMatches || 0} vitórias</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Target className="h-4 w-4" />
                            <span>{player?._count?.lostMatches || 0} derrotas</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <div className="flex gap-2">
                        <Badge variant="secondary" className="bg-green-100 text-green-700">
                          {((player?._count?.wonMatches || 0) + (player?._count?.lostMatches || 0)) === 0 
                            ? "Novo" 
                            : `${player?._count?.wonMatches || 0}V-${player?._count?.lostMatches || 0}D`
                          }
                        </Badge>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => removePlayer(player.id)}
                        className="text-red-600 border-red-300 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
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
