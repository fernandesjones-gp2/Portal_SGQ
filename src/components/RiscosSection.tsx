import React, { useState, useMemo } from 'react';
import {
  ShieldAlert,
  Search,
  Filter,
  AlertTriangle,
  ExternalLink,
  CheckCircle2,
  ListTodo,
  AlertOctagon,
  Sparkles,
  FileSpreadsheet,
  BarChart3,
  Plus,
  Download,
} from 'lucide-react';
import { RiscoItem, StatusRisco, UserProfile } from '../types';
import { RiscosMatrixTable } from './riscos/RiscosMatrixTable';
import { RiscosAsanaBoard } from './riscos/RiscosAsanaBoard';
import { RiscosDiagnosticsAnalytics } from './riscos/RiscosDiagnosticsAnalytics';
import { RiscoDetailModal } from './riscos/RiscoDetailModal';
import { AsanaActionModal } from './riscos/AsanaActionModal';
import { NovoRiscoModal } from './riscos/NovoRiscoModal';
import { verificarPermissaoTratarRisco } from '../data/authService';

interface RiscosSectionProps {
  riscos: RiscoItem[];
  unidades: string[];
  onSendEmailAlert: (risco: RiscoItem) => void;
  onUpdateRiscoStatus: (riscoId: string, novoStatus: StatusRisco) => void;
  onAddRisco?: (novoRisco: RiscoItem) => void;
  onUpdateFullRisco?: (riscoAtualizado: RiscoItem) => void;
  currentUser?: UserProfile;
}

const defaultCurrentUser: UserProfile = {
  nome: 'Tatiane Vilanova',
  email: 'tatiane.vilanova@saritur.com.br',
  cpf: '028.914.556-32',
  matricula: 'SAR-0010',
  cargo: 'Analista de Gestão da Qualidade',
  setor: 'Qualidade / SGQ',
  unidade: 'ADM Central',
  role: 'qualidade',
};

type ViewMode = 'matriz' | 'asana' | 'graficos';

export const RiscosSection: React.FC<RiscosSectionProps> = ({
  riscos,
  unidades,
  onSendEmailAlert,
  onUpdateRiscoStatus,
  onAddRisco,
  onUpdateFullRisco,
  currentUser = defaultCurrentUser,
}) => {
  const [activeView, setActiveView] = useState<ViewMode>('matriz');

  const [selectedUnidade, setSelectedUnidade] = useState<string>(
    currentUser.role !== 'qualidade' && currentUser.unidade !== 'ADM Central'
      ? currentUser.unidade
      : 'Todas as Unidades'
  );
  const [selectedSetor, setSelectedSetor] = useState<string>('todos');
  const [selectedTratativa, setSelectedTratativa] = useState<string>('todos');
  const [selectedPlanoAcao] = useState<string>('todos');
  const [selectedNivel, setSelectedNivel] = useState<string>('todos');
  const [apenasVencidas, setApenasVencidas] = useState<boolean>(false);
  const [busca, setBusca] = useState<string>('');

  const [detailRisco, setDetailRisco] = useState<RiscoItem | null>(null);
  const [asanaModalRisco, setAsanaModalRisco] = useState<RiscoItem | null>(null);
  const [isNovoRiscoOpen, setIsNovoRiscoOpen] = useState<boolean>(false);
  const [alertaRbacModal, setAlertaRbacModal] = useState<string | null>(null);

  const handleTentarAbrirAsana = (risco: RiscoItem) => {
    const perm = verificarPermissaoTratarRisco(currentUser, risco);
    if (!perm.permitido) {
      setAlertaRbacModal(perm.mensagem || 'Acesso restrito');
      return;
    }
    setAsanaModalRisco(risco);
  };

  const handleTentarAtualizarStatus = (riscoId: string, novoStatus: StatusRisco) => {
    const riscoAlvo = riscos.find((r) => r.id === riscoId);
    if (riscoAlvo) {
      const perm = verificarPermissaoTratarRisco(currentUser, riscoAlvo);
      if (!perm.permitido) {
        setAlertaRbacModal(perm.mensagem || 'Acesso restrito');
        return;
      }
    }
    onUpdateRiscoStatus(riscoId, novoStatus);
  };

  const handleTentarNovoRisco = () => {
    if (currentUser.role === 'colaborador') {
      setAlertaRbacModal(
        'Seu perfil atual não permite cadastrar novos diagnósticos de riscos. Por favor, leve sua observação ao seu Supervisor ou Coordenador direto.'
      );
      return;
    }
    setIsNovoRiscoOpen(true);
  };

  const hoje = new Date().toISOString().split('T')[0];

  const setoresUnicos = useMemo(() => {
    const s = new Set<string>();
    riscos.forEach((r) => {
      if (r.setor) s.add(r.setor);
    });
    return Array.from(s).sort();
  }, [riscos]);

  const riscosFiltrados = useMemo(() => {
    return riscos.filter((r) => {
      const matchUnidade =
        selectedUnidade === 'Todas as Unidades' ||
        r.unidade.toLowerCase() === selectedUnidade.toLowerCase();

      const matchSetor = selectedSetor === 'todos' || r.setor === selectedSetor;

      const matchTratativa =
        selectedTratativa === 'todos' || r.tratativa === selectedTratativa;

      const matchPlano =
        selectedPlanoAcao === 'todos' ||
        (selectedPlanoAcao === 'com_plano' && r.temPlanoAcao) ||
        (selectedPlanoAcao === 'sem_plano' && !r.temPlanoAcao);

      const matchNivel = selectedNivel === 'todos' || r.nivelRisco === selectedNivel;

      const isVencida =
        r.status === 'Vencido' || (r.dataLimite < hoje && r.status !== 'Controlado');
      const matchVencida = !apenasVencidas || isVencida;

      const matchBusca =
        !busca ||
        r.codigo.toLowerCase().includes(busca.toLowerCase()) ||
        r.processo.toLowerCase().includes(busca.toLowerCase()) ||
        (r.processoCritico && r.processoCritico.toLowerCase().includes(busca.toLowerCase())) ||
        r.descricaoRisco.toLowerCase().includes(busca.toLowerCase()) ||
        (r.riscoRelacionado && r.riscoRelacionado.toLowerCase().includes(busca.toLowerCase())) ||
        (r.consequencia && r.consequencia.toLowerCase().includes(busca.toLowerCase())) ||
        (r.idAsana && r.idAsana.toLowerCase().includes(busca.toLowerCase())) ||
        r.responsavelAcao.toLowerCase().includes(busca.toLowerCase());

      return (
        matchUnidade &&
        matchSetor &&
        matchTratativa &&
        matchPlano &&
        matchNivel &&
        matchVencida &&
        matchBusca
      );
    });
  }, [
    riscos,
    selectedUnidade,
    selectedSetor,
    selectedTratativa,
    selectedPlanoAcao,
    selectedNivel,
    apenasVencidas,
    busca,
    hoje,
  ]);

  const totalRiscos = riscos.length;
  const riscosVencidos = riscos.filter(
    (r) => r.status === 'Vencido' || (r.dataLimite < hoje && r.status !== 'Controlado')
  );
  const riscosCriticos = riscos.filter((r) => r.nivelRisco === 'Crítico' || r.npr >= 12);
  const acoesAsana = riscos.filter(
    (r) =>
      r.tratativa === 'ABRIR PLANO DE AÇÃO' ||
      r.tratativa === 'ABRIR FOLHA DE OCORRÊNCIA' ||
      r.temPlanoAcao
  );

  const handleExportCSV = () => {
    const headers = [
      'Código',
      'Unidade',
      'Setor',
      'Processo Crítico',
      'Risco Relacionado',
      'Consequência',
      'Prevenção',
      'Mitigação',
      'G',
      'U',
      'T',
      'GUT Total',
      'D',
      'C',
      'F',
      'NPR Total',
      'Nível do Risco',
      'Tratativa',
      'ID Asana',
      'Plano de Ação',
      'Responsável',
      'Data Limite',
      'Status',
    ];

    const rows = riscosFiltrados.map((r) => [
      `"${r.codigo}"`,
      `"${r.unidade}"`,
      `"${r.setor || ''}"`,
      `"${(r.processoCritico || r.processo).replace(/"/g, '""')}"`,
      `"${(r.riscoRelacionado || r.descricaoRisco).replace(/"/g, '""')}"`,
      `"${(r.consequencia || '').replace(/"/g, '""')}"`,
      `"${(r.prevencao || '').replace(/"/g, '""')}"`,
      `"${(r.mitigacao || '').replace(/"/g, '""')}"`,
      r.gravidade,
      r.urgencia,
      r.tendencia,
      r.gutTotal,
      r.deteccao,
      r.classificacao,
      r.frequencia,
      r.npr,
      `"${r.nivelRisco}"`,
      `"${r.tratativa}"`,
      `"${r.idAsana || ''}"`,
      `"${(r.planoAcaoDescricao || '').replace(/"/g, '""')}"`,
      `"${r.responsavelAcao}"`,
      `"${r.dataLimite}"`,
      `"${r.status}"`,
    ]);

    const csvContent =
      'data:text/csv;charset=utf-8,\uFEFF' +
      [headers.join(';'), ...rows.map((e) => e.join(';'))].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute(
      'download',
      `Levantamento_Riscos_Saritur_${new Date().toISOString().split('T')[0]}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Header Principal */}
      <div className="saritur-card p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-start sm:items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-[#FFF5F0] text-[#F37137] border border-[#F37137]/20 flex items-center justify-center shrink-0">
            <ShieldAlert className="w-5 h-5" strokeWidth={1.75} />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl font-bold text-[#4E3205] tracking-tight">
                Levantamento e Gerenciamento de Riscos
              </h1>
              <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#FAF8F5] text-[#6B5D4D] border border-[#E7E5E0]">
                SGI 676/17 · Rev03
              </span>
            </div>
            <p className="text-xs text-[#6B655D] mt-1">
              Diagnóstico de processos críticos por unidade, matriz GUT & NPR e acompanhamento integrado de planos de ação no Asana.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={handleExportCSV}
            className="px-3.5 py-2.5 rounded-xl bg-[#F5F4F1] hover:bg-[#ECE9E3] text-[#4E3205] font-semibold text-xs transition flex items-center gap-1.5 border border-[#E7E5E0]"
            title="Exportar dados do levantamento para CSV / Excel"
          >
            <Download className="w-4 h-4" strokeWidth={1.75} />
            Exportar CSV
          </button>

          {currentUser.role !== 'colaborador' && (
            <button
              onClick={handleTentarNovoRisco}
              className="px-4 py-2.5 rounded-xl bg-[#F37137] hover:bg-[#E05E25] text-white font-semibold text-xs shadow-sm transition flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" strokeWidth={1.75} />
              Novo Diagnóstico
            </button>
          )}

          <a
            href="https://app.asana.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#4E3205] hover:bg-[#3A2403] text-white text-xs font-semibold shadow-sm transition"
          >
            <span>Asana Hub</span>
            <ExternalLink className="w-3.5 h-3.5 text-[#F6D317]" strokeWidth={1.75} />
          </a>
        </div>
      </div>

      {/* Banner de RBAC por Unidade */}
      {currentUser.role === 'colaborador' ? (
        <div className="px-5 py-3.5 bg-[#F4FAF6] border border-emerald-200/80 rounded-2xl text-xs text-emerald-950 flex flex-wrap items-center justify-between gap-2">
          <span>
            <strong className="font-semibold">Consulta Operacional ({currentUser.cargo}):</strong> Visualização segmentada para os riscos da unidade <strong>{currentUser.unidade}</strong>.
          </span>
          <span className="text-[11px] font-semibold text-emerald-800 bg-white px-2.5 py-0.5 rounded-full border border-emerald-200">
            ISO 9001 · RBAC
          </span>
        </div>
      ) : currentUser.role === 'gestor' ? (
        <div className="px-5 py-3.5 bg-[#FFFDF5] border border-[#F6D317]/60 rounded-2xl text-xs text-[#4E3205] flex flex-wrap items-center justify-between gap-2">
          <span>
            <strong className="font-semibold">Alçada de Liderança ({currentUser.cargo}):</strong> Tratativa e acompanhamento autorizados para a unidade <strong>{currentUser.unidade}</strong>.
          </span>
          <span className="text-[11px] font-semibold text-[#4E3205] bg-white px-2.5 py-0.5 rounded-full border border-[#E7E5E0]">
            Gestão Local
          </span>
        </div>
      ) : null}

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <button
          type="button"
          onClick={() => {
            setSelectedNivel('todos');
            setApenasVencidas(false);
          }}
          className="saritur-card saritur-card-interactive p-5 text-left flex items-center justify-between"
        >
          <div>
            <p className="text-[11px] font-semibold text-[#7A746B] uppercase tracking-wider">
              Processos Mapeados
            </p>
            <p className="text-2xl font-bold text-[#4E3205] mt-1 tabular-nums">{totalRiscos}</p>
            <p className="text-[11px] text-[#8E887E] mt-1">14 Unidades da Saritur</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-[#FAF8F5] text-[#4E3205] border border-[#E7E5E0] flex items-center justify-center">
            <ListTodo className="w-5 h-5" strokeWidth={1.75} />
          </div>
        </button>

        <button
          type="button"
          onClick={() => setApenasVencidas(!apenasVencidas)}
          className={`saritur-card saritur-card-interactive p-5 text-left flex items-center justify-between ${
            apenasVencidas ? 'ring-2 ring-red-400 bg-red-50/40' : ''
          }`}
        >
          <div>
            <p className="text-[11px] font-semibold text-red-700 uppercase tracking-wider">
              Ações Asana Vencidas
            </p>
            <p className="text-2xl font-bold text-red-700 mt-1 tabular-nums">
              {riscosVencidos.length}
            </p>
            <p className="text-[11px] text-red-600/80 mt-1">
              {apenasVencidas ? 'Filtro ativo (clique p/ limpar)' : 'Clique para filtrar'}
            </p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 border border-red-200/70 flex items-center justify-center">
            <AlertOctagon className="w-5 h-5" strokeWidth={1.75} />
          </div>
        </button>

        <button
          type="button"
          onClick={() => setSelectedNivel(selectedNivel === 'Crítico' ? 'todos' : 'Crítico')}
          className={`saritur-card saritur-card-interactive p-5 text-left flex items-center justify-between ${
            selectedNivel === 'Crítico' ? 'ring-2 ring-[#F37137] bg-[#FFF5F0]/50' : ''
          }`}
        >
          <div>
            <p className="text-[11px] font-semibold text-[#7A746B] uppercase tracking-wider">
              Severidade Crítica
            </p>
            <p className="text-2xl font-bold text-[#F37137] mt-1 tabular-nums">
              {riscosCriticos.length}
            </p>
            <p className="text-[11px] text-[#8E887E] mt-1">NPR ≥ 12 · Tratativa prioritária</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-[#FFF5F0] text-[#F37137] border border-[#F37137]/20 flex items-center justify-center">
            <AlertTriangle className="w-5 h-5" strokeWidth={1.75} />
          </div>
        </button>

        <button
          type="button"
          onClick={() => setActiveView('asana')}
          className="saritur-card saritur-card-interactive p-5 text-left flex items-center justify-between"
        >
          <div>
            <p className="text-[11px] font-semibold text-[#7A746B] uppercase tracking-wider">
              Planos no Asana
            </p>
            <p className="text-2xl font-bold text-emerald-700 mt-1 tabular-nums">
              {acoesAsana.length}
            </p>
            <p className="text-[11px] text-[#8E887E] mt-1 tabular-nums">
              {Math.round((acoesAsana.length / (totalRiscos || 1)) * 100)}% de cobertura
            </p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200/70 flex items-center justify-center">
            <CheckCircle2 className="w-5 h-5" strokeWidth={1.75} />
          </div>
        </button>
      </div>

      {/* Navegação Segmented Control */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex flex-wrap items-center gap-1.5 bg-[#EFECE6] p-1.5 rounded-2xl border border-[#E7E5E0]">
          <button
            onClick={() => setActiveView('matriz')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition flex items-center gap-2 ${
              activeView === 'matriz'
                ? 'bg-white text-[#4E3205] shadow-sm'
                : 'text-[#6B655D] hover:text-[#4E3205]'
            }`}
          >
            <FileSpreadsheet className="w-4 h-4 text-[#F37137]" strokeWidth={1.75} />
            Matriz SGI 676/17
          </button>

          <button
            onClick={() => setActiveView('asana')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition flex items-center gap-2 ${
              activeView === 'asana'
                ? 'bg-white text-[#4E3205] shadow-sm'
                : 'text-[#6B655D] hover:text-[#4E3205]'
            }`}
          >
            <Sparkles className="w-4 h-4 text-[#F37137]" strokeWidth={1.75} />
            <span>Planos no Asana</span>
            <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-[#FFF5F0] text-[#C2410C] tabular-nums">
              {acoesAsana.length}
            </span>
          </button>

          <button
            onClick={() => setActiveView('graficos')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition flex items-center gap-2 ${
              activeView === 'graficos'
                ? 'bg-white text-[#4E3205] shadow-sm'
                : 'text-[#6B655D] hover:text-[#4E3205]'
            }`}
          >
            <BarChart3 className="w-4 h-4 text-[#F37137]" strokeWidth={1.75} />
            Diagnóstico & Gráficos
          </button>
        </div>

        <span className="text-xs text-[#7A746B] tabular-nums">
          Mostrando <strong className="text-[#4E3205]">{riscosFiltrados.length}</strong> de {totalRiscos} registros
        </span>
      </div>

      {/* Barra de Filtros */}
      <div className="saritur-card p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#4E3205]">
            <Filter className="w-4 h-4 text-[#F37137]" strokeWidth={1.75} />
            Filtros e Segmentações do Diagnóstico
          </div>

          {apenasVencidas && (
            <button
              onClick={() => setApenasVencidas(false)}
              className="px-3 py-1 rounded-lg bg-red-50 text-red-700 text-[11px] font-semibold border border-red-200 hover:bg-red-100 transition"
            >
              Limpar filtro de vencidas ✕
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <div>
            <label className="block text-[11px] font-semibold text-[#6B655D] mb-1.5">
              Unidade Operacional
            </label>
            <select
              value={selectedUnidade}
              onChange={(e) => setSelectedUnidade(e.target.value)}
              className="w-full bg-[#FAF8F5] border border-[#E7E5E0] rounded-xl px-3 py-2 text-xs text-[#1F1A14] focus:ring-2 focus:ring-[#F37137]/30 focus:border-[#F37137] focus:outline-none font-medium"
            >
              {unidades.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-[#6B655D] mb-1.5">
              Setor / Departamento
            </label>
            <select
              value={selectedSetor}
              onChange={(e) => setSelectedSetor(e.target.value)}
              className="w-full bg-[#FAF8F5] border border-[#E7E5E0] rounded-xl px-3 py-2 text-xs text-[#1F1A14] focus:ring-2 focus:ring-[#F37137]/30 focus:border-[#F37137] focus:outline-none"
            >
              <option value="todos">Todos os Setores</option>
              {setoresUnicos.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-[#6B655D] mb-1.5">
              Tratativa SGQ
            </label>
            <select
              value={selectedTratativa}
              onChange={(e) => setSelectedTratativa(e.target.value)}
              className="w-full bg-[#FAF8F5] border border-[#E7E5E0] rounded-xl px-3 py-2 text-xs text-[#1F1A14] focus:ring-2 focus:ring-[#F37137]/30 focus:border-[#F37137] focus:outline-none"
            >
              <option value="todos">Todas as Tratativas</option>
              <option value="ABRIR PLANO DE AÇÃO">ABRIR PLANO DE AÇÃO</option>
              <option value="ACOMPANHAR">ACOMPANHAR</option>
              <option value="ABRIR FOLHA DE OCORRÊNCIA">ABRIR FOLHA DE OCORRÊNCIA</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-[#6B655D] mb-1.5">
              Nível do Risco
            </label>
            <select
              value={selectedNivel}
              onChange={(e) => setSelectedNivel(e.target.value)}
              className="w-full bg-[#FAF8F5] border border-[#E7E5E0] rounded-xl px-3 py-2 text-xs text-[#1F1A14] focus:ring-2 focus:ring-[#F37137]/30 focus:border-[#F37137] focus:outline-none"
            >
              <option value="todos">Todos os Níveis</option>
              <option value="Crítico">Crítico (NPR ≥ 12 / GUT ≥ 60)</option>
              <option value="Alto">Alto</option>
              <option value="Médio">Médio</option>
              <option value="Baixo">Baixo</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-[#6B655D] mb-1.5">
              Pesquisa Rápida
            </label>
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#8E887E]" strokeWidth={1.75} />
              <input
                type="text"
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                placeholder="Processo, causa, Asana ID..."
                className="w-full bg-[#FAF8F5] border border-[#E7E5E0] rounded-xl pl-9 pr-3 py-2 text-xs text-[#1F1A14] placeholder:text-[#8E887E] focus:ring-2 focus:ring-[#F37137]/30 focus:border-[#F37137] focus:outline-none"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Conteúdo Principal */}
      {activeView === 'matriz' && (
        <RiscosMatrixTable
          riscos={riscosFiltrados}
          onOpenDetail={(risco) => setDetailRisco(risco)}
          onOpenAsanaModal={handleTentarAbrirAsana}
          onSendEmailAlert={onSendEmailAlert}
          onUpdateRiscoStatus={handleTentarAtualizarStatus}
        />
      )}

      {activeView === 'asana' && (
        <RiscosAsanaBoard
          riscos={riscosFiltrados}
          onOpenDetail={(risco) => setDetailRisco(risco)}
          onOpenAsanaModal={handleTentarAbrirAsana}
          onSendEmailAlert={onSendEmailAlert}
          onUpdateRiscoStatus={handleTentarAtualizarStatus}
        />
      )}

      {activeView === 'graficos' && (
        <RiscosDiagnosticsAnalytics riscos={riscosFiltrados} unidades={unidades} />
      )}

      {/* Modais */}
      {detailRisco && (
        <RiscoDetailModal
          risco={detailRisco}
          onClose={() => setDetailRisco(null)}
          onOpenAsanaModal={(risco) => {
            setDetailRisco(null);
            handleTentarAbrirAsana(risco);
          }}
          onSendEmailAlert={onSendEmailAlert}
          onUpdateRiscoStatus={handleTentarAtualizarStatus}
        />
      )}

      {asanaModalRisco && (
        <AsanaActionModal
          risco={asanaModalRisco}
          onClose={() => setAsanaModalRisco(null)}
          onSave={(updated) => {
            if (onUpdateFullRisco) {
              onUpdateFullRisco(updated);
            }
          }}
        />
      )}

      {isNovoRiscoOpen && (
        <NovoRiscoModal
          unidades={unidades}
          onClose={() => setIsNovoRiscoOpen(false)}
          onSave={(novo) => {
            if (onAddRisco) {
              onAddRisco(novo);
            }
          }}
        />
      )}

      {/* Alerta RBAC */}
      {alertaRbacModal && (
        <div className="fixed inset-0 z-50 bg-[#1F1A14]/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-[#E7E5E0] shadow-2xl max-w-md w-full p-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-red-50 border border-red-200 flex items-center justify-center text-red-600 shrink-0">
                <ShieldAlert className="w-5 h-5" strokeWidth={1.75} />
              </div>
              <div>
                <h3 className="font-bold text-sm text-[#4E3205]">
                  Restrição de Alçada por Unidade (RBAC)
                </h3>
                <p className="text-[11px] text-[#7A746B]">ISO 9001:2015 · Diretriz de Governança</p>
              </div>
            </div>
            <div className="p-3.5 bg-[#FAF8F5] rounded-2xl border border-[#E7E5E0] text-xs text-[#4E3205] leading-relaxed">
              {alertaRbacModal}
            </div>
            <div className="flex justify-end pt-1">
              <button
                onClick={() => setAlertaRbacModal(null)}
                className="px-4 py-2 rounded-xl bg-[#4E3205] hover:bg-[#3A2403] text-white font-semibold text-xs transition"
              >
                Compreendido
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
