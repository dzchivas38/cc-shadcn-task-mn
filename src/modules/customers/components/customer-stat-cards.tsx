"use client"

import { ArrowUp, Users, UserCheck, Star, UserMinus } from "lucide-react"

import { Card, CardContent } from "@/components/ui/card"

interface CustomerStatCardsProps {
  stats: {
    total: number
    active: number
    prospects: number
    leads: number
    vip: number
    churned: number
  }
}

export function CustomerStatCards({ stats }: CustomerStatCardsProps) {
  const activeRate = stats.total > 0 ? Math.round((stats.active / stats.total) * 100) : 0

  const cards = [
    {
      label: "Total Customers",
      value: stats.total,
      sub: `${activeRate}% active`,
      icon: Users,
      accent: "text-primary",
    },
    {
      label: "Active",
      value: stats.active,
      sub: `${activeRate}% of total`,
      icon: UserCheck,
      accent: "text-green-600 dark:text-green-400",
    },
    {
      label: "VIP Customers",
      value: stats.vip,
      sub: `${stats.total > 0 ? Math.round((stats.vip / stats.total) * 100) : 0}% of total`,
      icon: Star,
      accent: "text-yellow-600 dark:text-yellow-400",
    },
    {
      label: "Churned",
      value: stats.churned,
      sub: `${stats.total > 0 ? Math.round((stats.churned / stats.total) * 100) : 0}% of total`,
      icon: UserMinus,
      accent: "text-red-600 dark:text-red-400",
    },
  ]

  return (
    <div className="grid gap-4 grid-cols-2 md:grid-cols-4">
      {cards.map((card) => (
        <Card key={card.label}>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium">{card.label}</p>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="text-2xl font-bold">{card.value}</span>
                  <span className="flex items-center gap-0.5 text-sm text-green-500">
                    <ArrowUp className="size-3.5" />
                    {card.sub}
                  </span>
                </div>
              </div>
              <div className="bg-secondary rounded-lg p-3">
                <card.icon className={`size-6 ${card.accent}`} />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
