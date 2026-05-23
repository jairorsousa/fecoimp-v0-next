'use client'

import { useState, useMemo } from 'react'
import { 
  DollarSign, 
  TrendingUp, 
  AlertCircle,
  CheckCircle,
  Clock,
  Download,
  FileText,
  Search,
  Filter,
  X,
  Calendar
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Input } from '@/components/ui/input'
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
import { cn } from '@/lib/utils'
import { financeiroData } from '@/lib/mock-data'
import { toast } from 'sonner'

function formatCurrency(value: number) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(value)
}



export function Financeiro() {
  const progressPercent = (financeiroData.receitaConfirmada / financeiroData.receitaTotalPrevista) * 100
  
  // State for search and filters
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setFilterStatus] = useState<string>('todos')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')

  // State to simulate registered payments dynamically
  const [invoices, setInvoices] = useState(() => financeiroData.faturas)

  const handleRegisterPayment = (invoiceId: string) => {
    setInvoices(prev =>
      prev.map(inv =>
        inv.id === invoiceId ? { ...inv, status: 'pago' as const } : inv
      )
    )
    toast.success(`Pagamento da fatura ${invoiceId} registrado com sucesso!`)
  }

  // Clear filters
  const handleClearFilters = () => {
    setSearchTerm('')
    setFilterStatus('todos')
    setStartDate('')
    setEndDate('')
    toast.info('Filtros limpos.')
  }

  // Filtered invoices
  const filteredInvoices = useMemo(() => {
    return invoices.filter(invoice => {
      const matchesSearch = invoice.empresa.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            invoice.id.toLowerCase().includes(searchTerm.toLowerCase())
      
      const matchesStatus = statusFilter === 'todos' || invoice.status === statusFilter
      
      let matchesDate = true
      if (startDate) {
        matchesDate = matchesDate && invoice.vencimento >= startDate
      }
      if (endDate) {
        matchesDate = matchesDate && invoice.vencimento <= endDate
      }
      
      return matchesSearch && matchesStatus && matchesDate
    })
  }, [invoices, searchTerm, statusFilter, startDate, endDate])

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-foreground tracking-tight">
            FINANCEIRO
          </h1>
          <p className="text-muted-foreground mt-1">
            Acompanhe receitas, valores em aberto e faturamento
          </p>
        </div>
        <Button className="gap-2">
          <Download className="w-4 h-4" />
          Exportar Relatório
        </Button>
      </div>
      
      {/* Main Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-primary/10 rounded-xl">
                <TrendingUp className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Receita Prevista</p>
                <p className="text-2xl font-bold">{formatCurrency(financeiroData.receitaTotalPrevista)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-success/10 rounded-xl">
                <CheckCircle className="w-6 h-6 text-success" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Receita Confirmada</p>
                <p className="text-2xl font-bold text-success">{formatCurrency(financeiroData.receitaConfirmada)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-warning/10 rounded-xl">
                <Clock className="w-6 h-6 text-warning" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Em Aberto</p>
                <p className="text-2xl font-bold text-warning">{formatCurrency(financeiroData.valoresEmAberto)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-success/10 rounded-xl">
                <DollarSign className="w-6 h-6 text-success" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Recebido</p>
                <p className="text-2xl font-bold text-success">{formatCurrency(financeiroData.valoresRecebidos)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Progress */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold">Meta de Arrecadação</h3>
              <p className="text-sm text-muted-foreground">
                {formatCurrency(financeiroData.receitaConfirmada)} de {formatCurrency(financeiroData.receitaTotalPrevista)}
              </p>
            </div>
            <span className="text-3xl font-bold text-primary">{Math.round(progressPercent)}%</span>
          </div>
          <Progress value={progressPercent} className="h-4" />
        </CardContent>
      </Card>
      
      {/* Controle de Faturas */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <FileText className="w-5 h-5 text-primary" />
            Controle de Faturas
          </CardTitle>
        </CardHeader>
        
        {/* Filtros */}
        <div className="px-6 pb-4 border-b border-border">
          <div className="flex flex-col gap-4">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
              {/* Pesquisa */}
              <div className="relative md:col-span-4">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar por empresa ou ID..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9"
                />
              </div>

              {/* Status */}
              <div className="md:col-span-3">
                <Select value={statusFilter} onValueChange={setFilterStatus}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="todos">Todos os status</SelectItem>
                    <SelectItem value="pendente">Pendente</SelectItem>
                    <SelectItem value="atrasado">Atrasado</SelectItem>
                    <SelectItem value="pago">Pago</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Data Range Inputs */}
              <div className="grid grid-cols-2 gap-2 md:col-span-4 items-center">
                <div className="relative">
                  <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-xs text-muted-foreground font-semibold">
                    De:
                  </span>
                  <Input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="pl-8 text-xs h-9"
                  />
                </div>
                <div className="relative">
                  <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-xs text-muted-foreground font-semibold">
                    Até:
                  </span>
                  <Input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="pl-9 text-xs h-9"
                  />
                </div>
              </div>

              {/* Clear Filters Button */}
              <div className="md:col-span-1">
                {(searchTerm || statusFilter !== 'todos' || startDate || endDate) ? (
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={handleClearFilters}
                    className="w-full h-9 gap-1 text-muted-foreground hover:text-foreground md:aspect-square md:w-9"
                    title="Limpar filtros"
                  >
                    <X className="w-4 h-4" />
                    <span className="md:hidden">Limpar</span>
                  </Button>
                ) : (
                  <div className="w-9 h-9 hidden md:block" />
                )}
              </div>
            </div>
          </div>
        </div>

        <CardContent className={cn(filteredInvoices.length === 0 ? "p-6" : "p-0")}>
          {filteredInvoices.length === 0 ? (
            <div className="py-12 text-center">
              <FileText className="w-12 h-12 mx-auto text-muted-foreground mb-4 opacity-50" />
              <p className="text-muted-foreground font-medium">Nenhuma fatura encontrada</p>
              <p className="text-xs text-muted-foreground mt-1">
                Tente ajustar os filtros ou a pesquisa para encontrar o que procura.
              </p>
              <Button 
                variant="link" 
                onClick={handleClearFilters}
                className="mt-2 text-primary font-semibold text-xs h-auto p-0"
              >
                Limpar todos os filtros
              </Button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="pl-6">ID</TableHead>
                    <TableHead>Empresa</TableHead>
                    <TableHead>Valor</TableHead>
                    <TableHead>Vencimento</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right pr-6">Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredInvoices.map(fatura => (
                    <TableRow key={fatura.id} className="hover:bg-muted/55">
                      <TableCell className="font-mono text-sm pl-6">{fatura.id}</TableCell>
                      <TableCell className="font-medium">{fatura.empresa}</TableCell>
                      <TableCell className="font-bold">{formatCurrency(fatura.valor)}</TableCell>
                      <TableCell>
                        {new Date(fatura.vencimento + 'T00:00:00').toLocaleDateString('pt-BR')}
                      </TableCell>
                      <TableCell>
                        <Badge 
                          variant="outline"
                          className={cn(
                            fatura.status === 'atrasado' && 'bg-destructive/20 text-destructive border-destructive/30',
                            fatura.status === 'pendente' && 'bg-warning/20 text-warning border-warning/30',
                            fatura.status === 'pago' && 'bg-success/20 text-success border-success/30'
                          )}
                        >
                          {fatura.status === 'atrasado' && (
                            <>
                              <AlertCircle className="w-3.5 h-3.5 mr-1" />
                              Atrasado
                            </>
                          )}
                          {fatura.status === 'pendente' && (
                            <>
                              <Clock className="w-3.5 h-3.5 mr-1" />
                              Pendente
                            </>
                          )}
                          {fatura.status === 'pago' && (
                            <>
                              <CheckCircle className="w-3.5 h-3.5 mr-1" />
                              Pago
                            </>
                          )}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right pr-6">
                        {fatura.status === 'pago' ? (
                          <Button 
                            variant="outline" 
                            size="sm"
                            className="gap-1.5 border-success/30 text-success hover:bg-success/10 hover:text-success"
                            onClick={() => toast.success(`Comprovante da fatura ${fatura.id} baixado com sucesso!`)}
                          >
                            <Download className="w-3.5 h-3.5" />
                            Comprovante
                          </Button>
                        ) : (
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleRegisterPayment(fatura.id)}
                          >
                            Registrar Pagamento
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
