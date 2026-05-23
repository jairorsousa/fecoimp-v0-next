'use client'

import { useState } from 'react'
import { 
  DragDropContext, 
  Droppable, 
  Draggable,
  type DropResult 
} from '@hello-pangea/dnd'
import { 
  Building2, 
  User, 
  DollarSign, 
  MapPin,
  ArrowRight,
  Plus,
  MoreHorizontal
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { cn } from '@/lib/utils'
import { generateNegociacoes, type Negociacao, type NegociacaoEtapa } from '@/lib/mock-data'

const etapasConfig: Record<NegociacaoEtapa, { label: string; color: string }> = {
  novo_lead: { label: 'Novo Lead', color: 'bg-secondary' },
  em_contato: { label: 'Em Contato', color: 'bg-primary/20' },
  proposta_enviada: { label: 'Proposta Enviada', color: 'bg-warning/20' },
  reserva_realizada: { label: 'Reserva Realizada', color: 'bg-success/20' },
  contrato_enviado: { label: 'Contrato Enviado', color: 'bg-primary/30' },
  vendido: { label: 'Vendido', color: 'bg-success' },
  perdido: { label: 'Perdido', color: 'bg-destructive/20' },
}

const etapasOrder: NegociacaoEtapa[] = [
  'novo_lead',
  'em_contato',
  'proposta_enviada',
  'reserva_realizada',
  'contrato_enviado',
  'vendido',
  'perdido'
]

function formatCurrency(value: number) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(value)
}

interface KanbanCardProps {
  negociacao: Negociacao
  index: number
}

function KanbanCard({ negociacao, index }: KanbanCardProps) {
  return (
    <Draggable draggableId={negociacao.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={cn(
            "bg-card rounded-lg border border-border p-3 mb-2 shadow-sm",
            "hover:shadow-md transition-shadow cursor-grab active:cursor-grabbing",
            snapshot.isDragging && "shadow-lg rotate-2"
          )}
        >
          <div className="flex items-start justify-between gap-2 mb-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <Building2 className="w-4 h-4 text-primary" />
              </div>
              <div>
                <p className="font-medium text-sm leading-tight">{negociacao.empresaNome}</p>
                <Badge variant="outline" className="text-[10px] mt-0.5">
                  {negociacao.segmento}
                </Badge>
              </div>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="w-6 h-6">
                  <MoreHorizontal className="w-3 h-3" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>Ver detalhes</DropdownMenuItem>
                <DropdownMenuItem>Editar</DropdownMenuItem>
                <DropdownMenuItem className="text-destructive">Arquivar</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          
          <div className="space-y-1.5 text-xs text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <DollarSign className="w-3 h-3" />
              <span className="font-semibold text-foreground">
                {formatCurrency(negociacao.valorEstimado)}
              </span>
            </div>
            
            {negociacao.estandeInteresse && (
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3 h-3" />
                <span>Estande {negociacao.estandeInteresse}</span>
              </div>
            )}
            
            <div className="flex items-center gap-1.5">
              <User className="w-3 h-3" />
              <span>{negociacao.responsavelComercial}</span>
            </div>
          </div>
          
          <div className="mt-3 pt-2 border-t border-border">
            <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
              <ArrowRight className="w-3 h-3" />
              <span className="truncate">{negociacao.proximaAcao}</span>
            </div>
          </div>
        </div>
      )}
    </Draggable>
  )
}

interface KanbanColumnProps {
  etapa: NegociacaoEtapa
  negociacoes: Negociacao[]
  totalValue: number
}

function KanbanColumn({ etapa, negociacoes, totalValue }: KanbanColumnProps) {
  const config = etapasConfig[etapa]
  
  return (
    <div className="flex flex-col min-w-[280px] max-w-[280px]">
      <div className={cn(
        "rounded-t-lg px-3 py-2 border border-b-0 border-border",
        config.color
      )}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-sm">{config.label}</h3>
            <Badge variant="secondary" className="text-xs">
              {negociacoes.length}
            </Badge>
          </div>
          <Button variant="ghost" size="icon" className="w-6 h-6">
            <Plus className="w-3 h-3" />
          </Button>
        </div>
        <p className="text-xs text-muted-foreground mt-1">
          {formatCurrency(totalValue)}
        </p>
      </div>
      
      <Droppable droppableId={etapa}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={cn(
              "flex-1 p-2 rounded-b-lg border border-t-0 border-border bg-muted/30 min-h-[400px]",
              snapshot.isDraggingOver && "bg-primary/5"
            )}
          >
            {negociacoes.map((negociacao, index) => (
              <KanbanCard key={negociacao.id} negociacao={negociacao} index={index} />
            ))}
            {provided.placeholder}
            
            {negociacoes.length === 0 && (
              <div className="flex items-center justify-center h-24 text-xs text-muted-foreground border-2 border-dashed border-border rounded-lg">
                Arraste cards aqui
              </div>
            )}
          </div>
        )}
      </Droppable>
    </div>
  )
}

export function Negociacoes() {
  const [negociacoes, setNegociacoes] = useState<Negociacao[]>(() => generateNegociacoes())
  
  const handleDragEnd = (result: DropResult) => {
    const { destination, source, draggableId } = result
    
    if (!destination) return
    if (destination.droppableId === source.droppableId && destination.index === source.index) return
    
    const newEtapa = destination.droppableId as NegociacaoEtapa
    
    setNegociacoes(prev => 
      prev.map(neg => 
        neg.id === draggableId 
          ? { ...neg, etapa: newEtapa }
          : neg
      )
    )
  }
  
  // Group negociacoes by etapa
  const negociacoesPorEtapa = etapasOrder.reduce((acc, etapa) => {
    acc[etapa] = negociacoes.filter(n => n.etapa === etapa)
    return acc
  }, {} as Record<NegociacaoEtapa, Negociacao[]>)
  
  // Calculate totals
  const totalPipeline = negociacoes
    .filter(n => n.etapa !== 'perdido' && n.etapa !== 'vendido')
    .reduce((acc, n) => acc + n.valorEstimado, 0)
  
  const totalVendido = negociacoes
    .filter(n => n.etapa === 'vendido')
    .reduce((acc, n) => acc + n.valorEstimado, 0)
  
  return (
    <div className="space-y-6 h-full">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-foreground tracking-tight">
            NEGOCIAÇÕES
          </h1>
          <p className="text-muted-foreground mt-1">
            Pipeline de vendas de estandes - arraste os cards entre as etapas
          </p>
        </div>
        <div className="flex gap-4">
          <Card className="px-4 py-2">
            <p className="text-xs text-muted-foreground">Pipeline</p>
            <p className="text-lg font-bold text-primary">{formatCurrency(totalPipeline)}</p>
          </Card>
          <Card className="px-4 py-2 bg-success/10 border-success/20">
            <p className="text-xs text-muted-foreground">Vendido</p>
            <p className="text-lg font-bold text-success">{formatCurrency(totalVendido)}</p>
          </Card>
        </div>
      </div>
      
      {/* Kanban Board */}
      <DragDropContext onDragEnd={handleDragEnd}>
        <div className="overflow-x-auto pb-4">
          <div className="flex gap-4">
            {etapasOrder.map(etapa => (
              <KanbanColumn
                key={etapa}
                etapa={etapa}
                negociacoes={negociacoesPorEtapa[etapa]}
                totalValue={negociacoesPorEtapa[etapa].reduce((acc, n) => acc + n.valorEstimado, 0)}
              />
            ))}
          </div>
        </div>
      </DragDropContext>
    </div>
  )
}
