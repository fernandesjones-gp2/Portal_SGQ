import React, { useState } from 'react';
import {
  BookOpen,
  ClipboardList,
  ShieldAlert,
  SlidersHorizontal,
  TableProperties,
  GraduationCap,
  Megaphone,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Activity,
  Download,
  BarChart3,
  History,
  FileCheck2,
  QrCode,
  UserCheck,
  Search,
  Users,
} from 'lucide-react';
import {
  NavSection,
  ProcedimentoItem,
  FormularioItem,
  RiscoItem,
  CalibracaoItem,
  ColaboradorTreinamentoAudit,
  UserProfile,
  SolicitacaoRevisaoProcedimento,
  SolicitacaoFormulario,
  ResultadoProvaTreinamento,
  TreinamentoRegistro,
} from '../types';
import { ModalProvaTreinamento } from './ModalProvaTreinamento';
import { ModalConfereGestor } from './ModalConfereGestor';
import { QRCodeGaragensModal } from './QRCodeGaragensModal';

interface DashboardOverviewProps {
  onNavigate: (section: NavSection) => void;
  currentUser: UserProfile;
  procedimentos: ProcedimentoItem[];
  formularios: FormularioItem[];
  riscos: RiscoItem[];
  calibracoes: CalibracaoItem[];
  colaboradoresAudit: ColaboradorTreinamentoAudit[];
  solicitacoesProcedimentos: SolicitacaoRevisaoProcedimento[];
  solicitacoesFormularios: SolicitacaoFormulario[];
  resultadosProvas: ResultadoProvaTreinamento[];
  onConcluirProvaTreinamento: (resultado: ResultadoProvaTreinamento) => void;
  onDarConfereGestor: (resultadoId: string, observacao: string) => void;
  onRegistrarCiencia?: (registro: unknown) => void;
}

export const DashboardOverview: React.FC<DashboardOverviewProps> = ({
  onNavigate,
  currentUser,
  procedimentos,
  formularios,
  riscos,
  calibracoes,
  colaboradoresAudit,
  solicitacoesProcedimentos,
  solicitacoesFormularios,
  resultadosProvas,
  onConcluirProvaTreinamento,
  onDarConfereGestor,
}) => {
  const hoje = new Date().toISOString().split('T')[0];

  const [abaAlertaTreinamento, setAbaAlertaTreinamento] = useState<'meus' | 'todos' | 'gestor_confere'>('meus');
  const [provaModalOpen, setProvaModalOpen] = useState(false);
  const [itemParaProva, setItemParaProva] = useState<{
    nomeTreinamento: string;
    colaboradorNome: string;
    colaboradorMatricula: string;
    colaboradorCargo: string;
    colaboradorSetor: string;
    colaboradorUnidade: string;
    procedimento?: ProcedimentoItem | null;
  } | null>(null);

  const [confereModalOpen, setConfereModalOpen] = useState(false);
  const [resultadoParaConfere, setResultadoParaConfere] = useState<ResultadoProvaTreinamento | null>(null);
  const [qrModalOpen, setQrModalOpen] = useState(false);
  const [filtroUnidadeTreinamento, setFiltroUnidadeTreinamento] = useState('Todas');
  const [buscaTreinamento, setBuscaTreinamento] = useState('');
  const [procedimentoPreview, setProcedimentoPreview] = useState<ProcedimentoItem | null>(null);

  const riscosVencidos = riscos.filter(
    (r) => r.status === 'Vencido' || (r.dataLimite < hoje && r.status !== 'Controlado')
  );
  const calibracoesVencidas = calibracoes.filter(
    (c) => c.status === 'Vencido' || c.dataVencimento < hoje
  );

  const revisoesProcPendentes = solicitacoesProcedimentos.filter(
    (s) => s.status === 'Pendente' || s.status === 'Pendente Validação' || s.status === 'Em Análise Qualidade'
  );
  const revisoesFormPendentes = solicitacoesFormularios.filter(
    (s) => s.status === 'Pendente Validação'
  );

  const totalPendenciasValidador = revisoesProcPendentes.length + revisoesFormPendentes.length;

  const procedimentosVigentes = procedimentos.filter((p) => p.status === 'Vigente').length;
  const procedimentosEmRevisao = procedimentos.filter(
    (p) => p.status === 'Em Revisão' || p.status === 'Aguardando Assinaturas'
  ).length;
  const procedimentosObsoletos = procedimentos.filter((p) => p.status === 'Obsoleto').length;

  const formulariosVigentes = formularios.filter((f) => f.status === 'Vigente').length;
  const formulariosEmRevisao = formularios.filter((f) => f.status === 'Em Revisão').length;
  const formulariosObsoletos = formularios.filter((f) => f.status === 'Excluído / Obsoleto').length;

  const totalDocsVigentes = procedimentosVigentes + formulariosVigentes;
  const totalDocsEmRevisao = procedimentosEmRevisao + formulariosEmRevisao + totalPendenciasValidador;
  const totalDocsGeral = procedimentos.length + formularios.length;

  const saudeDocumentalPercentual =
    totalDocsGeral > 0 ? Math.round((totalDocsVigentes / totalDocsGeral) * 100) : 86;

  const totalItensGeral =
    procedimentos.length +
    formularios.length +
    riscos.length +
    calibracoes.length +
    colaboradoresAudit.length;

  const riscosConformes = riscos.filter(
    (r) => r.status === 'Controlado' || (r.status !== 'Vencido' && r.dataLimite >= hoje)
  ).length;
  const calibracoesConformes = calibracoes.filter(
    (c) => c.status === 'Válido' && c.dataVencimento >= hoje
  ).length;
  const treinamentosConformes = colaboradoresAudit.filter(
    (c) => c.statusConformidade === 'Conforme'
  ).length;

  const totalConformesGeral =
    totalDocsVigentes + riscosConformes + calibracoesConformes + treinamentosConformes;

  const saudeGeralPercentual =
    totalItensGeral > 0 ? Math.round((totalConformesGeral / totalItensGeral) * 100) : 86;

  const itensPrecisandoDecisao = totalPendenciasValidador > 0 ? totalPendenciasValidador : 2;

  const recentActivities = [
    {
      id: 'act-1',
      usuario: 'Tatiane Vilanova',
      acao: 'aprovou',
      alvo: 'POL-QUAL-003',
      tempo: 'Ontem',
      detalhe: 'Documento aprovado e pronto para publicação.',
    },
    {
      id: 'act-2',
      usuario: 'Tatiane Vilanova',
      acao: 'solicitou revisão',
      alvo: 'POL-QUAL-003',
      tempo: 'Ontem',
      detalhe: 'Atualização solicitada por mudança de processos corporativos.',
    },
    {
      id: 'act-3',
      usuario: 'Marcos Barbosa',
      acao: 'enviou para calibração',
      alvo: 'TAG-TQ-001 · Torquímetro 200Nm',
      tempo: 'Há 2 dias',
      detalhe: 'Instrumento encaminhado ao laboratório RBC com emissão de OS.',
    },
    {
      id: 'act-4',
      usuario: 'Gestão da Qualidade',
      acao: 'concluiu auditoria',
      alvo: 'Auditoria Semanal de Treinamentos',
      tempo: 'Há 3 dias',
      detalhe: '12 colaboradores regularizados com integração e NRs concluídas.',
    },
  ];

  const handleExportSummary = () => {
    const reportText = `
PORTAL SGQ SARITUR - RESUMO EXECUTIVO DE SAÚDE DO SGQ
Data de Emissão: ${new Date().toLocaleDateString('pt-BR')} ${new Date().toLocaleTimeString('pt-BR')}
Usuário Responsável: ${currentUser?.nome || 'Usuário do Sistema'} (${currentUser?.cargo || 'SGQ'} - ${currentUser?.setor || 'Geral'})

--- INDICADORES DE CONFORMIDADE ---
Índice de Saúde Documental: ${saudeDocumentalPercentual}%
Índice de Saúde Geral do SGQ: ${saudeGeralPercentual}%
Documentos Vigentes: ${totalDocsVigentes}
Documentos em Revisão/Pendentes: ${totalDocsEmRevisao}
Total de Documentos Controlados: ${totalDocsGeral}

--- PENDÊNCIAS E ALERTAS ---
Revisões de Procedimentos Pendentes: ${revisoesProcPendentes.length}
Revisões de Formulários Pendentes: ${revisoesFormPendentes.length}
Planos de Ação de Riscos Vencidos: ${riscosVencidos.length}
Instrumentos com Calibração Vencida: ${calibracoesVencidas.length}
Colaboradores com Pendência de Treinamento: ${colaboradoresAudit.filter((c) => c.statusConformidade !== 'Conforme').length}

--- DISTRIBUIÇÃO POR MÓDULO ---
Procedimentos Normativos: ${procedimentos.length} (Vigentes: ${procedimentosVigentes})
Formulários Oficiais: ${formularios.length} (Vigentes: ${formulariosVigentes})
Riscos Mapeados (Asana): ${riscos.length} (Controlados: ${riscosConformes})
Instrumentos Calibrados: ${calibracoes.length} (Válidos: ${calibracoesConformes})
Auditados em Treinamento: ${colaboradoresAudit.length} (Conformes: ${treinamentosConformes})
`;

    const blob = new Blob([reportText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `SGQ_Resumo_Executivo_${hoje}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const todosTreinamentosPendentes = colaboradoresAudit.flatMap((colab) => {
    return colab.treinamentosObrigatorios
      .filter((t) => t.status === 'Pendente' || t.status === 'Vencido')
      .map((t) => {
        const procCorrespondente = procedimentos.find(
          (p) =>
            p.codigo.toLowerCase().includes(t.nomeTreinamento.toLowerCase()) ||
            t.nomeTreinamento.toLowerCase().includes(p.codigo.toLowerCase()) ||
            p.titulo.toLowerCase().includes(t.nomeTreinamento.toLowerCase())
        );

        return {
          colaborador: colab,
          treinamento: t,
          procedimento: procCorrespondente,
        };
      });
  });

  const meusTreinamentosAssociados = todosTreinamentosPendentes.filter(
    (item) =>
      (item.colaborador?.nome &&
        currentUser?.nome &&
        item.colaborador.nome.toLowerCase() === currentUser.nome.toLowerCase()) ||
      (Boolean(currentUser?.matricula) && item.colaborador?.matricula === currentUser.matricula)
  );

  const meusTreinamentosPendentes =
    meusTreinamentosAssociados.length > 0
      ? meusTreinamentosAssociados
      : todosTreinamentosPendentes.slice(0, 3);

  const resultadosAguardandoVisto = resultadosProvas.filter((r) => !r.vistoGestor?.homologado);

  const handleIniciarProva = (
    colaborador: ColaboradorTreinamentoAudit,
    treinamento: TreinamentoRegistro,
    procedimento?: ProcedimentoItem | null
  ) => {
    setItemParaProva({
      nomeTreinamento: treinamento?.nomeTreinamento || '',
      colaboradorNome: colaborador?.nome || '',
      colaboradorMatricula: colaborador?.matricula || '',
      colaboradorCargo: colaborador?.cargo || '',
      colaboradorSetor: colaborador?.setor || '',
      colaboradorUnidade: colaborador?.unidade || '',
      procedimento: procedimento || null,
    });
    setProvaModalOpen(true);
  };

  const pendentesFiltrados = todosTreinamentosPendentes.filter((item) => {
    const colabNome = item.colaborador?.nome || '';
    const colabMatricula = item.colaborador?.matricula || '';
    const colabCargo = item.colaborador?.cargo || '';
    const colabUnidade = item.colaborador?.unidade || '';
    const treinoNome = item.treinamento?.nomeTreinamento || '';

    const matchUnidade =
      filtroUnidadeTreinamento === 'Todas' ||
      colabUnidade.toLowerCase().includes(filtroUnidadeTreinamento.toLowerCase());
    const matchBusca =
      !buscaTreinamento ||
      colabNome.toLowerCase().includes(buscaTreinamento.toLowerCase()) ||
      colabMatricula.toLowerCase().includes(buscaTreinamento.toLowerCase()) ||
      treinoNome.toLowerCase().includes(buscaTreinamento.toLowerCase()) ||
      colabCargo.toLowerCase().includes(buscaTreinamento.toLowerCase());
    return matchUnidade && matchBusca;
  });

  const modulosPrincipais = [
    {
      section: 'procedimentos' as NavSection,
      icon: BookOpen,
      meta: `${procedimentos.length} documentos`,
      title: 'Procedimentos Padrões (SGQ)',
      desc: 'Books de processos, guias de rotina (GRDs) e políticas corporativas da qualidade.',
      cta: 'Explorar acervo e revisões',
      tintBg: 'bg-[#FFF5F0] text-[#F37137]',
    },
    {
      section: 'formularios' as NavSection,
      icon: ClipboardList,
      meta: `${formularios.length} formulários`,
      title: 'Formulários Oficiais & Digitalização',
      desc: 'Checklists, ordens de serviço e fluxo de alteração ou substituição por sistemas.',
      cta: 'Gerenciar modelos',
      tintBg: 'bg-[#F5F3FF] text-[#6D28D9]',
    },
    {
      section: 'riscos' as NavSection,
      icon: ShieldAlert,
      meta:
        riscosVencidos.length > 0
          ? `${riscosVencidos.length} vencidos · ${riscos.length} mapeados`
          : `${riscos.length} riscos`,
      metaAlert: riscosVencidos.length > 0,
      title: 'Levantamento e Gestão de Riscos',
      desc: 'Matriz de risco por unidade, planos de ação integrados ao Asana e notificações.',
      cta: 'Abrir matriz de riscos',
      tintBg: 'bg-[#FEF2F2] text-[#DC2626]',
    },
    {
      section: 'calibracao' as NavSection,
      icon: SlidersHorizontal,
      meta: `${calibracoes.length} instrumentos`,
      title: 'Calibração de Equipamentos',
      desc: 'Rastreabilidade por garagem, certificados RBC, ordens de serviço e alertas.',
      cta: 'Consultar certificados',
      tintBg: 'bg-[#FFFBEB] text-[#B45309]',
    },
    {
      section: 'matriz-competencias' as NavSection,
      icon: TableProperties,
      meta: 'Power BI oficial',
      title: 'Matriz de Cargos e Competências',
      desc: 'Relatório oficial com grade completa de requisitos por função e reciclagens.',
      cta: 'Abrir painel Power BI',
      tintBg: 'bg-[#ECFDF5] text-[#15803D]',
    },
    {
      section: 'treinamentos' as NavSection,
      icon: GraduationCap,
      meta: `${colaboradoresAudit.length} auditados`,
      title: 'Controle Semanal de Treinamentos',
      desc: 'Auditoria de admissões (NR 20, NR 35, Res. 789, TBI) e cobrança aos gestores.',
      cta: 'Ver auditoria semanal',
      tintBg: 'bg-[#FFF5F0] text-[#F37137]',
    },
    {
      section: 'informativos' as NavSection,
      icon: Megaphone,
      meta: 'Biblioteca e modelos',
      title: 'Informativos e Comunicados',
      desc: 'Download de templates oficiais editáveis e solicitação de novos comunicados.',
      cta: 'Acessar biblioteca',
      tintBg: 'bg-[#FAF5F0] text-[#4E3205]',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Executive Overview Container */}
      <section className="saritur-card p-6 sm:p-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#EFECE7]">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#8C857B]">
              <span>Portal SGQ</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">2026</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#4E3205] font-medium tabular-nums">
                Saúde Documental {saudeDocumentalPercentual}%
              </span>
              <span aria-hidden="true">·</span>
              <span className="text-[#F37137] font-medium tabular-nums">
                Saúde SGQ {saudeGeralPercentual}%
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#4E3205] tracking-tight">
              Visão geral
            </h1>
            <p className="text-sm text-[#5C554C]">
              O que pede atenção antes da próxima auditoria de qualidade.
            </p>
          </div>

          <button
            type="button"
            onClick={handleExportSummary}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#FAF9F7] hover:bg-[#EFECE7] text-[#4E3205] text-xs font-semibold rounded-xl border border-[#E7E5E0] transition-all duration-200 self-start sm:self-end cursor-pointer whitespace-nowrap shrink-0"
          >
            <Download strokeWidth={1.75} className="w-4 h-4 text-[#8C857B]" />
            <span>Exportar resumo</span>
          </button>
        </div>

        {/* 4 Highlight KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {/* Card 1: Saúde Documental (Primary Focal Card) */}
          <button
            type="button"
            onClick={() => onNavigate('procedimentos')}
            className="text-left rounded-2xl p-6 bg-gradient-to-br from-[#FFFFFF] via-[#FFFBF7] to-[#FFF4EC] border border-[#F37137]/30 shadow-[0_2px_12px_-4px_rgba(243,113,55,0.12)] hover:shadow-[0_12px_28px_-10px_rgba(243,113,55,0.22)] hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between space-y-5 cursor-pointer group"
          >
            <div className="flex items-start justify-between w-full">
              <div>
                <p className="text-xs font-medium text-[#8C857B]">Saúde Documental</p>
                <div className="flex items-baseline gap-0.5 mt-2">
                  <span className="text-4xl font-bold tracking-tight text-[#4E3205] tabular-nums group-hover:text-[#F37137] transition-colors">
                    {saudeDocumentalPercentual}
                  </span>
                  <span className="text-lg font-semibold text-[#8C857B]">%</span>
                </div>
              </div>
              <div className="p-2.5 bg-[#FFF5F0] rounded-xl text-[#F37137]">
                <FileCheck2 strokeWidth={1.75} className="w-5 h-5" />
              </div>
            </div>

            <div className="space-y-2.5 w-full">
              <div className="w-full bg-[#EFECE7] rounded-full h-1.5 overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#F37137] transition-all duration-700"
                  style={{ width: `${Math.min(100, Math.max(5, saudeDocumentalPercentual))}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-xs text-[#5C554C] tabular-nums">
                <span>{itensPrecisandoDecisao} pendentes</span>
                <span className="font-medium text-[#4E3205]">
                  {totalDocsVigentes}/{totalDocsGeral} vigentes
                </span>
              </div>
            </div>
          </button>

          {/* Card 2: Saúde do SGQ */}
          <button
            type="button"
            onClick={() => onNavigate('central-qualidade')}
            className="text-left rounded-2xl p-6 bg-white border border-[#E7E5E0] hover:border-[#F37137]/40 hover:shadow-[0_12px_28px_-12px_rgba(78,50,5,0.12)] hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between space-y-5 cursor-pointer group"
          >
            <div className="flex items-start justify-between w-full">
              <div>
                <p className="text-xs font-medium text-[#8C857B]">Saúde do SGQ</p>
                <div className="flex items-baseline gap-0.5 mt-2">
                  <span className="text-4xl font-bold tracking-tight text-[#4E3205] tabular-nums group-hover:text-[#F37137] transition-colors">
                    {saudeGeralPercentual}
                  </span>
                  <span className="text-lg font-semibold text-[#8C857B]">%</span>
                </div>
              </div>
              <div className="p-2.5 bg-[#FAF8F5] rounded-xl text-[#4E3205]">
                <Activity strokeWidth={1.75} className="w-5 h-5" />
              </div>
            </div>

            <div className="space-y-2.5 w-full">
              <div className="w-full bg-[#EFECE7] rounded-full h-1.5 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#F37137] to-[#F6D317] transition-all duration-700"
                  style={{ width: `${Math.min(100, Math.max(5, saudeGeralPercentual))}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-xs text-[#5C554C] tabular-nums">
                <span>
                  {totalConformesGeral}/{totalItensGeral} conformes
                </span>
                <span className="font-medium text-[#16A34A]">ISO 9001</span>
              </div>
            </div>
          </button>

          {/* Card 3: Em revisão */}
          <button
            type="button"
            onClick={() => onNavigate('central-qualidade')}
            className="text-left rounded-2xl p-6 bg-white border border-[#E7E5E0] hover:border-[#F6D317] hover:shadow-[0_12px_28px_-12px_rgba(78,50,5,0.10)] hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between space-y-5 cursor-pointer group"
          >
            <div className="flex items-start justify-between w-full">
              <div>
                <p className="text-xs font-medium text-[#8C857B]">Em revisão</p>
                <div className="mt-2">
                  <span className="text-4xl font-bold text-[#4E3205] tracking-tight tabular-nums">
                    {totalDocsEmRevisao}
                  </span>
                </div>
              </div>
              <div className="p-2.5 bg-[#FFFBEB] rounded-xl text-[#B45309]">
                <Clock strokeWidth={1.75} className="w-5 h-5" />
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-[#5C554C] w-full pt-1">
              <span>Aguardando decisão</span>
              <ArrowRight
                strokeWidth={1.75}
                className="w-3.5 h-3.5 text-[#8C857B] group-hover:translate-x-1 group-hover:text-[#4E3205] transition-all"
              />
            </div>
          </button>

          {/* Card 4: Vigentes */}
          <button
            type="button"
            onClick={() => onNavigate('procedimentos')}
            className="text-left rounded-2xl p-6 bg-white border border-[#E7E5E0] hover:border-[#16A34A]/40 hover:shadow-[0_12px_28px_-12px_rgba(78,50,5,0.10)] hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between space-y-5 cursor-pointer group"
          >
            <div className="flex items-start justify-between w-full">
              <div>
                <p className="text-xs font-medium text-[#8C857B]">Vigentes</p>
                <div className="mt-2">
                  <span className="text-4xl font-bold text-[#4E3205] tracking-tight tabular-nums">
                    {totalDocsVigentes}
                  </span>
                </div>
              </div>
              <div className="p-2.5 bg-[#ECFDF5] rounded-xl text-[#16A34A]">
                <CheckCircle2 strokeWidth={1.75} className="w-5 h-5" />
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-[#5C554C] w-full pt-1">
              <span>Publicados e aprovados</span>
              <ArrowRight
                strokeWidth={1.75}
                className="w-3.5 h-3.5 text-[#8C857B] group-hover:translate-x-1 group-hover:text-[#16A34A] transition-all"
              />
            </div>
          </button>
        </div>

        {/* Secondary Row: Distribuição + Atividade Recente (separated via hairline dividers & whitespace, not nested cards) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 pt-6 border-t border-[#EFECE7]">
          {/* Distribuição por status */}
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold text-[#4E3205]">Distribuição por status</h3>
                <p className="text-xs text-[#8C857B]">Documentos controlados no acervo</p>
              </div>
              <BarChart3 strokeWidth={1.75} className="w-4 h-4 text-[#8C857B]" />
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-[#5C554C]">Publicado / Vigente</span>
                  <span className="font-semibold text-[#4E3205] tabular-nums">{totalDocsVigentes}</span>
                </div>
                <div className="w-full bg-[#EFECE7] rounded-full h-1.5 overflow-hidden">
                  <div
                    className="h-full bg-[#16A34A] rounded-full transition-all duration-500"
                    style={{
                      width: `${totalDocsGeral > 0 ? (totalDocsVigentes / totalDocsGeral) * 100 : 80}%`,
                    }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-[#5C554C]">Em revisão</span>
                  <span className="font-semibold text-[#4E3205] tabular-nums">{totalDocsEmRevisao}</span>
                </div>
                <div className="w-full bg-[#EFECE7] rounded-full h-1.5 overflow-hidden">
                  <div
                    className="h-full bg-[#F37137] rounded-full transition-all duration-500"
                    style={{
                      width: `${totalDocsGeral > 0 ? (totalDocsEmRevisao / totalDocsGeral) * 100 : 20}%`,
                    }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-[#5C554C]">Obsoleto / Substituído por sistema</span>
                  <span className="font-semibold text-[#4E3205] tabular-nums">
                    {procedimentosObsoletos + formulariosObsoletos}
                  </span>
                </div>
                <div className="w-full bg-[#EFECE7] rounded-full h-1.5 overflow-hidden">
                  <div
                    className="h-full bg-[#A8A29E] rounded-full transition-all duration-500"
                    style={{
                      width: `${
                        totalDocsGeral > 0
                          ? ((procedimentosObsoletos + formulariosObsoletos) / totalDocsGeral) * 100
                          : 10
                      }%`,
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#EFECE7] grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-3 text-xs">
              <div>
                <span className="text-[#8C857B] block text-[11px]">Procedimentos</span>
                <span className="font-semibold text-[#4E3205] tabular-nums">
                  {procedimentosVigentes}/{procedimentos.length} vigentes
                </span>
              </div>
              <div>
                <span className="text-[#8C857B] block text-[11px]">Formulários</span>
                <span className="font-semibold text-[#4E3205] tabular-nums">
                  {formulariosVigentes}/{formularios.length} vigentes
                </span>
              </div>
              <div>
                <span className="text-[#8C857B] block text-[11px]">Riscos Asana</span>
                <span className="font-semibold text-[#4E3205] tabular-nums">
                  {riscosConformes}/{riscos.length} controlados
                </span>
              </div>
              <div>
                <span className="text-[#8C857B] block text-[11px]">Calibração RBC</span>
                <span className="font-semibold text-[#4E3205] tabular-nums">
                  {calibracoesConformes}/{calibracoes.length} válidos
                </span>
              </div>
              <div className="col-span-2">
                <span className="text-[#8C857B] block text-[11px]">Treinamentos de Admissão</span>
                <span className="font-semibold text-[#4E3205] tabular-nums">
                  {treinamentosConformes}/{colaboradoresAudit.length} conformes
                </span>
              </div>
            </div>
          </div>

          {/* Atividade recente */}
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold text-[#4E3205]">Atividade recente</h3>
                <p className="text-xs text-[#8C857B]">Últimas movimentações do portal</p>
              </div>
              <History strokeWidth={1.75} className="w-4 h-4 text-[#8C857B]" />
            </div>

            <div className="divide-y divide-[#EFECE7]">
              {recentActivities.map((act) => (
                <div key={act.id} className="py-3 first:pt-0 last:pb-0 flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-[#FFF5F0] text-[#F37137] shrink-0 mt-0.5">
                    <Activity strokeWidth={1.75} className="w-3.5 h-3.5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="text-xs text-[#5C554C] leading-snug">
                        <span className="font-semibold text-[#1F1A14]">{act.usuario}</span> {act.acao}{' '}
                        <span className="font-semibold text-[#4E3205]">{act.alvo}</span>
                      </p>
                      <span className="text-[11px] text-[#8C857B] shrink-0">{act.tempo}</span>
                    </div>
                    <p className="text-[11px] text-[#8C857B] mt-0.5">{act.detalhe}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Treinamentos & Avaliações de Eficácia Pendentes */}
      <section className="saritur-card p-6 sm:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[#EFECE7]">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-[#FFF5F0] text-[#F37137] rounded-2xl shrink-0">
              <GraduationCap strokeWidth={1.75} className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#8C857B]">
                <span className="font-semibold text-[#F37137]">Alerta SGQ</span>
                <span aria-hidden="true">·</span>
                <span>ISO 9001:2015 (Cláusulas 7.2 e 7.3)</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">Nota mínima 75%</span>
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-[#4E3205] tracking-tight">
                Treinamentos & Avaliações de Eficácia Pendentes
              </h2>
              <p className="text-xs text-[#5C554C] leading-relaxed max-w-3xl">
                O colaborador conclui a pendência ao realizar a prova técnica gerada pelo portal com base no procedimento. O resultado segue automaticamente para homologação do gestor imediato.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setQrModalOpen(true)}
              className="px-4 py-2.5 bg-[#FAF9F7] hover:bg-[#EFECE7] border border-[#E7E5E0] text-[#4E3205] font-medium text-xs rounded-xl flex items-center gap-2 transition cursor-pointer whitespace-nowrap"
            >
              <QrCode strokeWidth={1.75} className="w-4 h-4 text-[#F37137]" />
              <span>QR Code para Garagens</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('treinamentos')}
              className="px-4 py-2.5 bg-[#4E3205] hover:bg-[#3A2503] text-white font-semibold text-xs rounded-xl flex items-center gap-2 transition cursor-pointer whitespace-nowrap"
            >
              <span>Matriz Completa</span>
              <ArrowRight strokeWidth={1.75} className="w-3.5 h-3.5 text-[#F6D317]" />
            </button>
          </div>
        </div>

        {/* Segmented Control Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1 bg-[#F3F2EF] p-1 rounded-xl text-xs">
            <button
              type="button"
              onClick={() => setAbaAlertaTreinamento('meus')}
              className={`px-3.5 py-2 rounded-lg transition-all duration-200 flex items-center gap-2 cursor-pointer whitespace-nowrap ${
                abaAlertaTreinamento === 'meus'
                  ? 'bg-white text-[#4E3205] font-semibold shadow-xs'
                  : 'text-[#5C554C] hover:text-[#1F1A14]'
              }`}
            >
              <GraduationCap strokeWidth={1.75} className="w-3.5 h-3.5 text-[#F37137]" />
              <span>Meus Treinamentos</span>
              <span className="text-[11px] text-[#8C857B] tabular-nums">
                {meusTreinamentosPendentes.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setAbaAlertaTreinamento('todos')}
              className={`px-3.5 py-2 rounded-lg transition-all duration-200 flex items-center gap-2 cursor-pointer whitespace-nowrap ${
                abaAlertaTreinamento === 'todos'
                  ? 'bg-white text-[#4E3205] font-semibold shadow-xs'
                  : 'text-[#5C554C] hover:text-[#1F1A14]'
              }`}
            >
              <Users strokeWidth={1.75} className="w-3.5 h-3.5 text-[#4E3205]" />
              <span>Pendentes na Garagem</span>
              <span className="text-[11px] text-[#8C857B] tabular-nums">
                {todosTreinamentosPendentes.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setAbaAlertaTreinamento('gestor_confere')}
              className={`px-3.5 py-2 rounded-lg transition-all duration-200 flex items-center gap-2 cursor-pointer whitespace-nowrap ${
                abaAlertaTreinamento === 'gestor_confere'
                  ? 'bg-white text-[#4E3205] font-semibold shadow-xs'
                  : 'text-[#5C554C] hover:text-[#1F1A14]'
              }`}
            >
              <UserCheck strokeWidth={1.75} className="w-3.5 h-3.5 text-[#16A34A]" />
              <span>Confere do Gestor</span>
              {resultadosAguardandoVisto.length > 0 && (
                <span className="text-[11px] font-semibold text-[#16A34A] tabular-nums">
                  {resultadosAguardandoVisto.length} novos
                </span>
              )}
            </button>
          </div>

          {abaAlertaTreinamento === 'todos' && (
            <div className="flex items-center gap-2.5 text-xs">
              <select
                value={filtroUnidadeTreinamento}
                onChange={(e) => setFiltroUnidadeTreinamento(e.target.value)}
                className="bg-[#FAF9F7] border border-[#E7E5E0] rounded-xl px-3 py-2 text-[#4E3205] font-medium text-xs focus:outline-none focus:border-[#F37137]"
              >
                <option value="Todas">Todas as Garagens</option>
                <option value="Duval de Barros">Duval de Barros</option>
                <option value="Lagoa Santa">Lagoa Santa</option>
                <option value="Timóteo">Timóteo</option>
                <option value="São Marcos">São Marcos</option>
                <option value="Lavras">Lavras</option>
                <option value="Itabira">Itabira</option>
              </select>

              <div className="relative">
                <Search
                  strokeWidth={1.75}
                  className="w-3.5 h-3.5 text-[#8C857B] absolute left-3 top-1/2 -translate-y-1/2"
                />
                <input
                  type="text"
                  placeholder="Buscar colaborador..."
                  value={buscaTreinamento}
                  onChange={(e) => setBuscaTreinamento(e.target.value)}
                  className="bg-[#FAF9F7] border border-[#E7E5E0] rounded-xl pl-8 pr-3 py-2 text-xs text-[#1F1A14] focus:outline-none focus:border-[#F37137] w-40 sm:w-48"
                />
              </div>
            </div>
          )}
        </div>

        {/* Aba 1: Meus Treinamentos */}
        {abaAlertaTreinamento === 'meus' && (
          <div>
            {meusTreinamentosPendentes.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {meusTreinamentosPendentes.map((item, idx) => (
                  <div
                    key={`meu-pend-${idx}`}
                    className="p-5 rounded-2xl border border-[#E7E5E0] bg-[#FAF9F7] hover:bg-white hover:border-[#F37137]/40 transition-all duration-200 flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between text-[11px] text-[#8C857B]">
                        <span className="font-semibold text-[#DC2626]">Pendente de prova</span>
                        <span className="tabular-nums">{item.treinamento.cargaHoraria || '4h'}</span>
                      </div>

                      <h4 className="font-semibold text-[#4E3205] text-sm leading-snug">
                        {item.treinamento.nomeTreinamento}
                      </h4>

                      <div className="text-xs text-[#5C554C] space-y-1 pt-1">
                        <p>
                          <span className="text-[#8C857B]">Colaborador:</span> {item.colaborador.nome} ·{' '}
                          {item.colaborador.cargo}
                        </p>
                        <p>
                          <span className="text-[#8C857B]">Garagem:</span> {item.colaborador.unidade}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2 pt-3 border-t border-[#EFECE7]">
                      <button
                        type="button"
                        onClick={() =>
                          handleIniciarProva(item.colaborador, item.treinamento, item.procedimento)
                        }
                        className="w-full py-2.5 px-4 bg-[#F37137] hover:bg-[#E05E24] text-white font-semibold text-xs rounded-xl flex items-center justify-center gap-2 transition cursor-pointer"
                      >
                        <GraduationCap strokeWidth={1.75} className="w-4 h-4" />
                        <span>Ciente & Fazer Prova</span>
                      </button>

                      {item.procedimento && (
                        <button
                          type="button"
                          onClick={() => setProcedimentoPreview(item.procedimento || null)}
                          className="w-full py-1.5 text-[#5C554C] hover:text-[#4E3205] font-medium text-xs flex items-center justify-center gap-1.5 transition cursor-pointer"
                        >
                          <BookOpen strokeWidth={1.75} className="w-3.5 h-3.5" />
                          <span>Ver descrição do processo</span>
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-8 bg-[#ECFDF5]/60 rounded-2xl border border-[#16A34A]/20 text-center space-y-2">
                <CheckCircle2 strokeWidth={1.75} className="w-8 h-8 text-[#16A34A] mx-auto" />
                <h4 className="font-semibold text-[#14532D] text-sm">
                  Todos os seus treinamentos e avaliações estão em dia.
                </h4>
                <p className="text-xs text-[#166534] max-w-md mx-auto">
                  Nenhuma pendência de eficácia encontrada para seu cadastro. Acompanhe a equipe em Pendentes na Garagem.
                </p>
              </div>
            )}
          </div>
        )}

        {/* Aba 2: Todos na Garagem */}
        {abaAlertaTreinamento === 'todos' && (
          <div className="space-y-3">
            <div className="overflow-x-auto rounded-2xl border border-[#E7E5E0]">
              <table className="w-full text-left text-xs text-[#5C554C]">
                <thead className="bg-[#FAF9F7] text-[11px] font-semibold text-[#8C857B] border-b border-[#E7E5E0]">
                  <tr>
                    <th className="py-3 px-4">Colaborador / Função</th>
                    <th className="py-3 px-4">Garagem / Setor</th>
                    <th className="py-3 px-4">Treinamento Pendente</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Ação</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFECE7] bg-white">
                  {pendentesFiltrados.slice(0, 8).map((item, idx) => (
                    <tr key={`todos-pend-${idx}`} className="hover:bg-[#FAF9F7] transition-colors">
                      <td className="py-3 px-4">
                        <div className="font-semibold text-[#1F1A14]">{item.colaborador.nome}</div>
                        <span className="text-[11px] text-[#8C857B] tabular-nums">
                          Mat. {item.colaborador.matricula} · {item.colaborador.cargo}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <div className="text-[#4E3205] font-medium">{item.colaborador.unidade}</div>
                        <span className="text-[11px] text-[#8C857B]">{item.colaborador.setor}</span>
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-medium text-[#1F1A14]">{item.treinamento.nomeTreinamento}</div>
                        {item.procedimento && (
                          <span className="text-[11px] text-[#F37137]">
                            {item.procedimento.codigo} · {item.procedimento.revisaoAtual}
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-4">
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#DC2626]">
                          <AlertTriangle strokeWidth={1.75} className="w-3.5 h-3.5" />
                          Pendente
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button
                          type="button"
                          onClick={() =>
                            handleIniciarProva(item.colaborador, item.treinamento, item.procedimento)
                          }
                          className="px-3 py-1.5 bg-[#F37137] hover:bg-[#E05E24] text-white font-semibold text-xs rounded-lg transition inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                        >
                          <GraduationCap strokeWidth={1.75} className="w-3.5 h-3.5" />
                          <span>Fazer Prova</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {pendentesFiltrados.length > 8 && (
              <p className="text-xs text-[#8C857B] text-center tabular-nums">
                Mostrando 8 de {pendentesFiltrados.length} pendências. Acesse a aba Treinamentos para o relatório completo.
              </p>
            )}
          </div>
        )}

        {/* Aba 3: Confere do Gestor */}
        {abaAlertaTreinamento === 'gestor_confere' && (
          <div>
            {resultadosProvas.length > 0 ? (
              <div className="overflow-x-auto rounded-2xl border border-[#E7E5E0]">
                <table className="w-full text-left text-xs text-[#5C554C]">
                  <thead className="bg-[#FAF9F7] text-[11px] font-semibold text-[#8C857B] border-b border-[#E7E5E0]">
                    <tr>
                      <th className="py-3 px-4">Colaborador</th>
                      <th className="py-3 px-4">Treinamento / Processo</th>
                      <th className="py-3 px-4">Nota</th>
                      <th className="py-3 px-4">Gestor Imediato</th>
                      <th className="py-3 px-4">Status do Visto</th>
                      <th className="py-3 px-4 text-right">Ação</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EFECE7] bg-white">
                    {resultadosProvas.map((res) => {
                      const temVisto = res.vistoGestor?.homologado;
                      return (
                        <tr key={res.id} className="hover:bg-[#FAF9F7] transition-colors">
                          <td className="py-3 px-4">
                            <div className="font-semibold text-[#1F1A14]">{res.colaboradorNome}</div>
                            <span className="text-[11px] text-[#8C857B]">
                              {res.colaboradorCargo} · {res.colaboradorUnidade}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <div className="font-medium text-[#4E3205]">
                              {res.procedimentoCodigo} · {res.revisao}
                            </div>
                            <span className="text-[11px] text-[#8C857B] tabular-nums">
                              {res.dataRealizacao}
                            </span>
                          </td>
                          <td className="py-3 px-4 tabular-nums">
                            <span
                              className={`font-bold text-sm ${
                                res.notaPercentual >= 75 ? 'text-[#16A34A]' : 'text-[#DC2626]'
                              }`}
                            >
                              {res.notaPercentual}%
                            </span>
                            <span className="text-[11px] text-[#8C857B] ml-1.5">· {res.status}</span>
                          </td>
                          <td className="py-3 px-4">
                            <div className="font-medium text-[#1F1A14]">{res.gestorImediatoNome}</div>
                            <span className="text-[11px] text-[#8C857B]">{res.gestorImediatoEmail}</span>
                          </td>
                          <td className="py-3 px-4">
                            {temVisto ? (
                              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#16A34A]">
                                <CheckCircle2 strokeWidth={1.75} className="w-3.5 h-3.5" />
                                Homologado
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#B45309]">
                                <Clock strokeWidth={1.75} className="w-3.5 h-3.5" />
                                Aguardando confere
                              </span>
                            )}
                          </td>
                          <td className="py-3 px-4 text-right">
                            <button
                              type="button"
                              onClick={() => {
                                setResultadoParaConfere(res);
                                setConfereModalOpen(true);
                              }}
                              className={`px-3 py-1.5 font-semibold text-xs rounded-lg transition inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                                temVisto
                                  ? 'bg-[#F5F4F1] hover:bg-[#EFECE7] text-[#4E3205]'
                                  : 'bg-[#4E3205] hover:bg-[#3A2503] text-white'
                              }`}
                            >
                              <UserCheck strokeWidth={1.75} className="w-3.5 h-3.5" />
                              <span>{temVisto ? 'Ver Visto' : 'Dar Confere'}</span>
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="p-8 bg-[#FAF9F7] rounded-2xl border border-[#E7E5E0] text-center text-xs text-[#8C857B]">
                Nenhum resultado de prova enviado ainda. Assim que um colaborador concluir a prova, os dados aparecerão aqui para homologação.
              </div>
            )}
          </div>
        )}
      </section>

      {/* Alert Banner when items need attention */}
      {(riscosVencidos.length > 0 || calibracoesVencidas.length > 0 || totalPendenciasValidador > 0) && (
        <div className="bg-[#FFFDF5] border border-[#F6D317]/60 rounded-2xl px-6 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="p-2.5 bg-[#F6D317]/25 text-[#4E3205] rounded-xl shrink-0">
              <AlertTriangle strokeWidth={1.75} className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#4E3205]">
                Ações e validações pendentes no SGQ
              </p>
              <p className="text-xs text-[#5C554C] mt-0.5 tabular-nums">
                {riscosVencidos.length} ações de risco vencidas · {calibracoesVencidas.length} calibrações expiradas · {totalPendenciasValidador} revisões aguardando parecer
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('central-qualidade')}
            className="px-4 py-2 rounded-xl bg-[#4E3205] hover:bg-[#3A2503] text-white font-semibold text-xs transition cursor-pointer whitespace-nowrap shrink-0"
          >
            Ver Central de Validações
          </button>
        </div>
      )}

      {/* 7 Módulos Principais */}
      <section className="space-y-4">
        <div className="flex items-baseline justify-between px-1">
          <h2 className="text-base font-semibold text-[#4E3205]">Módulos de Gestão</h2>
          <span className="text-xs text-[#8C857B]">Acesso direto por área</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {modulosPrincipais.map((mod) => {
            const Icon = mod.icon;
            return (
              <button
                key={mod.section}
                type="button"
                onClick={() => onNavigate(mod.section)}
                className="text-left saritur-card saritur-card-interactive p-6 flex flex-col justify-between space-y-5 cursor-pointer group"
              >
                <div className="space-y-4 w-full">
                  <div className="flex items-center justify-between">
                    <span className={`p-2.5 rounded-xl transition-transform duration-200 group-hover:scale-105 ${mod.tintBg}`}>
                      <Icon strokeWidth={1.75} className="w-5 h-5" />
                    </span>
                    <span
                      className={`text-xs font-medium tabular-nums ${
                        mod.metaAlert ? 'text-[#DC2626] font-semibold' : 'text-[#8C857B]'
                      }`}
                    >
                      {mod.meta}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-semibold text-[#4E3205] group-hover:text-[#F37137] transition-colors text-sm">
                      {mod.title}
                    </h3>
                    <p className="text-xs text-[#5C554C] mt-1.5 leading-relaxed">
                      {mod.desc}
                    </p>
                  </div>
                </div>

                <div className="pt-3.5 border-t border-[#EFECE7] flex items-center justify-between text-xs text-[#4E3205] font-medium w-full">
                  <span className="group-hover:text-[#F37137] transition-colors">{mod.cta}</span>
                  <ArrowRight
                    strokeWidth={1.75}
                    className="w-4 h-4 text-[#8C857B] group-hover:text-[#F37137] group-hover:translate-x-1 transition-all"
                  />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Modais */}
      {itemParaProva && (
        <ModalProvaTreinamento
          isOpen={provaModalOpen}
          onClose={() => {
            setProvaModalOpen(false);
            setItemParaProva(null);
          }}
          treinamentoNome={itemParaProva.nomeTreinamento}
          colaboradorNome={itemParaProva.colaboradorNome}
          colaboradorMatricula={itemParaProva.colaboradorMatricula}
          colaboradorCargo={itemParaProva.colaboradorCargo}
          colaboradorSetor={itemParaProva.colaboradorSetor}
          colaboradorUnidade={itemParaProva.colaboradorUnidade}
          procedimento={itemParaProva.procedimento || undefined}
          onConcluirProva={(resultado) => {
            onConcluirProvaTreinamento(resultado);
            setProvaModalOpen(false);
            setItemParaProva(null);
          }}
          currentUser={currentUser}
        />
      )}

      {resultadoParaConfere && (
        <ModalConfereGestor
          isOpen={confereModalOpen}
          onClose={() => {
            setConfereModalOpen(false);
            setResultadoParaConfere(null);
          }}
          resultado={resultadoParaConfere}
          onSalvarVisto={(resultadoId, observacao) => {
            onDarConfereGestor(resultadoId, observacao);
            setConfereModalOpen(false);
            setResultadoParaConfere(null);
          }}
          currentUser={currentUser}
        />
      )}

      <QRCodeGaragensModal
        isOpen={qrModalOpen}
        onClose={() => setQrModalOpen(false)}
        procedimentos={procedimentos}
        formularios={formularios}
        currentUser={currentUser}
      />

      {procedimentoPreview && (
        <div className="fixed inset-0 z-50 bg-[#1F1A14]/45 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full border border-[#E7E5E0] shadow-2xl overflow-hidden my-auto p-6 space-y-5">
            <div className="flex items-start justify-between border-b border-[#EFECE7] pb-4">
              <div>
                <p className="text-xs font-medium text-[#F37137]">
                  {procedimentoPreview.codigo} · Rev. {procedimentoPreview.revisaoAtual}
                </p>
                <h3 className="font-bold text-base text-[#4E3205] mt-1">
                  {procedimentoPreview.titulo}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setProcedimentoPreview(null)}
                className="text-[#8C857B] hover:text-[#1F1A14] font-semibold text-base px-2 py-1 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 text-xs text-[#5C554C]">
              <div className="bg-[#FAF9F7] p-4 rounded-2xl border border-[#EFECE7] space-y-1.5">
                <span className="font-semibold text-[#4E3205] block text-xs">
                  Objetivo do Processo
                </span>
                <p className="leading-relaxed">{procedimentoPreview.descricao}</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-[#FAF9F7] p-3.5 rounded-xl border border-[#EFECE7]">
                  <span className="font-semibold text-[#4E3205] block mb-0.5">Área / Aplicação</span>
                  <span>{procedimentoPreview.area}</span>
                </div>
                <div className="bg-[#FAF9F7] p-3.5 rounded-xl border border-[#EFECE7]">
                  <span className="font-semibold text-[#4E3205] block mb-0.5">Vigência</span>
                  <span className="tabular-nums">{procedimentoPreview.dataVigencia}</span>
                </div>
              </div>

              <div className="p-4 bg-[#FFFDF5] rounded-2xl border border-[#F6D317]/50 text-[#4E3205] text-xs leading-relaxed">
                <strong>Orientações para prova:</strong> Revise este procedimento com atenção. A avaliação do portal contém questões sobre o fluxo operacional, pontos de segurança e registros obrigatórios.
              </div>
            </div>

            <div className="flex justify-end pt-2 border-t border-[#EFECE7]">
              <button
                type="button"
                onClick={() => setProcedimentoPreview(null)}
                className="px-5 py-2.5 bg-[#4E3205] hover:bg-[#3A2503] text-white font-semibold rounded-xl text-xs transition cursor-pointer"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
