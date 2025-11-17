
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const todaysMatches = await prisma.match.findMany({
      where: {
        playedAt: {
          gte: today,
          lt: tomorrow,
        },
      },
      include: {
        winner: true,
        loser: true,
      },
      orderBy: {
        playedAt: 'desc',
      },
    });

    return NextResponse.json(todaysMatches);
  } catch (error) {
    console.error('Erro ao buscar partidas do dia:', error);
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}
