
"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { 
  Users, 
  Clock, 
  Trophy, 
  Calendar, 
  BarChart3,
  Target
} from "lucide-react"

const navigationItems = [
  {
    href: "/",
    label: "Início",
    icon: Target,
  },
  {
    href: "/players",
    label: "Jogadores", 
    icon: Users,
  },
  {
    href: "/queue",
    label: "Fila",
    icon: Clock,
  },
  {
    href: "/match",
    label: "Partida",
    icon: Trophy,
  },
  {
    href: "/scoreboard",
    label: "Placar do Dia",
    icon: Calendar,
  },
  {
    href: "/ranking",
    label: "Ranking Mensal",
    icon: BarChart3,
  },
]

export default function Navigation() {
  const pathname = usePathname()

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-sm border-b border-green-200 shadow-sm">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex items-center justify-between h-16">
          <Link 
            href="/" 
            className="flex items-center space-x-2 text-xl font-bold text-green-800 hover:text-green-600 transition-colors"
          >
            <Target className="h-6 w-6" />
            <span>Sinuca Manager</span>
          </Link>

          <div className="flex space-x-1 overflow-x-auto">
            {navigationItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href
              
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 whitespace-nowrap",
                    isActive
                      ? "bg-green-600 text-white shadow-md scale-105"
                      : "text-green-700 hover:bg-green-100 hover:text-green-800"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  <span className="hidden sm:block">{item.label}</span>
                </Link>
              )
            })}
          </div>
        </div>
      </div>
    </nav>
  )
}
