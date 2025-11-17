
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const queue = await prisma.queue.findMany({
      include: {
        player: true,
      },
      orderBy: {
        position: 'asc',
      },
    });

    return NextResponse.json(queue);
  } catch (error) {
    console.error('Erro ao buscar fila:', error);
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const { playerId } = await request.json();

    if (!playerId) {
      return NextResponse.json(
        { error: 'ID do jogador é obrigatório' },
        { status: 400 }
      );
    }

    // Verificar se jogador existe
    const player = await prisma.player.findUnique({
      where: { id: playerId },
    });

    if (!player) {
      return NextResponse.json(
        { error: 'Jogador não encontrado' },
        { status: 404 }
      );
    }

    // Verificar se jogador já está na fila
    const existingInQueue = await prisma.queue.findUnique({
      where: { playerId },
    });

    if (existingInQueue) {
      return NextResponse.json(
        { error: 'Jogador já está na fila' },
        { status: 400 }
      );
    }

    // Encontrar a próxima posição na fila
    const maxPosition = await prisma.queue.aggregate({
      _max: {
        position: true,
      },
    });

    const nextPosition = (maxPosition._max.position || 0) + 1;

    // Adicionar jogador à fila
    const queueEntry = await prisma.queue.create({
      data: {
        playerId,
        position: nextPosition,
      },
      include: {
        player: true,
      },
    });

    return NextResponse.json(queueEntry, { status: 201 });
  } catch (error) {
    console.error('Erro ao adicionar jogador à fila:', error);
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const { queueOrder } = await request.json();

    if (!Array.isArray(queueOrder)) {
      return NextResponse.json(
        { error: 'Ordem da fila deve ser um array' },
        { status: 400 }
      );
    }

    // Atualizar posições em transação
    await prisma.$transaction(async (tx) => {
      for (let i = 0; i < queueOrder.length; i++) {
        await tx.queue.update({
          where: { playerId: queueOrder[i] },
          data: { position: i + 1 },
        });
      }
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Erro ao reordenar fila:', error);
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}
