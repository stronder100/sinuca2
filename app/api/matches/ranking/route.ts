
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const startOfNextMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1);

    // Buscar todas as vitórias do mês atual
    const monthlyWins = await prisma.match.groupBy({
      by: ['winnerId'],
      where: {
        playedAt: {
          gte: startOfMonth,
          lt: startOfNextMonth,
        },
      },
      _count: {
        winnerId: true,
      },
      orderBy: {
        _count: {
          winnerId: 'desc',
        },
      },
    });

    // Buscar informações dos jogadores
    const playerIds = monthlyWins.map((win) => win.winnerId);
    const players = await prisma.player.findMany({
      where: {
        id: { in: playerIds },
      },
    });

    // Combinar dados
    const ranking = monthlyWins.map((win) => {
      const player = players.find((p) => p.id === win.winnerId);
      return {
        player,
        victories: win._count.winnerId,
      };
    });

    return NextResponse.json(ranking);
  } catch (error) {
    console.error('Erro ao buscar ranking mensal:', error);
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}
