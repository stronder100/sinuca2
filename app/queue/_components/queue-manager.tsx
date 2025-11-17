
"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { 
  Plus, 
  Trash2, 
  User,
  Clock,
  ArrowUp,
  ArrowDown,
  Crown,
  Users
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

export default function QueueManager() {
  const [queue, setQueue] = useState<QueueEntry[]>([]);
  const [players, setPlayers] = useState<Player[]>([]);
  const [selectedPlayer, setSelectedPlayer] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    fetchQueue();
    fetchPlayers();
  }, []);

  const fetchQueue = async () => {
    try {
      const response = await fetch("/api/queue");
      if (response.ok) {
        const data = await response.json();
        setQueue(data || []);
      } else {
        toast.error("Erro ao carregar fila");
      }
    } catch (error) {
      toast.error("Erro ao carregar fila");
    } finally {
      setLoading(false);
    }
  };

  const fetchPlayers = async () => {
    try {
      const response = await fetch("/api/players");
      if (response.ok) {
        const data = await response.json();
        setPlayers(data || []);
      }
    } catch (error) {
      console.error("Erro ao carregar jogadores:", error);
    }
  };

  const addToQueue = async () => {
    if (!selectedPlayer) {
      toast.error("Selecione um jogador");
      return;
    }

    setAdding(true);
    try {
      const response = await fetch("/api/queue", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ playerId: selectedPlayer }),
      });

      if (response.ok) {
        const newEntry = await response.json();
        setQueue([...queue, newEntry]);
        setSelectedPlayer("");
        toast.success("Jogador adicionado à fila!");
      } else {
        const error = await response.json();
        toast.error(error?.error || "Erro ao adicionar jogador à fila");
      }
    } catch (error) {
      toast.error("Erro ao adicionar jogador à fila");
    } finally {
      setAdding(false);
    }
  };

  const removeFromQueue = async (playerId: string) => {
    try {
      const response = await fetch(`/api/queue/${playerId}`, {
        method: "DELETE",
      });

      if (response.ok) {
        const updatedQueue = queue.filter((entry) => entry.playerId !== playerId);
        setQueue(updatedQueue);
        toast.success("Jogador removido da fila!");
      } else {
        toast.error("Erro ao remover jogador da fila");
      }
    } catch (error) {
      toast.error("Erro ao remover jogador da fila");
    }
  };

  const movePlayer = (playerId: string, direction: 'up' | 'down') => {
    const currentIndex = queue.findIndex((entry) => entry.playerId === playerId);
    if (currentIndex === -1) return;

    const newQueue = [...queue];
    const targetIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1;

    if (targetIndex < 0 || targetIndex >= newQueue.length) return;

    // Swap positions
    [newQueue[currentIndex], newQueue[targetIndex]] = [newQueue[targetIndex], newQueue[currentIndex]];
    
    // Update positions
    newQueue.forEach((entry, index) => {
      entry.position = index + 1;
    });

    setQueue(newQueue);
    updateQueueOrder(newQueue.map(entry => entry.playerId));
  };

  const updateQueueOrder = async (queueOrder: string[]) => {
    try {
      const response = await fetch("/api/queue", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ queueOrder }),
      });

      if (!response.ok) {
        toast.error("Erro ao atualizar ordem da fila");
        fetchQueue(); // Recarregar fila original
      }
    } catch (error) {
      toast.error("Erro ao atualizar ordem da fila");
      fetchQueue(); // Recarregar fila original
    }
  };

  const availablePlayers = players?.filter(
    (player) => !queue?.some((entry) => entry.playerId === player.id)
  ) || [];

  if (loading) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Add to Queue */}
      <Card className="border-blue-200">
        <CardHeader>
          <CardTitle className="text-blue-800 flex items-center gap-2">
            <Plus className="h-5 w-5" />
            Adicionar à Fila
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-3">
            <Select value={selectedPlayer} onValueChange={setSelectedPlayer}>
              <SelectTrigger className="flex-1 border-blue-300 focus:border-blue-500">
                <SelectValue placeholder="Selecione um jogador" />
              </SelectTrigger>
              <SelectContent>
                {availablePlayers?.map((player) => (
                  <SelectItem key={player.id} value={player.id}>
                    {player.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button
              onClick={addToQueue}
              disabled={adding || !selectedPlayer || availablePlayers.length === 0}
              className="bg-blue-600 hover:bg-blue-700"
            >
              {adding ? (
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
              ) : (
                "Adicionar"
              )}
            </Button>
          </div>
          {availablePlayers.length === 0 && players.length > 0 && (
            <p className="text-blue-600 text-sm mt-2">
              Todos os jogadores já estão na fila
            </p>
          )}
        </CardContent>
      </Card>

      {/* Current Queue */}
      <div className="space-y-3">
        <h3 className="text-lg font-semibold text-blue-800 flex items-center gap-2">
          <Clock className="h-5 w-5" />
          Fila Atual ({queue?.length || 0} jogadores)
        </h3>
        
        {(!queue || queue.length === 0) ? (
          <Card className="border-blue-200">
            <CardContent className="py-8 text-center">
              <Users className="h-12 w-12 text-blue-400 mx-auto mb-4" />
              <p className="text-blue-600">A fila está vazia.</p>
              <p className="text-blue-500 text-sm">Adicione jogadores para começar!</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-2">
            {queue.map((entry, index) => (
              <Card 
                key={entry.id} 
                className={`border transition-all ${
                  index < 2 
                    ? 'border-yellow-300 bg-yellow-50' 
                    : 'border-blue-200 hover:shadow-md'
                }`}
              >
                <CardContent className="py-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                        index === 0 
                          ? 'bg-yellow-500 text-white' 
                          : index === 1 
                            ? 'bg-yellow-400 text-white'
                            : 'bg-blue-100 text-blue-600'
                      }`}>
                        {index === 0 ? <Crown className="h-5 w-5" /> : entry.position}
                      </div>
                      <div>
                        <h4 className="font-semibold text-green-800">
                          {entry?.player?.name}
                        </h4>
                        {index < 2 && (
                          <Badge 
                            variant="secondary" 
                            className={index === 0 ? "bg-yellow-200 text-yellow-800" : "bg-yellow-100 text-yellow-700"}
                          >
                            {index === 0 ? "Jogando agora" : "Próximo na mesa"}
                          </Badge>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => movePlayer(entry.playerId, 'up')}
                        disabled={index === 0}
                        className="p-2"
                      >
                        <ArrowUp className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => movePlayer(entry.playerId, 'down')}
                        disabled={index === queue.length - 1}
                        className="p-2"
                      >
                        <ArrowDown className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => removeFromQueue(entry.playerId)}
                        className="text-red-600 border-red-300 hover:bg-red-50 p-2"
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
