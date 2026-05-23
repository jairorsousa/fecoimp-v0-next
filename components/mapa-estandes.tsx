'use client'

import { useState, useMemo } from 'react'
import { 
  Search, 
  Filter,
  X,
  MapPin,
  Building2,
  User,
  Calendar,
  DollarSign,
  FileText,
  Check,
  Lock,
  Unlock,
  Link2,
  LayoutGrid,
  Map
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet'
import { Separator } from '@/components/ui/separator'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'
import { 
  generateEstandes, 
  generateEmpresas,
  setores, 
  responsaveisComerciais,
  type Estande,
  type EstandeStatus 
} from '@/lib/mock-data'

const statusConfig: Record<EstandeStatus, { label: string; color: string; bgColor: string; textColor: string }> = {
  disponivel: { label: 'Disponível', color: 'bg-success', bgColor: 'bg-success/20 text-success border-success/30', textColor: 'text-success' },
  reservado: { label: 'Reservado', color: 'bg-warning', bgColor: 'bg-warning/20 text-warning border-warning/30', textColor: 'text-warning' },
  vendido: { label: 'Vendido', color: 'bg-primary', bgColor: 'bg-primary/20 text-primary border-primary/30', textColor: 'text-primary' },
  bloqueado: { label: 'Bloqueado', color: 'bg-muted-foreground', bgColor: 'bg-muted text-muted-foreground border-muted-foreground/30', textColor: 'text-muted-foreground' },
}

function formatCurrency(value: number) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(value)
}

export function MapaEstandes() {
  const [estandes, setEstandes] = useState<Estande[]>(() => generateEstandes())
  const [empresas] = useState(() => generateEmpresas())
  const [selectedEstande, setSelectedEstande] = useState<Estande | null>(null)
  const [sheetOpen, setSheetOpen] = useState(false)
  const [viewMode, setViewMode] = useState<'grid' | 'maquete'>('grid')
  
  // Filters
  const [searchTerm, setSearchTerm] = useState('')
  const [filterSetor, setFilterSetor] = useState<string>('todos')
  const [filterStatus, setFilterStatus] = useState<string>('todos')
  const [filterResponsavel, setFilterResponsavel] = useState<string>('todos')

  // Group original estandes by sector
  const estandesPorSetorOriginal = useMemo(() => {
    const grouped: Record<string, Estande[]> = {}
    estandes.forEach(estande => {
      if (!grouped[estande.setor]) {
        grouped[estande.setor] = []
      }
      grouped[estande.setor].push(estande)
    })
    return grouped
  }, [estandes])

  const isEstandeMatchingFilters = (estande: Estande) => {
    if (searchTerm && !estande.numero.toLowerCase().includes(searchTerm.toLowerCase())) {
      return false
    }
    if (filterSetor !== 'todos' && estande.setor !== filterSetor) {
      return false
    }
    if (filterStatus !== 'todos' && estande.status !== filterStatus) {
      return false
    }
    if (filterResponsavel !== 'todos' && estande.responsavelComercial !== filterResponsavel) {
      return false
    }
    return true
  }

  // Shape clip-path and visual style helper
  const getShapeClipPath = (shape?: string): string => {
    switch (shape) {
      case 'triangle':
        return 'polygon(50% 0%, 100% 100%, 0% 100%)'
      case 'parallelogram':
        return 'polygon(15% 0%, 100% 0%, 85% 100%, 0% 100%)'
      case 'trapezoid':
        return 'polygon(20% 0%, 80% 0%, 100% 100%, 0% 100%)'
      default:
        return ''
    }
  }

  const getShapeLabel = (shape?: string): string => {
    switch (shape) {
      case 'triangle': return '▲'
      case 'parallelogram': return '▱'
      case 'trapezoid': return '⏢'
      default: return ''
    }
  }

  const renderSectorBlock = (setorName: string, letter: string) => {
    const sectorEstandes = estandesPorSetorOriginal[setorName] || []
    return (
      <div className="bg-slate-900/30 border border-slate-800/80 rounded-xl p-3 shadow-md hover:border-slate-700/80 transition-colors">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-bold text-slate-300 tracking-wide uppercase truncate mr-2">{setorName}</span>
          <Badge variant="outline" className="bg-slate-950 border-slate-800 text-[10px] text-slate-400 font-mono px-1.5 py-0.5 shrink-0">
            Bloco {letter}
          </Badge>
        </div>
        <div className="grid grid-cols-4 gap-1.5">
          {sectorEstandes.map(estande => {
            const matches = isEstandeMatchingFilters(estande)
            const clipPath = getShapeClipPath(estande.shape)
            const isPolygon = estande.shape && estande.shape !== 'rectangle'

            return (
              <div key={estande.id} className="relative aspect-square">
                {/* Colored shape background layer with clip-path */}
                {isPolygon && (
                  <div
                    className={cn(
                      "absolute inset-0 rounded-md transition-all duration-200",
                      matches ? "" : "opacity-15",
                      estande.status === 'disponivel' && 'bg-success/40',
                      estande.status === 'reservado' && 'bg-warning/40',
                      estande.status === 'vendido' && 'bg-primary/40',
                      estande.status === 'bloqueado' && 'bg-muted-foreground/30'
                    )}
                    style={{ clipPath }}
                  />
                )}
                <button
                  onClick={() => matches && handleEstandeClick(estande)}
                  disabled={!matches}
                  className={cn(
                    "w-full h-full flex flex-col items-center justify-center p-1 transition-all duration-200",
                    "font-bold text-[10px] sm:text-xs",
                    matches ? "hover:scale-105 hover:shadow-md cursor-pointer" : "opacity-15 cursor-not-allowed",
                    isPolygon
                      ? cn("bg-transparent border-0 relative z-10", statusConfig[estande.status].textColor)
                      : cn("rounded-md border-2", statusConfig[estande.status].bgColor)
                  )}
                  style={isPolygon ? { clipPath } : undefined}
                  title={`${estande.numero} - ${statusConfig[estande.status].label} (${estande.metragem}m²) ${isPolygon ? `[${estande.shape}]` : ''}`}
                >
                  <span>{estande.numero}</span>
                  <span className="text-[8px] opacity-60 font-medium">{estande.metragem}m²</span>
                </button>
              </div>
            )
          })}
        </div>
      </div>
    )
  }
  
  // Group estandes by setor
  const estandesPorSetor = useMemo(() => {
    const grouped: Record<string, Estande[]> = {}
    
    estandes.forEach(estande => {
      // Apply filters
      if (searchTerm && !estande.numero.toLowerCase().includes(searchTerm.toLowerCase())) {
        return
      }
      if (filterSetor !== 'todos' && estande.setor !== filterSetor) {
        return
      }
      if (filterStatus !== 'todos' && estande.status !== filterStatus) {
        return
      }
      if (filterResponsavel !== 'todos' && estande.responsavelComercial !== filterResponsavel) {
        return
      }
      
      if (!grouped[estande.setor]) {
        grouped[estande.setor] = []
      }
      grouped[estande.setor].push(estande)
    })
    
    return grouped
  }, [estandes, searchTerm, filterSetor, filterStatus, filterResponsavel])
  
  // Stats
  const stats = useMemo(() => {
    const filtered = Object.values(estandesPorSetor).flat()
    return {
      total: filtered.length,
      disponivel: filtered.filter(e => e.status === 'disponivel').length,
      reservado: filtered.filter(e => e.status === 'reservado').length,
      vendido: filtered.filter(e => e.status === 'vendido').length,
      bloqueado: filtered.filter(e => e.status === 'bloqueado').length,
    }
  }, [estandesPorSetor])
  
  const handleEstandeClick = (estande: Estande) => {
    setSelectedEstande(estande)
    setSheetOpen(true)
  }
  
  const handleStatusChange = (newStatus: EstandeStatus) => {
    if (!selectedEstande) return
    
    setEstandes(prev => prev.map(e => 
      e.id === selectedEstande.id 
        ? { ...e, status: newStatus, dataReserva: newStatus !== 'disponivel' ? new Date().toISOString().split('T')[0] : undefined }
        : e
    ))
    setSelectedEstande(prev => prev ? { ...prev, status: newStatus } : null)
  }
  
  const clearFilters = () => {
    setSearchTerm('')
    setFilterSetor('todos')
    setFilterStatus('todos')
    setFilterResponsavel('todos')
  }
  
  const hasActiveFilters = searchTerm || filterSetor !== 'todos' || filterStatus !== 'todos' || filterResponsavel !== 'todos'
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-foreground tracking-tight">
            MAPA DE ESTANDES
          </h1>
          <p className="text-muted-foreground mt-1">
            Visualize e gerencie todos os estandes do evento
          </p>
        </div>
        <div className="flex items-center gap-2 bg-muted p-1 rounded-lg border shrink-0">
          <Button
            variant={viewMode === 'grid' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setViewMode('grid')}
            className="gap-2"
          >
            <LayoutGrid className="w-4 h-4" />
            Grade
          </Button>
          <Button
            variant={viewMode === 'maquete' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setViewMode('maquete')}
            className="gap-2"
          >
            <Map className="w-4 h-4" />
            Maquete Interativa
          </Button>
        </div>
      </div>
      
      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Buscar por número do estande..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            {/* Setor Filter */}
            <Select value={filterSetor} onValueChange={setFilterSetor}>
              <SelectTrigger className="w-full lg:w-48">
                <SelectValue placeholder="Setor" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todos">Todos os setores</SelectItem>
                {setores.map(setor => (
                  <SelectItem key={setor} value={setor}>{setor}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            {/* Status Filter */}
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-full lg:w-40">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todos">Todos os status</SelectItem>
                <SelectItem value="disponivel">Disponível</SelectItem>
                <SelectItem value="reservado">Reservado</SelectItem>
                <SelectItem value="vendido">Vendido</SelectItem>
                <SelectItem value="bloqueado">Bloqueado</SelectItem>
              </SelectContent>
            </Select>
            
            {/* Responsavel Filter */}
            <Select value={filterResponsavel} onValueChange={setFilterResponsavel}>
              <SelectTrigger className="w-full lg:w-44">
                <SelectValue placeholder="Responsável" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todos">Todos</SelectItem>
                {responsaveisComerciais.map(resp => (
                  <SelectItem key={resp} value={resp}>{resp}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            {/* Clear Filters */}
            {hasActiveFilters && (
              <Button variant="outline" onClick={clearFilters} className="gap-2">
                <X className="w-4 h-4" />
                Limpar
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
      
      {/* Legend & Stats */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        {/* Legend */}
        <div className="flex flex-wrap gap-4">
          {Object.entries(statusConfig).map(([status, config]) => (
            <div key={status} className="flex items-center gap-2">
              <div className={cn("w-4 h-4 rounded", config.color)} />
              <span className="text-sm text-muted-foreground">{config.label}</span>
            </div>
          ))}
          <div className="w-px h-4 bg-border self-center mx-1" />
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] text-muted-foreground">▲</span>
            <span className="text-xs text-muted-foreground">Triângulo</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] text-muted-foreground">▱</span>
            <span className="text-xs text-muted-foreground">Paralelo.</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] text-muted-foreground">⏢</span>
            <span className="text-xs text-muted-foreground">Trapézio</span>
          </div>
        </div>
        
        {/* Quick Stats */}
        <div className="flex flex-wrap gap-3 text-sm">
          <Badge variant="outline" className="gap-1">
            Total: <span className="font-bold">{stats.total}</span>
          </Badge>
          <Badge className="gap-1 bg-success/20 text-success border-success/30 hover:bg-success/30">
            Disp: <span className="font-bold">{stats.disponivel}</span>
          </Badge>
          <Badge className="gap-1 bg-warning/20 text-warning border-warning/30 hover:bg-warning/30">
            Res: <span className="font-bold">{stats.reservado}</span>
          </Badge>
          <Badge className="gap-1 bg-primary/20 text-primary border-primary/30 hover:bg-primary/30">
            Vend: <span className="font-bold">{stats.vendido}</span>
          </Badge>
        </div>
      </div>
      
      {/* Estandes Map Grid / Maquete */}
      {viewMode === 'maquete' ? (
        <Card className="border border-border/80 shadow-md">
          <CardHeader className="pb-3 border-b">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <CardTitle className="text-lg font-bold">Maquete 2D do Pavilhão de Exposições</CardTitle>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Navegue pelo mapa interativo do evento. Os estandes inativos estão desabilitados pelos filtros de busca atuais.
                </p>
              </div>
              <div className="flex items-center gap-4 text-xs bg-accent/20 p-2 rounded-lg border border-accent">
                <span className="font-semibold text-foreground">Legenda do Mapa:</span>
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded bg-indigo-500" /> Palco</span>
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded bg-amber-500" /> Alimentação</span>
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded bg-teal-500" /> Banheiros</span>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-6 bg-muted/20">
            <div className="w-full overflow-x-auto">
              <div className="min-w-[1000px] bg-slate-950 rounded-2xl p-8 border border-slate-900 shadow-2xl relative text-slate-200">
                {/* Decorative Grid Lines for Maquette Look */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#020617_1px,transparent_1px),linear-gradient(to_bottom,#020617_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30 pointer-events-none rounded-2xl" />

                <div className="relative space-y-8">
                  {/* Top Area: Stage, Main Corridor, Ambulance */}
                  <div className="grid grid-cols-12 gap-4">
                    <div className="col-span-3 bg-indigo-950/40 border border-indigo-500/30 rounded-xl p-4 flex flex-col justify-center items-center text-center">
                      <span className="text-xs font-bold text-indigo-400 tracking-wider">PALCO PRINCIPAL</span>
                      <span className="text-[10px] text-indigo-300/70 mt-1">Palestras & Abertura</span>
                    </div>
                    <div className="col-span-6 bg-slate-900/30 border border-slate-800/80 rounded-xl p-4 flex flex-col justify-center items-center">
                      <span className="text-xs font-bold tracking-widest text-slate-500">CORREDOR NORTE</span>
                      <span className="text-[10px] text-slate-600 mt-1">Acesso às Palestras</span>
                    </div>
                    <div className="col-span-3 bg-red-950/40 border border-red-500/30 rounded-xl p-4 flex flex-col justify-center items-center text-center">
                      <span className="text-xs font-bold text-red-400 tracking-wider">POSTO MÉDICO</span>
                      <span className="text-[10px] text-red-300/70 mt-1">Ambulatório / Primeiros Socorros</span>
                    </div>
                  </div>

                  {/* Main Exhibition Area Grid */}
                  <div className="grid grid-cols-12 gap-6 items-stretch">
                    {/* Left Columns (Sectors A, C, E) */}
                    <div className="col-span-4 space-y-6">
                      {renderSectorBlock('Tecnologia', 'A')}
                      {renderSectorBlock('Indústria', 'C')}
                      {renderSectorBlock('Varejo', 'E')}
                    </div>

                    {/* Middle Column (Corridor and Sector G & D) */}
                    <div className="col-span-4 flex flex-col justify-between py-2">
                      <div className="h-full border-x border-dashed border-slate-800 flex flex-col justify-between items-center py-4 space-y-6">
                        <div className="flex flex-col items-center">
                          <span className="text-[10px] font-bold tracking-widest text-slate-600">CORREDOR CENTRAL</span>
                          <span className="text-[9px] text-slate-700">▲ Fluxo de Visitantes ▲</span>
                        </div>

                        <div className="w-full px-2 space-y-6">
                          {renderSectorBlock('Serviços', 'D')}
                          {renderSectorBlock('Educação', 'G')}
                        </div>

                        <div className="flex flex-col items-center">
                          <span className="text-[9px] text-slate-700">▼ Fluxo de Visitantes ▼</span>
                          <span className="text-[10px] font-bold tracking-widest text-slate-600">CORREDOR CENTRAL</span>
                        </div>
                      </div>
                    </div>

                    {/* Right Columns (Sectors B, F, H) */}
                    <div className="col-span-4 space-y-6">
                      {renderSectorBlock('Agronegócio', 'B')}
                      {renderSectorBlock('Saúde', 'F')}
                      {renderSectorBlock('Construção Civil', 'H')}
                    </div>
                  </div>

                  {/* Bottom Area: Food Court, Entrance, Restrooms */}
                  <div className="grid grid-cols-12 gap-4 border-t border-slate-800 pt-6">
                    <div className="col-span-3 bg-amber-950/40 border border-amber-500/30 rounded-xl p-4 flex flex-col justify-center items-center text-center">
                      <span className="text-xs font-bold text-amber-400 tracking-wider">PRAÇA DE ALIMENTAÇÃO</span>
                      <span className="text-[10px] text-amber-300/70 mt-1">Lojas de Conveniência & Refeições</span>
                    </div>
                    <div className="col-span-6 bg-primary/10 border border-primary/30 rounded-xl p-4 flex flex-col justify-center items-center text-center">
                      <span className="text-sm font-black text-primary tracking-widest uppercase">ENTRADA PRINCIPAL / CREDENCIAMENTO</span>
                      <span className="text-[10px] text-muted-foreground mt-1">Acesso Geral à FECOIMP 2026</span>
                    </div>
                    <div className="col-span-3 bg-teal-950/40 border border-teal-500/30 rounded-xl p-4 flex flex-col justify-center items-center text-center">
                      <span className="text-xs font-bold text-teal-400 tracking-wider">SANITÁRIOS</span>
                      <span className="text-[10px] text-teal-300/70 mt-1">Acesso PNE / Fraldário / Toaletes</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          {Object.entries(estandesPorSetor).map(([setor, estandesSetor]) => (
            <Card key={setor}>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-primary" />
                  {setor}
                  <Badge variant="secondary" className="ml-2">
                    {estandesSetor.length} estandes
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 xl:grid-cols-12 gap-2">
                  {estandesSetor.map(estande => {
                    const clipPath = getShapeClipPath(estande.shape)
                    const isPolygon = estande.shape && estande.shape !== 'rectangle'

                    return (
                      <div key={estande.id} className="relative aspect-square">
                        {isPolygon && (
                          <div
                            className={cn(
                              "absolute inset-0 rounded-lg transition-all duration-200",
                              estande.status === 'disponivel' && 'bg-success/30',
                              estande.status === 'reservado' && 'bg-warning/30',
                              estande.status === 'vendido' && 'bg-primary/30',
                              estande.status === 'bloqueado' && 'bg-muted-foreground/20'
                            )}
                            style={{ clipPath }}
                          />
                        )}
                        <button
                          onClick={() => handleEstandeClick(estande)}
                          className={cn(
                            "w-full h-full flex flex-col items-center justify-center p-1 transition-all duration-200",
                            "hover:scale-105 hover:shadow-md cursor-pointer",
                            isPolygon
                              ? cn("bg-transparent border-0 relative z-10", statusConfig[estande.status].textColor)
                              : cn("rounded-lg border-2", statusConfig[estande.status].bgColor)
                          )}
                          style={isPolygon ? { clipPath } : undefined}
                          title={`${estande.numero} - ${statusConfig[estande.status].label}${isPolygon ? ` [${estande.shape}]` : ''}`}
                        >
                          <span className="font-bold text-xs sm:text-sm">{estande.numero}</span>
                          <span className="text-[10px] opacity-70">{estande.metragem}m²</span>
                          {isPolygon && (
                            <span className="text-[9px] opacity-50 leading-none">{getShapeLabel(estande.shape)}</span>
                          )}
                        </button>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          ))}
          
          {Object.keys(estandesPorSetor).length === 0 && (
            <Card>
              <CardContent className="py-12 text-center">
                <Filter className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground">
                  Nenhum estande encontrado com os filtros selecionados.
                </p>
                <Button variant="link" onClick={clearFilters} className="mt-2">
                  Limpar filtros
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      )}
      
      {/* Estande Detail Sheet */}
      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent className="sm:max-w-lg overflow-y-auto">
          {selectedEstande && (
            <>
              <SheetHeader>
                <SheetTitle className="flex items-center gap-3">
                  <div className={cn(
                    "w-12 h-12 rounded-lg flex items-center justify-center font-bold text-lg",
                    statusConfig[selectedEstande.status].bgColor
                  )}>
                    {selectedEstande.numero}
                  </div>
                  <div>
                    <div className="text-xl font-bold">Estande {selectedEstande.numero}</div>
                    <Badge className={cn("mt-1", statusConfig[selectedEstande.status].bgColor)}>
                      {statusConfig[selectedEstande.status].label}
                    </Badge>
                  </div>
                </SheetTitle>
                <SheetDescription>
                  Detalhes e ações do estande
                </SheetDescription>
              </SheetHeader>
              
              <div className="mt-6 space-y-6">
                {/* Info Grid */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground">Setor</p>
                      <p className="font-medium">{selectedEstande.setor}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <FileText className="w-5 h-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground">Metragem</p>
                      <p className="font-medium">{selectedEstande.metragem}m²</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-5 h-5 mt-0.5 flex items-center justify-center text-muted-foreground">
                      <svg viewBox="0 0 20 20" className="w-5 h-5" fill="currentColor">
                        {selectedEstande.shape === 'triangle' ? (
                          <polygon points="10,2 18,18 2,18" />
                        ) : selectedEstande.shape === 'parallelogram' ? (
                          <polygon points="5,2 18,2 15,18 2,18" />
                        ) : selectedEstande.shape === 'trapezoid' ? (
                          <polygon points="5,2 15,2 18,18 2,18" />
                        ) : (
                          <rect x="2" y="3" width="16" height="14" rx="2" />
                        )}
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Formato</p>
                      <p className="font-medium">
                        {selectedEstande.shape === 'triangle' ? 'Triângulo' :
                         selectedEstande.shape === 'parallelogram' ? 'Paralelogramo' :
                         selectedEstande.shape === 'trapezoid' ? 'Trapézio' :
                         'Retângulo'}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <DollarSign className="w-5 h-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground">Valor</p>
                      <p className="font-medium">{formatCurrency(selectedEstande.valor)}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <User className="w-5 h-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground">Responsável</p>
                      <p className="font-medium">{selectedEstande.responsavelComercial}</p>
                    </div>
                  </div>
                  {selectedEstande.dataReserva && (
                    <div className="flex items-start gap-3 col-span-2">
                      <Calendar className="w-5 h-5 text-muted-foreground mt-0.5" />
                      <div>
                        <p className="text-sm text-muted-foreground">Data da Reserva</p>
                        <p className="font-medium">
                          {new Date(selectedEstande.dataReserva).toLocaleDateString('pt-BR')}
                        </p>
                      </div>
                    </div>
                  )}
                  {selectedEstande.empresaId && (
                    <div className="flex items-start gap-3 col-span-2">
                      <Building2 className="w-5 h-5 text-muted-foreground mt-0.5" />
                      <div>
                        <p className="text-sm text-muted-foreground">Empresa Vinculada</p>
                        <p className="font-medium">
                          {empresas.find(e => e.id === selectedEstande.empresaId)?.nome || 'N/A'}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
                
                {/* Observações */}
                {selectedEstande.observacoes && (
                  <>
                    <Separator />
                    <div>
                      <p className="text-sm text-muted-foreground mb-2">Observações</p>
                      <p className="text-sm bg-muted p-3 rounded-lg">{selectedEstande.observacoes}</p>
                    </div>
                  </>
                )}
                
                <Separator />
                
                {/* Actions */}
                <div className="space-y-3">
                  <p className="text-sm font-medium text-muted-foreground">Ações</p>
                  
                  <div className="grid grid-cols-2 gap-2">
                    {selectedEstande.status !== 'reservado' && selectedEstande.status !== 'bloqueado' && (
                      <Button 
                        variant="outline" 
                        className="gap-2 border-warning text-warning hover:bg-warning/10"
                        onClick={() => handleStatusChange('reservado')}
                      >
                        <Check className="w-4 h-4" />
                        Reservar
                      </Button>
                    )}
                    
                    {selectedEstande.status !== 'vendido' && selectedEstande.status !== 'bloqueado' && (
                      <Button 
                        className="gap-2 bg-primary hover:bg-primary/90"
                        onClick={() => handleStatusChange('vendido')}
                      >
                        <Check className="w-4 h-4" />
                        Marcar Vendido
                      </Button>
                    )}
                    
                    {selectedEstande.status !== 'bloqueado' && (
                      <Button 
                        variant="outline" 
                        className="gap-2"
                        onClick={() => handleStatusChange('bloqueado')}
                      >
                        <Lock className="w-4 h-4" />
                        Bloquear
                      </Button>
                    )}
                    
                    {selectedEstande.status !== 'disponivel' && (
                      <Button 
                        variant="outline" 
                        className="gap-2 border-success text-success hover:bg-success/10"
                        onClick={() => handleStatusChange('disponivel')}
                      >
                        <Unlock className="w-4 h-4" />
                        Liberar
                      </Button>
                    )}
                    
                    <Button variant="outline" className="gap-2 col-span-2">
                      <Link2 className="w-4 h-4" />
                      Vincular Empresa
                    </Button>
                  </div>
                </div>
                
                <Separator />
                
                {/* Add note */}
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">Adicionar Observação</p>
                  <Textarea placeholder="Digite uma observação..." rows={3} />
                  <Button variant="secondary" size="sm" className="w-full">
                    Salvar Observação
                  </Button>
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  )
}
