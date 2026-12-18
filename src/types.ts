export type NavSection =
  | 'dashboard'
  | 'procedimentos'
  | 'formularios'
  | 'riscos'
  | 'calibracao'
  | 'matriz-competencias'
  | 'treinamentos'
  | 'informativos'
  | 'central-qualidade';

export type UserRole = 'qualidade' | 'gestor' | 'colaborador';

export interface UserProfile {
  nome: string;
  email: string;
  cpf: string; // Ex: '028.914.556-32' (Chave de autenticação primária)
  matricula: string; // Chapa da folha de pagamento (ex: 'SAR-0010')
  cargo: string;
  setor: string;
  unidade: string;
  role: UserRole;
  supervisorImediato?: {
    nome: string;
    cargo: string;
    email: string;
  };
  procedimentosLiberados?: string[]; // Códigos/títulos autorizados pela Matriz de Cargos e Competências
}

// 1. Procedimentos (Books, GRDs, Políticas)
export type TipoProcedimento = 'Book' | 'GRD' | 'Política';

export interface ProcedimentoItem {
  id: string;
  codigo: string;
  titulo: string;
  tipo: TipoProcedimento;
  area: string;
  setor: string;
  assunto: string;
  revisaoAtual: string;
  dataRevisao: string;
  responsavel: string;
  status: 'Vigente' | 'Em Revisão' | 'Aguardando Assinaturas' | 'Obsoleto';
  descricao: string;
  arquivoUrl?: string;
  tamanho?: string;
  tags: string[];
  // Requisitos ISO 9001:2015 (Lista Mestra & Controle Documental)
  elaborador?: string;
  aprovador?: string;
  proximaAnaliseCritica?: string;
  periodicidadeRevisaoMeses?: number;
  postoAplicavel?: ('Oficina Mecânica' | 'Motoristas / Tráfego' | 'Abastecimento / Pista' | 'Almoxarifado' | 'Geral')[];
}

export type MotivoRevisaoProcedimento =
  | 'mudanca_processo'
  | 'mudanca_responsabilidades'
  | 'atualizacao_legislativa'
  | 'melhoria_continua'
  | 'outro';

export interface SolicitacaoRevisaoProcedimento {
  id: string;
  procedimentoId: string;
  codigoProcedimento: string;
  tituloProcedimento: string;
  tipoProcedimento: TipoProcedimento;
  motivo: MotivoRevisaoProcedimento;
  motivoOutroTexto?: string;
  oQueDeveSerRevisado: string;
  oQueRevisar?: string;
  justificativa: string;
  solicitanteNome: string;
  solicitanteEmail?: string;
  solicitanteCargo?: string;
  solicitanteSetor: string;
  solicitanteUnidade?: string;
  dataSolicitacao: string;
  status: 'Pendente Validação' | 'Em Análise Qualidade' | 'Aprovado para Assinatura' | 'Reprovado' | 'Concluído' | 'Pendente' | 'Aprovado';
  parecerQualidade?: string;
  analisadoPor?: string;
  dataAnalise?: string;
  assinaturasNecessarias?: string[];
  assinaturasColetadas?: string[];
}

// 2. Formulários
export interface FormularioItem {
  id: string;
  codigo: string;
  titulo: string;
  area: string;
  setor: string;
  revisaoAtual: string;
  dataAprovacao: string;
  formato: 'PDF' | 'Excel' | 'Word' | 'Sistema (Online)';
  status: 'Vigente' | 'Em Revisão' | 'Excluído / Obsoleto';
  descricao: string;
  arquivoUrl?: string;
  sistemaDestino?: string;
}

export type MotivoFormulario =
  | 'mudanca_processo'
  | 'formulario_passou_sistema'
  | 'obsolescencia'
  | 'ajuste_campos'
  | 'outro';

export interface SolicitacaoFormulario {
  id: string;
  formularioId: string;
  codigoFormulario: string;
  tituloFormulario: string;
  tipoAcao: 'Alteracao' | 'Exclusao';
  motivo: MotivoFormulario;
  motivoOutroTexto?: string;
  oQueRevisarOuExcluir: string;
  sistemaDestino?: string;
  solicitanteNome: string;
  solicitanteEmail: string;
  solicitanteSetor: string;
  dataSolicitacao: string;
  status: 'Pendente Validação' | 'Aprovado' | 'Reprovado' | 'Concluído';
  parecerQualidade?: string;
  dataAnalise?: string;
}

// 3. Riscos (Asana & SGQ - SGI 676/17)
export type NivelRisco = 'Crítico' | 'Alto' | 'Médio' | 'Baixo';
export type StatusRisco = 'Identificado' | 'Em Tratamento' | 'Controlado' | 'Vencido';
export type TratativaRisco = 'ABRIR PLANO DE AÇÃO' | 'ACOMPANHAR' | 'ABRIR FOLHA DE OCORRÊNCIA';
export type StatusAcaoAsana = 'Não Aberta' | 'Em Andamento' | 'Concluído' | 'Vencido' | 'Aguardando Aprovação';

export interface RiscoItem {
  id: string;
  codigo: string;
  unidade: string;
  setor: string;
  processo: string; // ou processoCritico
  processoCritico?: string;
  riscoRelacionado?: string;
  descricaoRisco: string;
  consequencia?: string;
  prevencao?: string;
  mitigacao?: string;
  causaRaiz?: string;
  impactoPotencial?: string;
  
  // Matriz GUT
  gravidade: number; // 1-5
  urgencia: number;  // 1-5
  tendencia: number; // 1-5
  gutTotal: number;  // G x U x T
  
  // Matriz NPR (Nível de Prioridade de Risco)
  deteccao: number;      // 1-3
  classificacao: number;  // 1-3
  frequencia: number;     // 1-3
  npr: number;           // D x C x F
  
  nivelRisco: NivelRisco;
  probabilidade?: number; // compatibilidade
  impacto?: number;       // compatibilidade
  
  tratativa: TratativaRisco;
  referencia?: string;
  referenciaPlano?: string;
  
  // Asana e Gestão de Planos de Ação
  temPlanoAcao: boolean;
  planoAcaoDescricao?: string;
  responsavelAcao: string;
  emailResponsavel: string;
  dataLimite: string;
  status: StatusRisco;
  idAsana?: string;
  linkAsana?: string;
  statusAsana?: StatusAcaoAsana;
  dataAberturaAsana?: string;
  dataConclusaoAsana?: string;
  ultimaNotificacaoEmail?: string;
}

// 4. Calibração de Equipamentos
export type StatusCalibracao = 'Válido' | 'A Vencer (30d)' | 'Vencido' | 'Em Calibração';

export interface CalibracaoItem {
  id: string;
  unidade: string;
  setor: string;
  tagEquipamento: string;
  nomeEquipamento: string;
  marcaModelo: string;
  numeroSerie: string;
  faixaMedicao: string;
  criterioAceitacao: string;
  frequenciaMeses: number;
  dataUltimaCalibracao: string;
  dataVencimento: string;
  numeroCertificado: string;
  laboratorioCalibrador: string;
  numeroOS: string;
  status: StatusCalibracao;
  responsavel: string;
  emailResponsavel: string;
  certificadoUrl?: string;
  osUrl?: string;
  ultimaNotificacaoEmail?: string;
}

// 5. Auditoria e Controle de Treinamentos (Base Real Saritur)
export type StatusTreinamentoAuditoria = 'Pendente' | 'OK' | 'Incompleto' | 'Conforme' | 'Crítico';

export interface TreinamentoAuditRegistro {
  id: string;
  matricula: string;
  nome: string;
  funcao: string;
  unidade: string;
  admissao: string;
  pendencias: string[];
  dataConferencia: string;
  status: StatusTreinamentoAuditoria;
  observacao?: string;
  concluidoEm?: string;
}

export interface TreinamentoRegistro {
  nomeTreinamento: string;
  status: 'Realizado' | 'Pendente' | 'Vencido';
  dataConclusao?: string;
  cargaHoraria?: string;
  frequencia?: string;
}

export interface ColaboradorTreinamentoAudit {
  id: string;
  matricula: string;
  nome: string;
  cargo: string;
  setor: string;
  unidade: string;
  dataAdmissao: string;
  semanaAuditoria: string;
  statusConformidade: 'Conforme' | 'Pendente' | 'Crítico';
  treinamentosObrigatorios: TreinamentoRegistro[];
  observacaoAuditoria?: string;
}

// 6. Informativos
export interface InformativoItem {
  id: string;
  codigo: string;
  titulo: string;
  assunto?: string;
  dataPublicacao: string;
  autorNome?: string;
  autorCargo?: string;
  autorSetor?: string;
  descricao?: string;
  textoConteudo?: string;
  destaques?: string[];
  publicoAlvo?: string;
  status?: 'Aguardando Aprovação' | 'Publicado' | 'Arquivado';
  categoria: string;
  canaisDivulgacao?: string[];
  imagemDestaqueUrl?: string;
  visualizacoes?: number;
}

export interface SolicitacaoInformativo {
  id: string;
  tituloSugerido: string;
  temaPrincipal: string;
  publicoAlvo: string;
  canalDivulgacao: string;
  justificativaNecessidade: string;
  conteudoPretendido?: string;
  solicitanteNome: string;
  solicitanteEmail: string;
  solicitanteSetor: string;
  dataSolicitacao: string;
  status: 'Em Análise' | 'Aprovado' | 'Reprovado' | 'Publicado';
  parecerQualidade?: string;
  dataAnalise?: string;
}

// Notificações para o sininho
export interface NotificationBadgeItem {
  id: string;
  tipo: 'procedimento' | 'formulario' | 'risco_vencido' | 'calibracao_vencida' | 'informativo' | 'treinamento';
  titulo: string;
  descricao: string;
  data: string;
  urgencia: 'alta' | 'media' | 'baixa';
  lido: boolean;
  linkSection: NavSection;
  referenciaId: string;
}

// ISO 9001:2015 - Cláusula 7.3 & 7.5.3 (Evidência Auditável de Conscientização / Ciência de Leitura)
export interface TermoCienciaRegistro {
  id: string;
  documentoId: string;
  codigoDocumento: string;
  tituloDocumento: string;
  revisao: string;
  tipoDocumento: 'Procedimento' | 'Formulário';
  colaboradorNome: string;
  colaboradorMatricula?: string;
  colaboradorCargo: string;
  colaboradorSetor: string;
  colaboradorUnidade: string;
  dataHora: string;
  declaracao: string;
  origemAcesso: 'Portal Web' | 'QR Code Mobile Garagem';
}

export type PostoGaragem =
  | 'todos'
  | 'oficina'
  | 'trafego'
  | 'abastecimento'
  | 'almoxarifado';

// ISO 9001:2015 - Cláusula 7.2 (Competência & Avaliação de Eficácia de Treinamentos)
export interface QuestaoProvaTreinamento {
  id: string;
  pergunta: string;
  alternativas: string[];
  respostaCorreta: number; // Índice 0-3
  explicacao: string;
  topicoProcesso: string;
}

export interface ProvaTreinamento {
  id: string;
  treinamentoNome: string;
  procedimentoCodigo: string;
  procedimentoTitulo: string;
  revisao: string;
  descricaoProcessoBase: string;
  notaMinimaAprovacao: number; // Ex: 75%
  questoes: QuestaoProvaTreinamento[];
  confereGestorStatus: 'Aprovada pelo Gestor' | 'Pendente Confere';
  dataCriacao: string;
  responsavelElaboracao: string;
}

export interface ResultadoProvaTreinamento {
  id: string;
  colaboradorId: string;
  colaboradorNome: string;
  colaboradorMatricula: string;
  colaboradorCargo: string;
  colaboradorSetor: string;
  colaboradorUnidade: string;
  gestorImediatoNome: string;
  gestorImediatoEmail: string;
  treinamentoNome: string;
  procedimentoCodigo: string;
  revisao: string;
  dataRealizacao: string;
  totalQuestoes: number;
  acertos: number;
  notaPercentual: number;
  status: 'Aprovado' | 'Reprovado';
  respostasColaborador: Record<string, number>;
  declaracaoCienciaAceita: boolean;
  vistoGestor?: {
    gestorNome: string;
    dataVisto: string;
    observacao?: string;
    homologado: boolean;
  };
  origem: 'Portal Web - Visão Geral' | 'QR Code Mobile Garagem';
}

