// Tipos
export type EstandeStatus = 'disponivel' | 'reservado' | 'vendido' | 'bloqueado'
export type NegociacaoEtapa = 'novo_lead' | 'em_contato' | 'proposta_enviada' | 'reserva_realizada' | 'contrato_enviado' | 'vendido' | 'perdido'
export type PatrocinadorCota = 'bronze' | 'prata' | 'ouro' | 'diamante'
export type ContrapartidaStatus = 'pendente' | 'em_producao' | 'aguardando_aprovacao' | 'publicado' | 'concluido'
export type ContrapartidaCategoria = 'midia_online' | 'midia_offline' | 'materiais_graficos'

export interface Estande {
  id: string
  numero: string
  setor: string
  metragem: number
  valor: number
  status: EstandeStatus
  empresaId?: string
  responsavelComercial: string
  dataReserva?: string
  observacoes?: string
  shape?: 'rectangle' | 'parallelogram' | 'triangle' | 'trapezoid'
}

export interface Empresa {
  id: string
  nome: string
  cnpj: string
  segmento: string
  responsavel: string
  telefone: string
  email: string
  statusComercial: string
  estandeId?: string
  valorNegociado?: number
}

export interface Negociacao {
  id: string
  empresaId: string
  empresaNome: string
  segmento: string
  valorEstimado: number
  estandeInteresse?: string
  responsavelComercial: string
  proximaAcao: string
  etapa: NegociacaoEtapa
}

export interface Patrocinador {
  id: string
  empresaNome: string
  cota: PatrocinadorCota
  valor: number
  status: string
  responsavel: string
  contrapartidasIds: string[]
}

export interface Contrapartida {
  id: string
  nome: string
  categoria: ContrapartidaCategoria
  status: ContrapartidaStatus
  patrocinadorId?: string
}

// Setores
export const setores = [
  'Tecnologia',
  'Agronegócio',
  'Indústria',
  'Serviços',
  'Varejo',
  'Saúde',
  'Educação',
  'Construção Civil'
]

// Responsáveis comerciais
export const responsaveisComerciais = [
  'Ana Silva',
  'Carlos Santos',
  'Maria Oliveira',
  'João Costa',
  'Patrícia Lima'
]

// Valores de cotas
export const cotasValores: Record<PatrocinadorCota, number> = {
  bronze: 60000,
  prata: 90000,
  ouro: 150000,
  diamante: 200000
}

// Gerar estandes mockados
export const generateEstandes = (): Estande[] => {
  const estandes: Estande[] = []
  let id = 1
  
  setores.forEach((setor, setorIndex) => {
    const numEstandes = 8 + Math.floor(Math.random() * 5)
    for (let i = 1; i <= numEstandes; i++) {
      const statusOptions: EstandeStatus[] = ['disponivel', 'disponivel', 'disponivel', 'reservado', 'vendido', 'bloqueado']
      const status = statusOptions[Math.floor(Math.random() * statusOptions.length)]
      
      let shape: 'rectangle' | 'parallelogram' | 'triangle' | 'trapezoid' = 'rectangle'
      if (i % 7 === 0) shape = 'triangle'
      else if (i % 8 === 0) shape = 'parallelogram'
      else if (i % 9 === 0) shape = 'trapezoid'

      estandes.push({
        id: `E${id.toString().padStart(3, '0')}`,
        numero: `${String.fromCharCode(65 + setorIndex)}${i.toString().padStart(2, '0')}`,
        setor,
        metragem: [9, 12, 16, 20, 25, 30][Math.floor(Math.random() * 6)],
        valor: [15000, 20000, 25000, 30000, 40000, 50000][Math.floor(Math.random() * 6)],
        status,
        responsavelComercial: responsaveisComerciais[Math.floor(Math.random() * responsaveisComerciais.length)],
        dataReserva: status !== 'disponivel' ? `2026-0${Math.floor(Math.random() * 6) + 1}-${(Math.floor(Math.random() * 28) + 1).toString().padStart(2, '0')}` : undefined,
        observacoes: status === 'bloqueado' ? 'Reservado para organização' : undefined,
        shape
      })
      id++
    }
  })
  
  return estandes
}

// Gerar empresas mockadas
export const generateEmpresas = (): Empresa[] => {
  const empresas: Empresa[] = [
    { id: 'EMP001', nome: 'TechSolutions Brasil', cnpj: '12.345.678/0001-90', segmento: 'Tecnologia', responsavel: 'Roberto Almeida', telefone: '(11) 99999-1234', email: 'contato@techsolutions.com.br', statusComercial: 'Cliente ativo', estandeId: 'E001', valorNegociado: 30000 },
    { id: 'EMP002', nome: 'Agro Norte Ltda', cnpj: '23.456.789/0001-01', segmento: 'Agronegócio', responsavel: 'Fernanda Costa', telefone: '(62) 98888-5678', email: 'comercial@agronorte.com.br', statusComercial: 'Em negociação', valorNegociado: 25000 },
    { id: 'EMP003', nome: 'Indústrias Reunidas SA', cnpj: '34.567.890/0001-12', segmento: 'Indústria', responsavel: 'Marcos Pereira', telefone: '(31) 97777-9012', email: 'marcos@industriasreunidas.com.br', statusComercial: 'Proposta enviada', valorNegociado: 50000 },
    { id: 'EMP004', nome: 'Serviços Integrados ME', cnpj: '45.678.901/0001-23', segmento: 'Serviços', responsavel: 'Juliana Mendes', telefone: '(21) 96666-3456', email: 'juliana@servicosintegrados.com.br', statusComercial: 'Novo lead', valorNegociado: 20000 },
    { id: 'EMP005', nome: 'Varejo Express', cnpj: '56.789.012/0001-34', segmento: 'Varejo', responsavel: 'Pedro Henrique', telefone: '(85) 95555-7890', email: 'pedro@varejoexpress.com.br', statusComercial: 'Cliente ativo', estandeId: 'E015', valorNegociado: 35000 },
    { id: 'EMP006', nome: 'Clínica Vida Saudável', cnpj: '67.890.123/0001-45', segmento: 'Saúde', responsavel: 'Dra. Amanda Rocha', telefone: '(41) 94444-1234', email: 'amanda@vidasaudavel.com.br', statusComercial: 'Em negociação', valorNegociado: 28000 },
    { id: 'EMP007', nome: 'Educação Futuro', cnpj: '78.901.234/0001-56', segmento: 'Educação', responsavel: 'Prof. Ricardo Lima', telefone: '(51) 93333-5678', email: 'ricardo@educacaofuturo.com.br', statusComercial: 'Reserva confirmada', estandeId: 'E025', valorNegociado: 22000 },
    { id: 'EMP008', nome: 'Construtora Progresso', cnpj: '89.012.345/0001-67', segmento: 'Construção Civil', responsavel: 'Eng. Lucas Martins', telefone: '(71) 92222-9012', email: 'lucas@construtoraprogresso.com.br', statusComercial: 'Proposta enviada', valorNegociado: 45000 },
    { id: 'EMP009', nome: 'Digital Marketing Pro', cnpj: '90.123.456/0001-78', segmento: 'Tecnologia', responsavel: 'Camila Souza', telefone: '(11) 91111-3456', email: 'camila@digitalmarketingpro.com.br', statusComercial: 'Novo lead', valorNegociado: 18000 },
    { id: 'EMP010', nome: 'Fazenda Boa Vista', cnpj: '01.234.567/0001-89', segmento: 'Agronegócio', responsavel: 'José Antônio', telefone: '(64) 90000-7890', email: 'jose@fazendaboavista.com.br', statusComercial: 'Cliente ativo', estandeId: 'E030', valorNegociado: 40000 },
    { id: 'EMP011', nome: 'Metalúrgica União', cnpj: '11.222.333/0001-44', segmento: 'Indústria', responsavel: 'Antônio Ferreira', telefone: '(19) 98765-4321', email: 'antonio@metalurgicauniao.com.br', statusComercial: 'Em negociação', valorNegociado: 32000 },
    { id: 'EMP012', nome: 'Consultoria Alpha', cnpj: '22.333.444/0001-55', segmento: 'Serviços', responsavel: 'Beatriz Santos', telefone: '(21) 97654-3210', email: 'beatriz@consultoriaalpha.com.br', statusComercial: 'Proposta enviada', valorNegociado: 24000 },
  ]
  
  return empresas
}

// Gerar negociações mockadas
export const generateNegociacoes = (): Negociacao[] => {
  const negociacoes: Negociacao[] = [
    { id: 'NEG001', empresaId: 'EMP004', empresaNome: 'Serviços Integrados ME', segmento: 'Serviços', valorEstimado: 20000, estandeInteresse: 'D05', responsavelComercial: 'Ana Silva', proximaAcao: 'Enviar proposta comercial', etapa: 'novo_lead' },
    { id: 'NEG002', empresaId: 'EMP009', empresaNome: 'Digital Marketing Pro', segmento: 'Tecnologia', valorEstimado: 18000, estandeInteresse: 'A03', responsavelComercial: 'Carlos Santos', proximaAcao: 'Agendar reunião de apresentação', etapa: 'novo_lead' },
    { id: 'NEG003', empresaId: 'EMP002', empresaNome: 'Agro Norte Ltda', segmento: 'Agronegócio', valorEstimado: 25000, estandeInteresse: 'B08', responsavelComercial: 'Maria Oliveira', proximaAcao: 'Retornar ligação', etapa: 'em_contato' },
    { id: 'NEG004', empresaId: 'EMP006', empresaNome: 'Clínica Vida Saudável', segmento: 'Saúde', valorEstimado: 28000, estandeInteresse: 'F04', responsavelComercial: 'João Costa', proximaAcao: 'Discutir contrapartidas', etapa: 'em_contato' },
    { id: 'NEG005', empresaId: 'EMP011', empresaNome: 'Metalúrgica União', segmento: 'Indústria', valorEstimado: 32000, estandeInteresse: 'C06', responsavelComercial: 'Patrícia Lima', proximaAcao: 'Acompanhar resposta', etapa: 'em_contato' },
    { id: 'NEG006', empresaId: 'EMP003', empresaNome: 'Indústrias Reunidas SA', segmento: 'Indústria', valorEstimado: 50000, estandeInteresse: 'C01', responsavelComercial: 'Ana Silva', proximaAcao: 'Aguardar aprovação diretoria', etapa: 'proposta_enviada' },
    { id: 'NEG007', empresaId: 'EMP008', empresaNome: 'Construtora Progresso', segmento: 'Construção Civil', valorEstimado: 45000, estandeInteresse: 'H02', responsavelComercial: 'Carlos Santos', proximaAcao: 'Negociar desconto', etapa: 'proposta_enviada' },
    { id: 'NEG008', empresaId: 'EMP012', empresaNome: 'Consultoria Alpha', segmento: 'Serviços', valorEstimado: 24000, estandeInteresse: 'D03', responsavelComercial: 'Maria Oliveira', proximaAcao: 'Enviar contrato', etapa: 'proposta_enviada' },
    { id: 'NEG009', empresaId: 'EMP007', empresaNome: 'Educação Futuro', segmento: 'Educação', valorEstimado: 22000, estandeInteresse: 'G05', responsavelComercial: 'João Costa', proximaAcao: 'Confirmar pagamento', etapa: 'reserva_realizada' },
    { id: 'NEG010', empresaId: 'EMP001', empresaNome: 'TechSolutions Brasil', segmento: 'Tecnologia', valorEstimado: 30000, estandeInteresse: 'A01', responsavelComercial: 'Patrícia Lima', proximaAcao: 'Enviar contrato assinado', etapa: 'contrato_enviado' },
    { id: 'NEG011', empresaId: 'EMP005', empresaNome: 'Varejo Express', segmento: 'Varejo', valorEstimado: 35000, estandeInteresse: 'E03', responsavelComercial: 'Ana Silva', proximaAcao: 'Venda concluída', etapa: 'vendido' },
    { id: 'NEG012', empresaId: 'EMP010', empresaNome: 'Fazenda Boa Vista', segmento: 'Agronegócio', valorEstimado: 40000, estandeInteresse: 'B01', responsavelComercial: 'Carlos Santos', proximaAcao: 'Venda concluída', etapa: 'vendido' },
  ]
  
  return negociacoes
}

// Gerar patrocinadores mockados
export const generatePatrocinadores = (): Patrocinador[] => {
  return [
    { id: 'PAT001', empresaNome: 'Banco Regional', cota: 'diamante', valor: 200000, status: 'Confirmado', responsavel: 'Ana Silva', contrapartidasIds: ['CP001', 'CP002', 'CP003', 'CP004', 'CP005'] },
    { id: 'PAT002', empresaNome: 'Energia Verde SA', cota: 'ouro', valor: 150000, status: 'Confirmado', responsavel: 'Carlos Santos', contrapartidasIds: ['CP006', 'CP007', 'CP008', 'CP009'] },
    { id: 'PAT003', empresaNome: 'Telecomunicações Nacional', cota: 'ouro', valor: 150000, status: 'Em negociação', responsavel: 'Maria Oliveira', contrapartidasIds: ['CP010', 'CP011', 'CP012'] },
    { id: 'PAT004', empresaNome: 'Seguros Confiança', cota: 'prata', valor: 90000, status: 'Confirmado', responsavel: 'João Costa', contrapartidasIds: ['CP013', 'CP014'] },
    { id: 'PAT005', empresaNome: 'Transportes Rápido', cota: 'prata', valor: 90000, status: 'Pendente assinatura', responsavel: 'Patrícia Lima', contrapartidasIds: ['CP015', 'CP016'] },
    { id: 'PAT006', empresaNome: 'Alimentos Premium', cota: 'bronze', valor: 60000, status: 'Confirmado', responsavel: 'Ana Silva', contrapartidasIds: ['CP017'] },
    { id: 'PAT007', empresaNome: 'Software Tech', cota: 'bronze', valor: 60000, status: 'Em negociação', responsavel: 'Carlos Santos', contrapartidasIds: ['CP018'] },
  ]
}

// Gerar contrapartidas mockadas
export const generateContrapartidas = (): Contrapartida[] => {
  return [
    // Mídia Online
    { id: 'CP001', nome: 'Post para rede social', categoria: 'midia_online', status: 'concluido', patrocinadorId: 'PAT001' },
    { id: 'CP002', nome: 'Aplicação da logomarca no site da FECOIMP', categoria: 'midia_online', status: 'publicado', patrocinadorId: 'PAT001' },
    { id: 'CP003', nome: 'Vídeo do patrocinador no Instagram', categoria: 'midia_online', status: 'em_producao', patrocinadorId: 'PAT001' },
    { id: 'CP004', nome: 'Convite virtual', categoria: 'midia_online', status: 'aguardando_aprovacao', patrocinadorId: 'PAT001' },
    { id: 'CP005', nome: 'Capa no Facebook', categoria: 'midia_online', status: 'publicado', patrocinadorId: 'PAT001' },
    { id: 'CP006', nome: 'Capa no YouTube', categoria: 'midia_online', status: 'em_producao', patrocinadorId: 'PAT002' },
    { id: 'CP007', nome: 'Citação em releases', categoria: 'midia_online', status: 'concluido', patrocinadorId: 'PAT002' },
    // Mídia Offline
    { id: 'CP008', nome: 'Painel de LED durante o evento', categoria: 'midia_offline', status: 'pendente', patrocinadorId: 'PAT002' },
    { id: 'CP009', nome: 'Inserções em rádio', categoria: 'midia_offline', status: 'em_producao', patrocinadorId: 'PAT002' },
    { id: 'CP010', nome: 'Inserções em TV', categoria: 'midia_offline', status: 'pendente', patrocinadorId: 'PAT003' },
    { id: 'CP011', nome: 'Faixas de rua', categoria: 'midia_offline', status: 'aguardando_aprovacao', patrocinadorId: 'PAT003' },
    { id: 'CP012', nome: 'Backdrop', categoria: 'midia_offline', status: 'em_producao', patrocinadorId: 'PAT003' },
    // Materiais Gráficos
    { id: 'CP013', nome: 'Banner de divulgação', categoria: 'materiais_graficos', status: 'concluido', patrocinadorId: 'PAT004' },
    { id: 'CP014', nome: 'Pórticos de entrada', categoria: 'materiais_graficos', status: 'em_producao', patrocinadorId: 'PAT004' },
    { id: 'CP015', nome: 'Taxidoor', categoria: 'materiais_graficos', status: 'pendente', patrocinadorId: 'PAT005' },
    { id: 'CP016', nome: 'Folder institucional', categoria: 'materiais_graficos', status: 'aguardando_aprovacao', patrocinadorId: 'PAT005' },
    { id: 'CP017', nome: 'Adesivo de chão', categoria: 'materiais_graficos', status: 'concluido', patrocinadorId: 'PAT006' },
    { id: 'CP018', nome: 'Crachá personalizado', categoria: 'materiais_graficos', status: 'pendente', patrocinadorId: 'PAT007' },
  ]
}

// Dados de dashboard
export const dashboardData = {
  totalEstandes: 78,
  estandesDisponiveis: 32,
  estandesReservados: 18,
  estandesVendidos: 24,
  estandesBloqueados: 4,
  receitaConfirmada: 720000,
  receitaNegociacao: 285000,
  empresasExpositoras: 24,
  taxaOcupacao: 59,
  
  // Dados para gráficos
  estandesPorStatus: [
    { status: 'Disponível', quantidade: 32, fill: '#3DBB55' },
    { status: 'Reservado', quantidade: 18, fill: '#FFC72C' },
    { status: 'Vendido', quantidade: 24, fill: '#004A98' },
    { status: 'Bloqueado', quantidade: 4, fill: '#52606D' },
  ],
  
  receitaPorSetor: [
    { setor: 'Tecnologia', receita: 180000 },
    { setor: 'Agronegócio', receita: 145000 },
    { setor: 'Indústria', receita: 120000 },
    { setor: 'Serviços', receita: 95000 },
    { setor: 'Varejo', receita: 85000 },
    { setor: 'Saúde', receita: 55000 },
    { setor: 'Educação', receita: 25000 },
    { setor: 'Construção Civil', receita: 15000 },
  ],
  
  vendasPorSemana: [
    { semana: 'Sem 1', vendas: 4, reservas: 6 },
    { semana: 'Sem 2', vendas: 6, reservas: 4 },
    { semana: 'Sem 3', vendas: 3, reservas: 5 },
    { semana: 'Sem 4', vendas: 8, reservas: 2 },
    { semana: 'Sem 5', vendas: 3, reservas: 1 },
  ],
  
  rankingSetores: [
    { setor: 'Tecnologia', vendidos: 8, reservados: 3 },
    { setor: 'Agronegócio', vendidos: 6, reservados: 4 },
    { setor: 'Indústria', vendidos: 5, reservados: 3 },
    { setor: 'Serviços', vendidos: 3, reservados: 4 },
    { setor: 'Varejo', vendidos: 2, reservados: 4 },
  ],
}

// Dados financeiros
export const financeiroData = {
  receitaTotalPrevista: 1500000,
  receitaConfirmada: 720000,
  valoresEmAberto: 285000,
  valoresRecebidos: 520000,
  
  resumoPorCota: [
    { cota: 'Diamante', quantidade: 1, valorTotal: 200000, recebido: 200000 },
    { cota: 'Ouro', quantidade: 2, valorTotal: 300000, recebido: 150000 },
    { cota: 'Prata', quantidade: 2, valorTotal: 180000, recebido: 90000 },
    { cota: 'Bronze', quantidade: 2, valorTotal: 120000, recebido: 60000 },
  ],
  
  faturas: [
    { id: 'FAT001', empresa: 'Energia Verde SA', valor: 75000, vencimento: '2026-02-15', status: 'pendente' },
    { id: 'FAT002', empresa: 'Telecomunicações Nacional', valor: 150000, vencimento: '2026-02-28', status: 'atrasado' },
    { id: 'FAT003', empresa: 'Transportes Rápido', valor: 45000, vencimento: '2026-03-10', status: 'pendente' },
    { id: 'FAT004', empresa: 'Software Tech', valor: 60000, vencimento: '2026-03-15', status: 'pendente' },
    { id: 'FAT005', empresa: 'Banco Regional', valor: 200000, vencimento: '2026-01-10', status: 'pago' },
    { id: 'FAT006', empresa: 'Alimentos Premium', valor: 60000, vencimento: '2026-01-20', status: 'pago' },
    { id: 'FAT007', empresa: 'Seguros Confiança', valor: 90000, vencimento: '2026-02-05', status: 'pago' },
    { id: 'FAT008', empresa: 'TechSolutions Brasil', valor: 30000, vencimento: '2026-02-20', status: 'pago' },
  ]
}
