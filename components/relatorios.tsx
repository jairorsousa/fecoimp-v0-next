'use client'

import { 
  FileBarChart, 
  Download,
  Building2,
  MapPin,
  TrendingUp,
  Users,
  Trophy,
  DollarSign
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

const relatorios = [
  {
    id: 1,
    titulo: 'Relatório de Estandes',
    descricao: 'Listagem completa de estandes com status, valores e empresas vinculadas',
    icon: MapPin,
    categoria: 'Estandes',
    formato: 'PDF/Excel'
  },
  {
    id: 2,
    titulo: 'Relatório de Empresas',
    descricao: 'Cadastro de todas as empresas interessadas e expositoras',
    icon: Building2,
    categoria: 'Empresas',
    formato: 'PDF/Excel'
  },
  {
    id: 3,
    titulo: 'Pipeline de Vendas',
    descricao: 'Status das negociações em andamento por etapa do funil',
    icon: TrendingUp,
    categoria: 'Vendas',
    formato: 'PDF'
  },
  {
    id: 4,
    titulo: 'Relatório de Patrocinadores',
    descricao: 'Patrocinadores por cota com valores e contrapartidas',
    icon: Trophy,
    categoria: 'Patrocínio',
    formato: 'PDF/Excel'
  },
  {
    id: 5,
    titulo: 'Relatório Financeiro',
    descricao: 'Receitas confirmadas, em aberto e recebidas',
    icon: DollarSign,
    categoria: 'Financeiro',
    formato: 'PDF/Excel'
  },
  {
    id: 6,
    titulo: 'Relatório de Contrapartidas',
    descricao: 'Status de entrega das contrapartidas por patrocinador',
    icon: Users,
    categoria: 'Patrocínio',
    formato: 'PDF'
  },
]

export function Relatorios() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-foreground tracking-tight">
            RELATÓRIOS
          </h1>
          <p className="text-muted-foreground mt-1">
            Gere e exporte relatórios do evento
          </p>
        </div>
      </div>
      
      {/* Relatórios Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {relatorios.map(relatorio => {
          const Icon = relatorio.icon
          return (
            <Card key={relatorio.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <Badge variant="outline">{relatorio.categoria}</Badge>
                </div>
                <CardTitle className="text-lg mt-4">{relatorio.titulo}</CardTitle>
                <CardDescription>{relatorio.descricao}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    Formato: {relatorio.formato}
                  </span>
                  <Button size="sm" className="gap-2">
                    <Download className="w-4 h-4" />
                    Gerar
                  </Button>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
      
      {/* Custom Report */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
              <FileBarChart className="w-6 h-6 text-accent-foreground" />
            </div>
            <div>
              <CardTitle>Relatório Personalizado</CardTitle>
              <CardDescription>
                Configure e gere um relatório com os dados que você precisa
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Button variant="outline" className="gap-2">
            <FileBarChart className="w-4 h-4" />
            Configurar Relatório
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
