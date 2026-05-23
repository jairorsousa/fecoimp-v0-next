'use client'

import { useState } from 'react'
import { 
  Trophy, 
  Building2, 
  User, 
  DollarSign,
  CheckCircle,
  Clock,
  FileText,
  Plus,
  Eye,
  Edit
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Separator } from '@/components/ui/separator'
import { cn } from '@/lib/utils'
import { 
  generatePatrocinadores, 
  generateContrapartidas,
  cotasValores,
  type Patrocinador,
  type PatrocinadorCota 
} from '@/lib/mock-data'

const cotaConfig: Record<PatrocinadorCota, { label: string; color: string; icon: string }> = {
  bronze: { label: 'Bronze', color: 'bg-amber-600/20 text-amber-700 border-amber-600/30', icon: '🥉' },
  prata: { label: 'Prata', color: 'bg-slate-400/20 text-slate-600 border-slate-400/30', icon: '🥈' },
  ouro: { label: 'Ouro', color: 'bg-yellow-500/20 text-yellow-700 border-yellow-500/30', icon: '🥇' },
  diamante: { label: 'Diamante', color: 'bg-cyan-500/20 text-cyan-700 border-cyan-500/30', icon: '💎' },
}

function formatCurrency(value: number) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(value)
}

export function Patrocinadores() {
  const [patrocinadores] = useState<Patrocinador[]>(() => generatePatrocinadores())
  const [contrapartidas] = useState(() => generateContrapartidas())
  const [selectedPatrocinador, setSelectedPatrocinador] = useState<Patrocinador | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)
  
  const handleViewDetails = (patrocinador: Patrocinador) => {
    setSelectedPatrocinador(patrocinador)
    setDialogOpen(true)
  }
  
  // Stats
  const totalArrecadado = patrocinadores
    .filter(p => p.status === 'Confirmado')
    .reduce((acc, p) => acc + p.valor, 0)
  
  const totalPotencial = patrocinadores.reduce((acc, p) => acc + p.valor, 0)
  
  const cotasStats = (Object.keys(cotasValores) as PatrocinadorCota[]).map(cota => ({
    cota,
    quantidade: patrocinadores.filter(p => p.cota === cota).length,
    valor: patrocinadores.filter(p => p.cota === cota).reduce((acc, p) => acc + p.valor, 0)
  }))
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-foreground tracking-tight">
            PATROCINADORES
          </h1>
          <p className="text-muted-foreground mt-1">
            Gerencie as cotas de patrocínio do evento
          </p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          Novo Patrocinador
        </Button>
      </div>
      
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-success/10 rounded-xl">
                <DollarSign className="w-6 h-6 text-success" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Arrecadado</p>
                <p className="text-2xl font-bold text-success">{formatCurrency(totalArrecadado)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-primary/10 rounded-xl">
                <Trophy className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Potencial</p>
                <p className="text-2xl font-bold">{formatCurrency(totalPotencial)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-warning/10 rounded-xl">
                <Building2 className="w-6 h-6 text-warning" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Patrocinadores</p>
                <p className="text-2xl font-bold">{patrocinadores.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Cotas Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {cotasStats.reverse().map(({ cota, quantidade, valor }) => (
          <Card key={cota} className={cn("border-2", cotaConfig[cota].color.replace('bg-', 'border-').split(' ')[0])}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <Badge className={cotaConfig[cota].color}>
                  {cotaConfig[cota].label}
                </Badge>
                <span className="text-2xl">{cotaConfig[cota].icon}</span>
              </div>
              <p className="text-xs text-muted-foreground">
                Valor: {formatCurrency(cotasValores[cota])}
              </p>
              <p className="text-lg font-bold mt-1">{quantidade} patrocinador(es)</p>
              <p className="text-sm text-muted-foreground">{formatCurrency(valor)}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      
      {/* Patrocinadores List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {patrocinadores.map(patrocinador => {
          const patrocinadorContrapartidas = contrapartidas.filter(
            c => patrocinador.contrapartidasIds.includes(c.id)
          )
          const concluidas = patrocinadorContrapartidas.filter(
            c => c.status === 'concluido' || c.status === 'publicado'
          ).length
          const progressPercent = patrocinadorContrapartidas.length > 0 
            ? (concluidas / patrocinadorContrapartidas.length) * 100 
            : 0
          
          return (
            <Card key={patrocinador.id} className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-2">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Building2 className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-base">{patrocinador.empresaNome}</CardTitle>
                      <Badge className={cn("mt-1", cotaConfig[patrocinador.cota].color)}>
                        {cotaConfig[patrocinador.cota].label}
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Valor:</span>
                  <span className="font-bold">{formatCurrency(patrocinador.valor)}</span>
                </div>
                
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Status:</span>
                  <Badge variant={patrocinador.status === 'Confirmado' ? 'default' : 'secondary'} 
                    className={patrocinador.status === 'Confirmado' ? 'bg-success hover:bg-success/90' : ''}>
                    {patrocinador.status === 'Confirmado' ? (
                      <CheckCircle className="w-3 h-3 mr-1" />
                    ) : (
                      <Clock className="w-3 h-3 mr-1" />
                    )}
                    {patrocinador.status}
                  </Badge>
                </div>
                
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <User className="w-4 h-4" />
                  <span>{patrocinador.responsavel}</span>
                </div>
                
                <Separator />
                
                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-muted-foreground">Contrapartidas</span>
                    <span className="font-medium">{concluidas}/{patrocinadorContrapartidas.length}</span>
                  </div>
                  <Progress value={progressPercent} className="h-2" />
                </div>
                
                <div className="flex gap-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1 gap-1"
                    onClick={() => handleViewDetails(patrocinador)}
                  >
                    <Eye className="w-3 h-3" />
                    Detalhes
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1 gap-1">
                    <Edit className="w-3 h-3" />
                    Editar
                  </Button>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
      
      {/* Detail Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-lg">
          {selectedPatrocinador && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Trophy className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <div>{selectedPatrocinador.empresaNome}</div>
                    <Badge className={cn("mt-1", cotaConfig[selectedPatrocinador.cota].color)}>
                      {cotaConfig[selectedPatrocinador.cota].label} - {formatCurrency(selectedPatrocinador.valor)}
                    </Badge>
                  </div>
                </DialogTitle>
                <DialogDescription>
                  Detalhes do patrocínio e contrapartidas
                </DialogDescription>
              </DialogHeader>
              
              <div className="space-y-4 mt-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground">Status</p>
                    <Badge variant={selectedPatrocinador.status === 'Confirmado' ? 'default' : 'secondary'}
                      className={selectedPatrocinador.status === 'Confirmado' ? 'bg-success hover:bg-success/90 mt-1' : 'mt-1'}>
                      {selectedPatrocinador.status}
                    </Badge>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Responsável</p>
                    <p className="font-medium">{selectedPatrocinador.responsavel}</p>
                  </div>
                </div>
                
                <Separator />
                
                <div>
                  <p className="text-sm font-medium mb-3">Contrapartidas Vinculadas</p>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {contrapartidas
                      .filter(c => selectedPatrocinador.contrapartidasIds.includes(c.id))
                      .map(cp => (
                        <div key={cp.id} className="flex items-center justify-between p-2 bg-muted/50 rounded-lg">
                          <div className="flex items-center gap-2">
                            <FileText className="w-4 h-4 text-muted-foreground" />
                            <span className="text-sm">{cp.nome}</span>
                          </div>
                          <Badge variant="outline" className="text-xs">
                            {cp.status.replace('_', ' ')}
                          </Badge>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
