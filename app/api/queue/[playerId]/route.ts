
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export const dynamic = "force-dynamic";

export async function DELETE(
  request: NextRequest,
  { params }: { params: { playerId: string } }
) {
  try {
    const { playerId } = params;

    // Verificar se jogador está na fila
    const queueEntry = await prisma.queue.findUnique({
      where: { playerId },
    });

    if (!queueEntry) {
      return NextResponse.json(
        { error: 'Jogador não está na fila' },
        { status: 404 }
      );
    }

    // Remover da fila e reorganizar posições
    await prisma.$transaction(async (tx) => {
      // Remover jogador da fila
      await tx.queue.delete({
        where: { playerId },
      });

      // Reorganizar posições dos jogadores restantes
      const remainingQueue = await tx.queue.findMany({
        orderBy: { position: 'asc' },
      });

      for (let i = 0; i < remainingQueue.length; i++) {
        await tx.queue.update({
          where: { id: remainingQueue[i].id },
          data: { position: i + 1 },
        });
      }
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Erro ao remover jogador da fila:', error);
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}
