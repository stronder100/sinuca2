
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Iniciando seed do banco de dados...');

  // Criar jogadores de exemplo
  const players = [
    { name: 'João Silva' },
    { name: 'Maria Santos' },
    { name: 'Pedro Oliveira' },
    { name: 'Ana Costa' },
    { name: 'Carlos Lima' },
    { name: 'Juliana Rocha' },
    { name: 'Roberto Souza' },
    { name: 'Fernanda Alves' },
  ];

  console.log('👥 Criando jogadores...');
  for (const playerData of players) {
    try {
      const player = await prisma.player.upsert({
        where: { name: playerData.name },
        update: {},
        create: playerData,
      });
      console.log(`✅ Jogador criado: ${player.name}`);
    } catch (error) {
      console.log(`❌ Erro ao criar jogador ${playerData.name}:`, error);
    }
  }

  // Buscar alguns jogadores para criar partidas de exemplo
  const allPlayers = await prisma.player.findMany();
  
  if (allPlayers.length >= 2) {
    console.log('🏆 Criando partidas de exemplo...');
    
    // Criar algumas partidas de exemplo
    const sampleMatches = [
      {
        winnerId: allPlayers[0].id,
        loserId: allPlayers[1].id,
        isGato: false,
        playedAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 horas atrás
      },
      {
        winnerId: allPlayers[2].id,
        loserId: allPlayers[0].id,
        isGato: true,
        playedAt: new Date(Date.now() - 1 * 60 * 60 * 1000), // 1 hora atrás
      },
      {
        winnerId: allPlayers[1].id,
        loserId: allPlayers[3].id,
        isGato: false,
        playedAt: new Date(Date.now() - 30 * 60 * 1000), // 30 minutos atrás
      },
    ];

    for (const matchData of sampleMatches) {
      try {
        const match = await prisma.match.create({
          data: matchData,
          include: {
            winner: true,
            loser: true,
          },
        });
        console.log(`✅ Partida criada: ${match.winner.name} venceu ${match.loser.name}${match.isGato ? ' (Gato)' : ''}`);
      } catch (error) {
        console.log('❌ Erro ao criar partida:', error);
      }
    }
  }

  // Criar uma fila de exemplo
  if (allPlayers.length >= 4) {
    console.log('📝 Criando fila de exemplo...');
    
    const queuePlayers = allPlayers.slice(0, 4);
    for (let i = 0; i < queuePlayers.length; i++) {
      try {
        await prisma.queue.upsert({
          where: { playerId: queuePlayers[i].id },
          update: { position: i + 1 },
          create: {
            playerId: queuePlayers[i].id,
            position: i + 1,
          },
        });
        console.log(`✅ Adicionado à fila: ${queuePlayers[i].name} (posição ${i + 1})`);
      } catch (error) {
        console.log(`❌ Erro ao adicionar ${queuePlayers[i].name} à fila:`, error);
      }
    }
  }

  console.log('🎉 Seed concluído com sucesso!');
}

main()
  .catch((e) => {
    console.error('❌ Erro no seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
