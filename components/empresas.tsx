'use client'

import { useState, useMemo } from 'react'
import { 
  Search, 
  Plus,
  Eye,
  Edit,
  Link2,
  MessageSquare,
  Building2,
  Phone,
  Mail,
  User,
  DollarSign,
  MapPin,
  MoreHorizontal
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Separator } from '@/components/ui/separator'
import { cn } from '@/lib/utils'
import { generateEmpresas, setores, type Empresa } from '@/lib/mock-data'

const statusColorMap: Record<string, string> = {
  'Cliente ativo': 'bg-success/20 text-success border-success/30',
  'Em negociação': 'bg-warning/20 text-warning border-warning/30',
  'Proposta enviada': 'bg-primary/20 text-primary border-primary/30',
  'Novo lead': 'bg-secondary text-secondary-foreground',
  'Reserva confirmada': 'bg-success/20 text-success border-success/30',
}

function formatCurrency(value: number) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(value)
}

export function Empresas() {
  const [empresas] = useState<Empresa[]>(() => generateEmpresas())
  const [searchTerm, setSearchTerm] = useState('')
  const [filterSegmento, setFilterSegmento] = useState<string>('todos')
  const [filterStatus, setFilterStatus] = useState<string>('todos')
  const [selectedEmpresa, setSelectedEmpresa] = useState<Empresa | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)
  
  const statusOptions = [...new Set(empresas.map(e => e.statusComercial))]
  
  const filteredEmpresas = useMemo(() => {
    return empresas.filter(empresa => {
      const matchesSearch = 
        empresa.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
        empresa.cnpj.includes(searchTerm) ||
        empresa.responsavel.toLowerCase().includes(searchTerm.toLowerCase())
      
      const matchesSegmento = filterSegmento === 'todos' || empresa.segmento === filterSegmento
      const matchesStatus = filterStatus === 'todos' || empresa.statusComercial === filterStatus
      
      return matchesSearch && matchesSegmento && matchesStatus
    })
  }, [empresas, searchTerm, filterSegmento, filterStatus])
  
  const handleViewDetails = (empresa: Empresa) => {
    setSelectedEmpresa(empresa)
    setDialogOpen(true)
  }
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-foreground tracking-tight">
            EMPRESAS / EXPOSITORES
          </h1>
          <p className="text-muted-foreground mt-1">
            Gerencie empresas interessadas e expositoras do evento
          </p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          Nova Empresa
        </Button>
      </div>
      
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Building2 className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">{empresas.length}</p>
                <p className="text-xs text-muted-foreground">Total de Empresas</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-success/10 rounded-lg">
                <Building2 className="w-5 h-5 text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold">
                  {empresas.filter(e => e.statusComercial === 'Cliente ativo').length}
                </p>
                <p className="text-xs text-muted-foreground">Clientes Ativos</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-warning/10 rounded-lg">
                <Building2 className="w-5 h-5 text-warning" />
              </div>
              <div>
                <p className="text-2xl font-bold">
                  {empresas.filter(e => e.statusComercial === 'Em negociação').length}
                </p>
                <p className="text-xs text-muted-foreground">Em Negociação</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <DollarSign className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">
                  {formatCurrency(empresas.reduce((acc, e) => acc + (e.valorNegociado || 0), 0))}
                </p>
                <p className="text-xs text-muted-foreground">Valor Total</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Buscar por nome, CNPJ ou responsável..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterSegmento} onValueChange={setFilterSegmento}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Segmento" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todos">Todos os segmentos</SelectItem>
                {setores.map(setor => (
                  <SelectItem key={setor} value={setor}>{setor}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todos">Todos os status</SelectItem>
                {statusOptions.map(status => (
                  <SelectItem key={status} value={status}>{status}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>
      
      {/* Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Empresa</TableHead>
                  <TableHead className="hidden md:table-cell">CNPJ</TableHead>
                  <TableHead className="hidden lg:table-cell">Segmento</TableHead>
                  <TableHead className="hidden xl:table-cell">Responsável</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="hidden lg:table-cell">Estande</TableHead>
                  <TableHead className="text-right">Valor</TableHead>
                  <TableHead className="w-12"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredEmpresas.map(empresa => (
                  <TableRow key={empresa.id} className="cursor-pointer hover:bg-muted/50">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                          <Building2 className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium">{empresa.nome}</p>
                          <p className="text-xs text-muted-foreground md:hidden">
                            {empresa.segmento}
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="hidden md:table-cell text-muted-foreground">
                      {empresa.cnpj}
                    </TableCell>
                    <TableCell className="hidden lg:table-cell">
                      <Badge variant="outline">{empresa.segmento}</Badge>
                    </TableCell>
                    <TableCell className="hidden xl:table-cell text-muted-foreground">
                      {empresa.responsavel}
                    </TableCell>
                    <TableCell>
                      <Badge className={cn(statusColorMap[empresa.statusComercial] || 'bg-secondary')}>
                        {empresa.statusComercial}
                      </Badge>
                    </TableCell>
                    <TableCell className="hidden lg:table-cell">
                      {empresa.estandeId ? (
                        <Badge variant="outline" className="gap-1">
                          <MapPin className="w-3 h-3" />
                          {empresa.estandeId}
                        </Badge>
                      ) : (
                        <span className="text-muted-foreground">-</span>
                      )}
                    </TableCell>
                    <TableCell className="text-right font-medium">
                      {empresa.valorNegociado ? formatCurrency(empresa.valorNegociado) : '-'}
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleViewDetails(empresa)}>
                            <Eye className="w-4 h-4 mr-2" />
                            Ver Detalhes
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Edit className="w-4 h-4 mr-2" />
                            Editar
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem>
                            <Link2 className="w-4 h-4 mr-2" />
                            Vincular a Estande
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <MessageSquare className="w-4 h-4 mr-2" />
                            Registrar Negociação
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          
          {filteredEmpresas.length === 0 && (
            <div className="py-12 text-center">
              <Building2 className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">
                Nenhuma empresa encontrada com os filtros selecionados.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
      
      {/* Detail Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-lg">
          {selectedEmpresa && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Building2 className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <div>{selectedEmpresa.nome}</div>
                    <Badge className={cn("mt-1", statusColorMap[selectedEmpresa.statusComercial])}>
                      {selectedEmpresa.statusComercial}
                    </Badge>
                  </div>
                </DialogTitle>
                <DialogDescription>
                  Informações detalhadas da empresa
                </DialogDescription>
              </DialogHeader>
              
              <div className="space-y-4 mt-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-start gap-2">
                    <Building2 className="w-4 h-4 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-xs text-muted-foreground">CNPJ</p>
                      <p className="text-sm font-medium">{selectedEmpresa.cnpj}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-xs text-muted-foreground">Segmento</p>
                      <p className="text-sm font-medium">{selectedEmpresa.segmento}</p>
                    </div>
                  </div>
                </div>
                
                <Separator />
                
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">{selectedEmpresa.responsavel}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">{selectedEmpresa.telefone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">{selectedEmpresa.email}</span>
                  </div>
                </div>
                
                <Separator />
                
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-xs text-muted-foreground">Estande Vinculado</p>
                    <p className="font-medium">
                      {selectedEmpresa.estandeId || 'Nenhum'}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">Valor Negociado</p>
                    <p className="text-xl font-bold text-primary">
                      {selectedEmpresa.valorNegociado 
                        ? formatCurrency(selectedEmpresa.valorNegociado)
                        : '-'
                      }
                    </p>
                  </div>
                </div>
                
                <div className="flex gap-2 pt-4">
                  <Button className="flex-1 gap-2">
                    <Edit className="w-4 h-4" />
                    Editar
                  </Button>
                  <Button variant="outline" className="flex-1 gap-2">
                    <Link2 className="w-4 h-4" />
                    Vincular Estande
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
