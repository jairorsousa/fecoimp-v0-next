'use client'

import { 
  Settings as SettingsIcon, 
  User,
  Building2,
  Calendar,
  MapPin,
  Bell,
  Shield,
  Palette
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export function Configuracoes() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl lg:text-3xl font-bold text-foreground tracking-tight">
          CONFIGURAÇÕES
        </h1>
        <p className="text-muted-foreground mt-1">
          Gerencie as configurações do sistema
        </p>
      </div>
      
      <Tabs defaultValue="evento" className="space-y-6">
        <TabsList>
          <TabsTrigger value="evento" className="gap-2">
            <Calendar className="w-4 h-4" />
            Evento
          </TabsTrigger>
          <TabsTrigger value="usuario" className="gap-2">
            <User className="w-4 h-4" />
            Usuário
          </TabsTrigger>
          <TabsTrigger value="notificacoes" className="gap-2">
            <Bell className="w-4 h-4" />
            Notificações
          </TabsTrigger>
          <TabsTrigger value="sistema" className="gap-2">
            <SettingsIcon className="w-4 h-4" />
            Sistema
          </TabsTrigger>
        </TabsList>
        
        {/* Evento Tab */}
        <TabsContent value="evento">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="w-5 h-5" />
                Informações do Evento
              </CardTitle>
              <CardDescription>
                Configure as informações básicas do evento
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="nome-evento">Nome do Evento</Label>
                  <Input id="nome-evento" defaultValue="FECOIMP 2026" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edicao">Edição</Label>
                  <Input id="edicao" defaultValue="15ª Edição" />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="data-inicio">Data de Início</Label>
                  <Input id="data-inicio" type="date" defaultValue="2026-09-15" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="data-fim">Data de Término</Label>
                  <Input id="data-fim" type="date" defaultValue="2026-09-20" />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="local">Local do Evento</Label>
                <Input id="local" defaultValue="Centro de Convenções" />
              </div>
              
              <Separator />
              
              <div className="space-y-4">
                <h4 className="font-medium flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  Setores do Evento
                </h4>
                <div className="flex flex-wrap gap-2">
                  {['Tecnologia', 'Agronegócio', 'Indústria', 'Serviços', 'Varejo', 'Saúde', 'Educação', 'Construção Civil'].map(setor => (
                    <div key={setor} className="px-3 py-1.5 bg-muted rounded-lg text-sm">
                      {setor}
                    </div>
                  ))}
                </div>
                <Button variant="outline" size="sm">Gerenciar Setores</Button>
              </div>
              
              <div className="flex justify-end">
                <Button>Salvar Alterações</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        {/* Usuário Tab */}
        <TabsContent value="usuario">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5" />
                Perfil do Usuário
              </CardTitle>
              <CardDescription>
                Gerencie suas informações pessoais
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="nome">Nome Completo</Label>
                  <Input id="nome" defaultValue="Ana Silva" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">E-mail</Label>
                  <Input id="email" type="email" defaultValue="ana.silva@fecoimp.com.br" />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="cargo">Cargo</Label>
                  <Input id="cargo" defaultValue="Gerente Comercial" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="telefone">Telefone</Label>
                  <Input id="telefone" defaultValue="(62) 99999-9999" />
                </div>
              </div>
              
              <Separator />
              
              <div className="space-y-4">
                <h4 className="font-medium flex items-center gap-2">
                  <Shield className="w-4 h-4" />
                  Segurança
                </h4>
                <Button variant="outline">Alterar Senha</Button>
              </div>
              
              <div className="flex justify-end">
                <Button>Salvar Perfil</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        {/* Notificações Tab */}
        <TabsContent value="notificacoes">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="w-5 h-5" />
                Preferências de Notificação
              </CardTitle>
              <CardDescription>
                Configure como você deseja receber notificações
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Novas reservas</p>
                    <p className="text-sm text-muted-foreground">Receber notificação quando um estande for reservado</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                
                <Separator />
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Vendas confirmadas</p>
                    <p className="text-sm text-muted-foreground">Receber notificação quando uma venda for confirmada</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                
                <Separator />
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Novos leads</p>
                    <p className="text-sm text-muted-foreground">Receber notificação quando uma nova empresa demonstrar interesse</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                
                <Separator />
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Faturas vencendo</p>
                    <p className="text-sm text-muted-foreground">Receber alerta quando uma fatura estiver próxima do vencimento</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                
                <Separator />
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">E-mail diário</p>
                    <p className="text-sm text-muted-foreground">Receber resumo diário das atividades</p>
                  </div>
                  <Switch />
                </div>
              </div>
              
              <div className="flex justify-end">
                <Button>Salvar Preferências</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        {/* Sistema Tab */}
        <TabsContent value="sistema">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Palette className="w-5 h-5" />
                Aparência e Sistema
              </CardTitle>
              <CardDescription>
                Configure a aparência e comportamento do sistema
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Modo escuro</p>
                    <p className="text-sm text-muted-foreground">Alternar entre tema claro e escuro</p>
                  </div>
                  <Switch />
                </div>
                
                <Separator />
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Sidebar compacta</p>
                    <p className="text-sm text-muted-foreground">Manter a barra lateral sempre recolhida</p>
                  </div>
                  <Switch />
                </div>
                
                <Separator />
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Animações</p>
                    <p className="text-sm text-muted-foreground">Habilitar animações e transições</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </div>
              
              <Separator />
              
              <div className="space-y-2">
                <p className="font-medium">Informações do Sistema</p>
                <div className="text-sm text-muted-foreground space-y-1">
                  <p>Versão: 1.0.0</p>
                  <p>Última atualização: 22/05/2026</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
