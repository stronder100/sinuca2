
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  try {
    const { winnerId, loserId, isGato = false } = await request.json();

    if (!winnerId || !loserId) {
      return NextResponse.json(
        { error: 'IDs do vencedor e perdedor são obrigatórios' },
        { status: 400 }
      );
    }

    if (winnerId === loserId) {
      return NextResponse.json(
        { error: 'Vencedor e perdedor devem ser jogadores diferentes' },
        { status: 400 }
      );
    }

    // Verificar se ambos jogadores existem
    const [winner, loser] = await Promise.all([
      prisma.player.findUnique({ where: { id: winnerId } }),
      prisma.player.findUnique({ where: { id: loserId } }),
    ]);

    if (!winner || !loser) {
      return NextResponse.json(
        { error: 'Um ou ambos jogadores não foram encontrados' },
        { status: 404 }
      );
    }

    // Registrar partida e atualizar fila em transação
    const result = await prisma.$transaction(async (tx) => {
      // Criar registro da partida
      const match = await tx.match.create({
        data: {
          winnerId,
          loserId,
          isGato,
        },
        include: {
          winner: true,
          loser: true,
        },
      });

      // Lógica da fila: perdedor vai para o final, vencedor continua
      // Buscar posições atuais na fila
      const [winnerQueue, loserQueue] = await Promise.all([
        tx.queue.findUnique({ where: { playerId: winnerId } }),
        tx.queue.findUnique({ where: { playerId: loserId } }),
      ]);

      if (loserQueue) {
        // Remover perdedor da posição atual
        await tx.queue.delete({ where: { playerId: loserId } });

        // Reorganizar posições (mover todos para cima)
        const remainingQueue = await tx.queue.findMany({
          where: { position: { gt: loserQueue.position } },
          orderBy: { position: 'asc' },
        });

        for (const entry of remainingQueue) {
          await tx.queue.update({
            where: { id: entry.id },
            data: { position: entry.position - 1 },
          });
        }

        // Adicionar perdedor no final da fila
        const maxPosition = await tx.queue.aggregate({
          _max: { position: true },
        });
        const nextPosition = (maxPosition._max.position || 0) + 1;

        await tx.queue.create({
          data: {
            playerId: loserId,
            position: nextPosition,
          },
        });
      }

      return match;
    });

    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    console.error('Erro ao registrar partida:', error);
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}
