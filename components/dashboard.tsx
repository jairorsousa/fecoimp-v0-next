'use client'

import { 
  LayoutGrid, 
  CheckCircle, 
  Clock, 
  Ban, 
  DollarSign, 
  TrendingUp, 
  Building2, 
  Percent,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { dashboardData, financeiroData } from '@/lib/mock-data'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  LineChart,
  Line,
} from 'recharts'
import { cn } from '@/lib/utils'

interface StatCardProps {
  title: string
  value: string | number
  icon: React.ElementType
  trend?: { value: number; positive: boolean }
  color?: 'primary' | 'success' | 'warning' | 'muted'
}

function StatCard({ title, value, icon: Icon, trend, color = 'primary' }: StatCardProps) {
  const colorClasses = {
    primary: 'bg-primary/10 text-primary',
    success: 'bg-success/10 text-success',
    warning: 'bg-warning/10 text-warning',
    muted: 'bg-muted text-muted-foreground'
  }
  
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-4 lg:p-6">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground font-medium">{title}</p>
            <p className="text-2xl lg:text-3xl font-bold text-foreground">{value}</p>
            {trend && (
              <div className={cn(
                "flex items-center gap-1 text-xs font-medium",
                trend.positive ? "text-success" : "text-destructive"
              )}>
                {trend.positive ? (
                  <ArrowUpRight className="w-3 h-3" />
                ) : (
                  <ArrowDownRight className="w-3 h-3" />
                )}
                <span>{trend.value}% vs. semana anterior</span>
              </div>
            )}
          </div>
          <div className={cn("p-3 rounded-xl", colorClasses[color])}>
            <Icon className="w-5 h-5 lg:w-6 lg:h-6" />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function formatCurrency(value: number) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(value)
}

export function Dashboard() {
  const COLORS = ['#3DBB55', '#FFC72C', '#004A98', '#52606D']
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-foreground tracking-tight">
            DASHBOARD COMERCIAL
          </h1>
          <p className="text-muted-foreground mt-1">
            Acompanhe a venda de estandes da FECOIMP 2026
          </p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-accent/20 rounded-lg border border-accent">
          <span className="text-sm font-medium text-foreground">Taxa de Ocupação</span>
          <span className="text-2xl font-bold text-primary">{dashboardData.taxaOcupacao}%</span>
        </div>
      </div>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total de Estandes"
          value={dashboardData.totalEstandes}
          icon={LayoutGrid}
          color="primary"
        />
        <StatCard
          title="Disponíveis"
          value={dashboardData.estandesDisponiveis}
          icon={CheckCircle}
          color="success"
          trend={{ value: 5, positive: false }}
        />
        <StatCard
          title="Reservados"
          value={dashboardData.estandesReservados}
          icon={Clock}
          color="warning"
          trend={{ value: 12, positive: true }}
        />
        <StatCard
          title="Vendidos"
          value={dashboardData.estandesVendidos}
          icon={Ban}
          color="primary"
          trend={{ value: 8, positive: true }}
        />
      </div>
      
      {/* Financial Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Receita Confirmada"
          value={formatCurrency(dashboardData.receitaConfirmada)}
          icon={DollarSign}
          color="success"
        />
        <StatCard
          title="Em Negociação"
          value={formatCurrency(dashboardData.receitaNegociacao)}
          icon={TrendingUp}
          color="warning"
        />
        <StatCard
          title="Empresas Expositoras"
          value={dashboardData.empresasExpositoras}
          icon={Building2}
          color="primary"
        />
        <StatCard
          title="Taxa de Ocupação"
          value={`${dashboardData.taxaOcupacao}%`}
          icon={Percent}
          color="success"
        />
      </div>
      
      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Estandes por Status - Pie Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Estandes por Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={dashboardData.estandesPorStatus}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={4}
                    dataKey="quantidade"
                    nameKey="status"
                    label={({ status, quantidade }) => `${status}: ${quantidade}`}
                    labelLine={false}
                  >
                    {dashboardData.estandesPorStatus.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip 
                    formatter={(value: number) => [`${value} estandes`, 'Quantidade']}
                    contentStyle={{ 
                      backgroundColor: 'var(--card)', 
                      border: '1px solid var(--border)',
                      borderRadius: '8px'
                    }}
                  />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
        
        {/* Receita por Setor - Bar Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Receita por Setor</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={dashboardData.receitaPorSetor} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis 
                    type="number" 
                    tickFormatter={(value) => `R$ ${(value / 1000)}k`}
                    stroke="var(--muted-foreground)"
                    fontSize={12}
                  />
                  <YAxis 
                    type="category" 
                    dataKey="setor" 
                    width={100}
                    stroke="var(--muted-foreground)"
                    fontSize={12}
                  />
                  <Tooltip 
                    formatter={(value: number) => [formatCurrency(value), 'Receita']}
                    contentStyle={{ 
                      backgroundColor: 'var(--card)', 
                      border: '1px solid var(--border)',
                      borderRadius: '8px'
                    }}
                  />
                  <Bar dataKey="receita" fill="#004A98" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Vendas por Semana - Line Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Vendas por Semana</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={dashboardData.vendasPorSemana}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="semana" stroke="var(--muted-foreground)" fontSize={12} />
                  <YAxis stroke="var(--muted-foreground)" fontSize={12} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'var(--card)', 
                      border: '1px solid var(--border)',
                      borderRadius: '8px'
                    }}
                  />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="vendas" 
                    stroke="#004A98" 
                    strokeWidth={3}
                    dot={{ fill: '#004A98', strokeWidth: 2 }}
                    name="Vendas"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="reservas" 
                    stroke="#FFC72C" 
                    strokeWidth={3}
                    dot={{ fill: '#FFC72C', strokeWidth: 2 }}
                    name="Reservas"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
        
        {/* Ranking de Setores - Bar Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Ranking dos Setores</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={dashboardData.rankingSetores}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="setor" stroke="var(--muted-foreground)" fontSize={12} />
                  <YAxis stroke="var(--muted-foreground)" fontSize={12} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'var(--card)', 
                      border: '1px solid var(--border)',
                      borderRadius: '8px'
                    }}
                  />
                  <Legend />
                  <Bar dataKey="vendidos" fill="#004A98" name="Vendidos" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="reservados" fill="#FFC72C" name="Reservados" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 3 - Finance Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Resumo por Cota */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Resumo por Cota de Patrocínio</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={financeiroData.resumoPorCota}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="cota" stroke="var(--muted-foreground)" fontSize={12} />
                  <YAxis stroke="var(--muted-foreground)" fontSize={12} tickFormatter={(v) => `R$ ${v/1000}k`} />
                  <Tooltip 
                    formatter={(value: number) => [formatCurrency(value), '']}
                    contentStyle={{ 
                      backgroundColor: 'var(--card)', 
                      border: '1px solid var(--border)',
                      borderRadius: '8px'
                    }}
                  />
                  <Bar dataKey="valorTotal" fill="#004A98" name="Valor Total" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="recebido" fill="#3DBB55" name="Recebido" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
        
        {/* Distribuição */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Distribuição de Receita</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={[
                      { name: 'Recebido', value: financeiroData.valoresRecebidos },
                      { name: 'Confirmado Pendente', value: financeiroData.receitaConfirmada - financeiroData.valoresRecebidos },
                      { name: 'Em Negociação', value: financeiroData.valoresEmAberto },
                      { name: 'A Captar', value: financeiroData.receitaTotalPrevista - financeiroData.receitaConfirmada - financeiroData.valoresEmAberto },
                    ]}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={4}
                    dataKey="value"
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    labelLine={false}
                  >
                    {['#004A98', '#FFC72C', '#3DBB55', '#52606D'].map((color, index) => (
                      <Cell key={`cell-${index}`} fill={color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    formatter={(value: number) => [formatCurrency(value), '']}
                    contentStyle={{ 
                      backgroundColor: 'var(--card)', 
                      border: '1px solid var(--border)',
                      borderRadius: '8px'
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
