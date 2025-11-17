
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const players = await prisma.player.findMany({
      orderBy: {
        name: 'asc',
      },
      include: {
        _count: {
          select: {
            wonMatches: true,
            lostMatches: true,
          },
        },
      },
    });

    return NextResponse.json(players);
  } catch (error) {
    console.error('Erro ao buscar jogadores:', error);
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const { name } = await request.json();

    if (!name || typeof name !== 'string' || name.trim().length === 0) {
      return NextResponse.json(
        { error: 'Nome é obrigatório' },
        { status: 400 }
      );
    }

    const player = await prisma.player.create({
      data: {
        name: name.trim(),
      },
    });

    return NextResponse.json(player, { status: 201 });
  } catch (error: any) {
    console.error('Erro ao criar jogador:', error);
    
    if (error?.code === 'P2002') {
      return NextResponse.json(
        { error: 'Já existe um jogador com este nome' },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}
