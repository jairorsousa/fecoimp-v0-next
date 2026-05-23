'use client'

import { useState, useMemo } from 'react'
import { 
  Gift, 
  Monitor,
  Radio,
  FileImage,
  CheckCircle,
  Clock,
  Eye,
  Loader2,
  ThumbsUp,
  Send,
  Search
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Progress } from '@/components/ui/progress'
import { cn } from '@/lib/utils'
import { 
  generateContrapartidas, 
  generatePatrocinadores,
  type Contrapartida,
  type ContrapartidaStatus,
  type ContrapartidaCategoria
} from '@/lib/mock-data'

const statusConfig: Record<ContrapartidaStatus, { label: string; color: string; icon: React.ElementType }> = {
  pendente: { label: 'Pendente', color: 'bg-secondary text-secondary-foreground', icon: Clock },
  em_producao: { label: 'Em Produção', color: 'bg-warning/20 text-warning border-warning/30', icon: Loader2 },
  aguardando_aprovacao: { label: 'Aguardando Aprovação', color: 'bg-primary/20 text-primary border-primary/30', icon: ThumbsUp },
  publicado: { label: 'Publicado', color: 'bg-success/20 text-success border-success/30', icon: Send },
  concluido: { label: 'Concluído', color: 'bg-success text-success-foreground', icon: CheckCircle },
}

const categoriaConfig: Record<ContrapartidaCategoria, { label: string; icon: React.ElementType }> = {
  midia_online: { label: 'Mídia Online', icon: Monitor },
  midia_offline: { label: 'Mídia Offline', icon: Radio },
  materiais_graficos: { label: 'Materiais Gráficos', icon: FileImage },
}

export function Contrapartidas() {
  const [contrapartidas, setContrapartidas] = useState<Contrapartida[]>(() => generateContrapartidas())
  const [patrocinadores] = useState(() => generatePatrocinadores())
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState<string>('todos')
  const [filterCategoria, setFilterCategoria] = useState<string>('todos')
  
  const filteredContrapartidas = useMemo(() => {
    return contrapartidas.filter(cp => {
      const matchesSearch = cp.nome.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesStatus = filterStatus === 'todos' || cp.status === filterStatus
      const matchesCategoria = filterCategoria === 'todos' || cp.categoria === filterCategoria
      return matchesSearch && matchesStatus && matchesCategoria
    })
  }, [contrapartidas, searchTerm, filterStatus, filterCategoria])
  
  // Stats
  const stats = {
    total: contrapartidas.length,
    pendentes: contrapartidas.filter(c => c.status === 'pendente').length,
    emProducao: contrapartidas.filter(c => c.status === 'em_producao').length,
    aguardando: contrapartidas.filter(c => c.status === 'aguardando_aprovacao').length,
    concluidas: contrapartidas.filter(c => c.status === 'concluido' || c.status === 'publicado').length,
  }
  
  const progressPercent = (stats.concluidas / stats.total) * 100
  
  const handleStatusChange = (id: string, newStatus: ContrapartidaStatus) => {
    setContrapartidas(prev => 
      prev.map(cp => cp.id === id ? { ...cp, status: newStatus } : cp)
    )
  }
  
  const getPatrocinadorNome = (patrocinadorId?: string) => {
    if (!patrocinadorId) return 'Não vinculado'
    return patrocinadores.find(p => p.id === patrocinadorId)?.empresaNome || 'Não encontrado'
  }
  
  const contrapartidasPorCategoria = (categoria: ContrapartidaCategoria) => 
    filteredContrapartidas.filter(cp => cp.categoria === categoria)
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-foreground tracking-tight">
            CONTRAPARTIDAS
          </h1>
          <p className="text-muted-foreground mt-1">
            Acompanhe as entregas de mídia e materiais para patrocinadores
          </p>
        </div>
      </div>
      
      {/* Progress Overview */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row md:items-center gap-6">
            <div className="flex-1">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Progresso Geral</span>
                <span className="text-2xl font-bold text-primary">{Math.round(progressPercent)}%</span>
              </div>
              <Progress value={progressPercent} className="h-3" />
            </div>
            <div className="flex flex-wrap gap-4">
              <div className="text-center px-4">
                <p className="text-2xl font-bold">{stats.total}</p>
                <p className="text-xs text-muted-foreground">Total</p>
              </div>
              <div className="text-center px-4 border-l">
                <p className="text-2xl font-bold text-muted-foreground">{stats.pendentes}</p>
                <p className="text-xs text-muted-foreground">Pendentes</p>
              </div>
              <div className="text-center px-4 border-l">
                <p className="text-2xl font-bold text-warning">{stats.emProducao}</p>
                <p className="text-xs text-muted-foreground">Em Produção</p>
              </div>
              <div className="text-center px-4 border-l">
                <p className="text-2xl font-bold text-primary">{stats.aguardando}</p>
                <p className="text-xs text-muted-foreground">Aguardando</p>
              </div>
              <div className="text-center px-4 border-l">
                <p className="text-2xl font-bold text-success">{stats.concluidas}</p>
                <p className="text-xs text-muted-foreground">Concluídas</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
      
      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Buscar contrapartida..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todos">Todos os status</SelectItem>
                {Object.entries(statusConfig).map(([key, config]) => (
                  <SelectItem key={key} value={key}>{config.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={filterCategoria} onValueChange={setFilterCategoria}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Categoria" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todos">Todas as categorias</SelectItem>
                {Object.entries(categoriaConfig).map(([key, config]) => (
                  <SelectItem key={key} value={key}>{config.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>
      
      {/* Tabs by Category */}
      <Tabs defaultValue="midia_online" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          {Object.entries(categoriaConfig).map(([key, config]) => {
            const Icon = config.icon
            return (
              <TabsTrigger key={key} value={key} className="gap-2">
                <Icon className="w-4 h-4" />
                <span className="hidden sm:inline">{config.label}</span>
                <Badge variant="secondary" className="ml-1">
                  {contrapartidasPorCategoria(key as ContrapartidaCategoria).length}
                </Badge>
              </TabsTrigger>
            )
          })}
        </TabsList>
        
        {Object.entries(categoriaConfig).map(([categoria, config]) => (
          <TabsContent key={categoria} value={categoria}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {contrapartidasPorCategoria(categoria as ContrapartidaCategoria).map(cp => {
                const StatusIcon = statusConfig[cp.status].icon
                
                return (
                  <Card key={cp.id} className="hover:shadow-md transition-shadow">
                    <CardHeader className="pb-2">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                            <Gift className="w-5 h-5 text-primary" />
                          </div>
                          <div>
                            <CardTitle className="text-sm">{cp.nome}</CardTitle>
                            <p className="text-xs text-muted-foreground mt-0.5">
                              {getPatrocinadorNome(cp.patrocinadorId)}
                            </p>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <Badge className={cn("gap-1", statusConfig[cp.status].color)}>
                        <StatusIcon className="w-3 h-3" />
                        {statusConfig[cp.status].label}
                      </Badge>
                      
                      {/* Quick Actions */}
                      <div className="flex flex-wrap gap-1">
                        {cp.status === 'pendente' && (
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="text-xs h-7"
                            onClick={() => handleStatusChange(cp.id, 'em_producao')}
                          >
                            Iniciar Produção
                          </Button>
                        )}
                        {cp.status === 'em_producao' && (
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="text-xs h-7"
                            onClick={() => handleStatusChange(cp.id, 'aguardando_aprovacao')}
                          >
                            Enviar p/ Aprovação
                          </Button>
                        )}
                        {cp.status === 'aguardando_aprovacao' && (
                          <>
                            <Button 
                              variant="outline" 
                              size="sm" 
                              className="text-xs h-7 border-success text-success hover:bg-success/10"
                              onClick={() => handleStatusChange(cp.id, 'publicado')}
                            >
                              Aprovar
                            </Button>
                            <Button 
                              variant="outline" 
                              size="sm" 
                              className="text-xs h-7"
                              onClick={() => handleStatusChange(cp.id, 'em_producao')}
                            >
                              Revisar
                            </Button>
                          </>
                        )}
                        {cp.status === 'publicado' && (
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="text-xs h-7 border-success text-success hover:bg-success/10"
                            onClick={() => handleStatusChange(cp.id, 'concluido')}
                          >
                            Marcar Concluído
                          </Button>
                        )}
                        {cp.status === 'concluido' && (
                          <Button variant="ghost" size="sm" className="text-xs h-7 gap-1">
                            <Eye className="w-3 h-3" />
                            Ver Entrega
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
              
              {contrapartidasPorCategoria(categoria as ContrapartidaCategoria).length === 0 && (
                <div className="col-span-full py-12 text-center">
                  <Gift className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">
                    Nenhuma contrapartida encontrada nesta categoria.
                  </p>
                </div>
              )}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}
