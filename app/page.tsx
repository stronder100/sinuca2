
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { 
  Users, 
  Clock, 
  Trophy, 
  Calendar, 
  BarChart3,
  Target,
  Play
} from "lucide-react"

const quickActions = [
  {
    href: "/queue",
    title: "Gerenciar Fila",
    description: "Ver e organizar fila de jogadores",
    icon: Clock,
    color: "from-blue-500 to-blue-600"
  },
  {
    href: "/match",
    title: "Registrar Partida",
    description: "Registrar resultado de uma partida",
    icon: Play,
    color: "from-green-500 to-green-600"
  },
  {
    href: "/players",
    title: "Jogadores",
    description: "Cadastrar novos jogadores",
    icon: Users,
    color: "from-purple-500 to-purple-600"
  },
  {
    href: "/scoreboard",
    title: "Placar do Dia",
    description: "Ver partidas de hoje",
    icon: Calendar,
    color: "from-orange-500 to-orange-600"
  },
  {
    href: "/ranking",
    title: "Ranking Mensal",
    description: "Classificação dos jogadores",
    icon: BarChart3,
    color: "from-red-500 to-red-600"
  }
]

export default function Home() {
  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center py-12">
        <div className="flex justify-center mb-6">
          <div className="p-4 bg-green-600 rounded-full shadow-lg">
            <Target className="h-12 w-12 text-white" />
          </div>
        </div>
        <h1 className="text-4xl font-bold text-green-800 mb-4">
          Sinuca Manager
        </h1>
        <p className="text-xl text-green-600 max-w-2xl mx-auto">
          Sistema completo para gerenciamento de jogos de sinuca com fila de jogadores, 
          registro de partidas e ranking mensal.
        </p>
      </div>

      {/* Quick Actions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {quickActions.map((action) => {
          const Icon = action.icon
          return (
            <Link key={action.href} href={action.href}>
              <Card className="h-full hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer border-green-200 hover:border-green-300">
                <CardHeader className="pb-4">
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${action.color} flex items-center justify-center mb-3`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-green-800">{action.title}</CardTitle>
                  <CardDescription className="text-green-600">
                    {action.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button 
                    variant="outline" 
                    className="w-full border-green-300 text-green-700 hover:bg-green-50"
                  >
                    Acessar
                  </Button>
                </CardContent>
              </Card>
            </Link>
          )
        })}
      </div>

      {/* Features Section */}
      <div className="bg-white rounded-xl shadow-sm border border-green-200 p-8">
        <h2 className="text-2xl font-bold text-green-800 mb-6 text-center">
          Como Funciona
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="font-semibold text-green-800 mb-2">1. Cadastre Jogadores</h3>
            <p className="text-green-600 text-sm">
              Adicione jogadores ao sistema para começar a organizar as partidas
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="font-semibold text-green-800 mb-2">2. Organize a Fila</h3>
            <p className="text-green-600 text-sm">
              Gerencie a fila de espera dos jogadores que querem jogar
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Trophy className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="font-semibold text-green-800 mb-2">3. Registre Partidas</h3>
            <p className="text-green-600 text-sm">
              Registre os resultados das partidas, incluindo vitórias "gato"
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <BarChart3 className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="font-semibold text-green-800 mb-2">4. Veja o Ranking</h3>
            <p className="text-green-600 text-sm">
              Acompanhe o desempenho dos jogadores no ranking mensal
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
