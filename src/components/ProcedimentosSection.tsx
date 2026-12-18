import React, { useState, useMemo } from 'react';
import {
  FileText,
  Search,
  Filter,
  Eye,
  Download,
  GitPullRequest,
  CheckCircle2,
  XCircle,
  Clock,
  BookOpen,
  PlusCircle,
  PenTool,
  Send,
  FileBadge,
  Lock,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import {
  ProcedimentoItem,
  TipoProcedimento,
  SolicitacaoRevisaoProcedimento,
  MotivoRevisaoProcedimento,
  UserProfile,
  ProvaTreinamento,
} from '../types';
import { ModalConfereGestor } from './ModalConfereGestor';
import { gerarOuObterProvaParaTreinamento } from '../data/provasDataset';
import { verificarAcessoDocumento } from '../data/authService';

interface ProcedimentosSectionProps {
  procedimentos: ProcedimentoItem[];
  solicitacoes: SolicitacaoRevisaoProcedimento[];
  onAddSolicitacao: (solicitacao: SolicitacaoRevisaoProcedimento) => void;
  onUpdateSolicitacaoStatus: (
    solicitacaoId: string,
    status: SolicitacaoRevisaoProcedimento['status'],
    parecer?: string
  ) => void;
  currentUser: UserProfile;
}

export const ProcedimentosSection: React.FC<ProcedimentosSectionProps> = ({
  procedimentos,
  solicitacoes,
  onAddSolicitacao,
  onUpdateSolicitacaoStatus,
  currentUser,
}) => {
  const [selectedTipo, setSelectedTipo] = useState<string>('todos');
  const [selectedArea, setSelectedArea] = useState<string>('todas');
  const [selectedSetor, setSelectedSetor] = useState<string>('todos');
  const [buscaAssunto, setBuscaAssunto] = useState<string>('');
  const [feedbackNotice, setFeedbackNotice] = useState<string | null>(null);

  // Modal de solicitação de revisão
  const [revisionModalOpen, setRevisionModalOpen] = useState(false);
  const [selectedProcedimento, setSelectedProcedimento] = useState<ProcedimentoItem | null>(null);
  const [motivoSelecionado, setMotivoSelecionado] =
    useState<MotivoRevisaoProcedimento>('mudanca_processo');
  const [motivoOutro, setMotivoOutro] = useState('');
  const [oQueRevisar, setOQueRevisar] = useState('');
  const [justificativa, setJustificativa] = useState('');

  // Modal de visualização do documento
  const [viewDocModalOpen, setViewDocModalOpen] = useState(false);
  const [viewingDoc, setViewingDoc] = useState<ProcedimentoItem | null>(null);

  // Modal de análise pela qualidade
  const [analiseModalOpen, setAnaliseModalOpen] = useState(false);
  const [solicitacaoEmAnalise, setSolicitacaoEmAnalise] =
    useState<SolicitacaoRevisaoProcedimento | null>(null);
  const [parecerTexto, setParecerTexto] = useState('');

  // Prévia e Confere da Prova
  const [previewProvaGerada, setPreviewProvaGerada] = useState<ProvaTreinamento | null>(null);
  const [confereModalOpen, setConfereModalOpen] = useState(false);
  const [provaConferidaPeloGestor, setProvaConferidaPeloGestor] = useState(false);

  // Segurança RBAC
  const [docBloqueadoModal, setDocBloqueadoModal] = useState<ProcedimentoItem | null>(null);
  const [permissaoCriarNegadaModal, setPermissaoCriarNegadaModal] = useState(false);
  const [novoProcessoModalOpen, setNovoProcessoModalOpen] = useState(false);
  const [novoProcessoForm, setNovoProcessoForm] = useState({
    titulo: '',
    tipo: 'GRD' as TipoProcedimento,
    setor: currentUser.setor || 'Operações / Tráfego',
    objetivo: '',
    justificativa: '',
    etapasRotina: '',
  });

  const areasUnicas = useMemo(
    () => Array.from(new Set(procedimentos.map((p) => p.area))).sort(),
    [procedimentos]
  );

  const setoresUnicos = useMemo(
    () => Array.from(new Set(procedimentos.map((p) => p.setor))).sort(),
    [procedimentos]
  );

  const procedimentosFiltrados = useMemo(() => {
    return procedimentos.filter((proc) => {
      const matchTipo = selectedTipo === 'todos' || proc.tipo === selectedTipo;
      const matchArea = selectedArea === 'todas' || proc.area === selectedArea;
      const matchSetor = selectedSetor === 'todos' || proc.setor === selectedSetor;
      const matchBusca =
        !buscaAssunto ||
        proc.codigo.toLowerCase().includes(buscaAssunto.toLowerCase()) ||
        proc.titulo.toLowerCase().includes(buscaAssunto.toLowerCase()) ||
        proc.assunto.toLowerCase().includes(buscaAssunto.toLowerCase()) ||
        proc.tags.some((t) => t.toLowerCase().includes(buscaAssunto.toLowerCase()));

      return matchTipo && matchArea && matchSetor && matchBusca;
    });
  }, [procedimentos, selectedTipo, selectedArea, selectedSetor, buscaAssunto]);

  const handleOpenRevisionModal = (proc: ProcedimentoItem) => {
    setSelectedProcedimento(proc);
    setMotivoSelecionado('mudanca_processo');
    setMotivoOutro('');
    setOQueRevisar('');
    setJustificativa('');
    setRevisionModalOpen(true);
  };

  const handleEnviarSolicitacao = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProcedimento || !oQueRevisar.trim()) return;

    const novaSolicitacao: SolicitacaoRevisaoProcedimento = {
      id: `sol-proc-${Date.now()}`,
      procedimentoId: selectedProcedimento.id,
      codigoProcedimento: selectedProcedimento.codigo,
      tituloProcedimento: selectedProcedimento.titulo,
      tipoProcedimento: selectedProcedimento.tipo,
      motivo: motivoSelecionado,
      motivoOutroTexto: motivoSelecionado === 'outro' ? motivoOutro : undefined,
      oQueDeveSerRevisado: oQueRevisar,
      justificativa: justificativa || 'Solicitação registrada através do Portal SGQ.',
      solicitanteNome: currentUser.nome,
      solicitanteEmail: currentUser.email,
      solicitanteSetor: currentUser.setor,
      solicitanteUnidade: currentUser.unidade,
      dataSolicitacao: new Date().toLocaleString('pt-BR'),
      status: 'Pendente Validação',
      assinaturasNecessarias: [
        `Gestor do Setor (${selectedProcedimento.setor})`,
        'Gestão da Qualidade (Tatiane Vilanova)',
        'Diretoria Técnica de Operações',
      ],
      assinaturasColetadas: [],
    };

    onAddSolicitacao(novaSolicitacao);
    setRevisionModalOpen(false);
  };

  const motivosDescricao: Record<MotivoRevisaoProcedimento, string> = {
    mudanca_processo: 'Mudança de Processo (Nova rotina operacional, nova tecnologia ou fluxo)',
    mudanca_responsabilidades:
      'Mudança de Responsabilidades (Transferência de atribuições entre setores/cargos)',
    atualizacao_legislativa:
      'Atualização Legislativa / Portaria / NRs (Exigências de órgãos como ANTT, DER, MTE)',
    melhoria_continua: 'Oportunidade de Melhoria Contínua / Redução de Desvios e Falhas',
    outro: 'Outro Motivo Específico',
  };

  const showLocalFeedback = (msg: string) => {
    setFeedbackNotice(msg);
    setTimeout(() => setFeedbackNotice(null), 3500);
  };

  return (
    <div className="space-y-6">
      {feedbackNotice && (
        <div className="px-4 py-3 rounded-2xl bg-[#4E3205] text-white text-xs font-medium flex items-center justify-between shadow-sm">
          <span>{feedbackNotice}</span>
          <button
            type="button"
            onClick={() => setFeedbackNotice(null)}
            className="text-white/70 hover:text-white ml-4 cursor-pointer"
          >
            ✕
          </button>
        </div>
      )}

      {/* Header */}
      <div className="saritur-card p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <span className="p-3 bg-[#FFF5F0] text-[#F37137] rounded-2xl shrink-0">
            <FileText strokeWidth={1.75} className="w-5 h-5" />
          </span>
          <div>
            <h1 className="text-xl font-bold text-[#4E3205]">Procedimentos Padrões</h1>
            <p className="text-xs text-[#5C554C] mt-0.5">
              Books de Processos, GRD&apos;s (Guias de Rotina) e Políticas Corporativas
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 flex-wrap">
          <div className="text-xs text-[#5C554C] tabular-nums flex items-center gap-2">
            <span>
              <strong className="text-[#4E3205]">{procedimentos.length}</strong> cadastrados
            </span>
            <span aria-hidden="true">·</span>
            <span>
              <strong className="text-[#B45309]">
                {solicitacoes.filter((s) => s.status === 'Pendente Validação').length}
              </strong>{' '}
              revisões pendentes
            </span>
          </div>

          <button
            type="button"
            onClick={() => {
              if (currentUser.role === 'colaborador') {
                setPermissaoCriarNegadaModal(true);
              } else {
                setNovoProcessoModalOpen(true);
              }
            }}
            className="px-4 py-2.5 rounded-xl bg-[#F37137] hover:bg-[#E05E24] text-white font-semibold text-xs flex items-center gap-2 transition cursor-pointer whitespace-nowrap"
          >
            <PlusCircle strokeWidth={1.75} className="w-4 h-4" />
            <span>Solicitar Novo Processo</span>
          </button>
        </div>
      </div>

      {/* Tabs por tipo de procedimento */}
      <div className="flex items-center gap-1.5 bg-[#F3F2EF] p-1 rounded-xl w-fit max-w-full overflow-x-auto">
        {[
          { id: 'todos', label: 'Todos os Documentos', count: procedimentos.length },
          {
            id: 'Book',
            label: "Book's de Processos",
            count: procedimentos.filter((p) => p.tipo === 'Book').length,
          },
          {
            id: 'GRD',
            label: "GRD's (Rotinas Diárias)",
            count: procedimentos.filter((p) => p.tipo === 'GRD').length,
          },
          {
            id: 'Política',
            label: 'Políticas Corporativas',
            count: procedimentos.filter((p) => p.tipo === 'Política').length,
          },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setSelectedTipo(tab.id)}
            className={`px-3.5 py-2 rounded-lg text-xs transition whitespace-nowrap flex items-center gap-2 cursor-pointer ${
              selectedTipo === tab.id
                ? 'bg-white text-[#4E3205] font-semibold shadow-xs'
                : 'text-[#5C554C] hover:text-[#1F1A14]'
            }`}
          >
            <span>{tab.label}</span>
            <span className="text-[11px] text-[#8C857B] tabular-nums">{tab.count}</span>
          </button>
        ))}
      </div>

      {/* Barra de Filtros */}
      <div className="saritur-card p-5 space-y-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#4E3205]">
          <Filter strokeWidth={1.75} className="w-4 h-4 text-[#F37137]" />
          <span>Filtros de Segmentação</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-[11px] font-medium text-[#5C554C] mb-1.5">
              Área Funcional
            </label>
            <select
              value={selectedArea}
              onChange={(e) => setSelectedArea(e.target.value)}
              className="w-full bg-[#FAF9F7] border border-[#E7E5E0] rounded-xl px-3 py-2 text-xs text-[#1F1A14] focus:border-[#F37137] focus:outline-none"
            >
              <option value="todas">Todas as Áreas</option>
              {areasUnicas.map((area) => (
                <option key={area} value={area}>
                  {area}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-medium text-[#5C554C] mb-1.5">
              Setor / Departamento
            </label>
            <select
              value={selectedSetor}
              onChange={(e) => setSelectedSetor(e.target.value)}
              className="w-full bg-[#FAF9F7] border border-[#E7E5E0] rounded-xl px-3 py-2 text-xs text-[#1F1A14] focus:border-[#F37137] focus:outline-none"
            >
              <option value="todos">Todos os Setores</option>
              {setoresUnicos.map((setor) => (
                <option key={setor} value={setor}>
                  {setor}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-2">
            <label className="block text-[11px] font-medium text-[#5C554C] mb-1.5">
              Buscar por Assunto, Código ou Palavra-Chave
            </label>
            <div className="relative">
              <Search
                strokeWidth={1.75}
                className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#8C857B]"
              />
              <input
                type="text"
                value={buscaAssunto}
                onChange={(e) => setBuscaAssunto(e.target.value)}
                placeholder="Ex: Abastecimento, Limpeza, 28, Almoxarifado, Combustível..."
                className="w-full bg-[#FAF9F7] border border-[#E7E5E0] rounded-xl pl-9 pr-4 py-2 text-xs text-[#1F1A14] focus:bg-white focus:border-[#F37137] focus:outline-none"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Lista de Procedimentos */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {procedimentosFiltrados.map((proc) => {
          const restrito =
            currentUser.role === 'colaborador' && !verificarAcessoDocumento(currentUser, proc).permitido;
          return (
            <div
              key={proc.id}
              className="saritur-card saritur-card-interactive p-5 flex flex-col justify-between group"
            >
              <div className="space-y-3">
                {/* Unboxed clean metadata */}
                <div className="flex items-center justify-between text-xs text-[#8C857B]">
                  <span className="font-semibold text-[#F37137]">
                    {proc.tipo} · {proc.codigo}
                  </span>
                  <span className="tabular-nums font-medium text-[#4E3205]">
                    {proc.revisaoAtual}
                  </span>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-[#4E3205] leading-snug group-hover:text-[#F37137] transition-colors">
                    {proc.titulo}
                  </h3>
                  <p className="text-xs text-[#5C554C] mt-1.5 line-clamp-2 leading-relaxed">
                    {proc.descricao}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#EFECE7] space-y-1.5 text-[11px] text-[#5C554C]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#8C857B]">Área / Setor</span>
                    <span className="font-medium text-[#1F1A14] text-right">
                      {proc.area} · {proc.setor}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#8C857B]">Assunto</span>
                    <span className="font-medium text-[#1F1A14] truncate max-w-[190px]">
                      {proc.assunto}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#8C857B]">Última revisão</span>
                    <span className="font-medium text-[#1F1A14] tabular-nums">
                      {proc.dataRevisao}
                    </span>
                  </div>
                </div>

                {proc.tags.length > 0 && (
                  <p className="text-[11px] text-[#8C857B] truncate">
                    {proc.tags.map((t) => `#${t}`).join('  ·  ')}
                  </p>
                )}

                {currentUser.role === 'colaborador' && (
                  <div className="pt-1 text-[11px] font-medium flex items-center gap-1.5">
                    {!restrito ? (
                      <span className="text-[#16A34A] flex items-center gap-1.5">
                        <CheckCircle2 strokeWidth={1.75} className="w-3.5 h-3.5" />
                        Liberado para {currentUser.cargo}
                      </span>
                    ) : (
                      <span className="text-[#B45309] flex items-center gap-1.5">
                        <Lock strokeWidth={1.75} className="w-3.5 h-3.5" />
                        Acesso restrito · ISO 7.5.3
                      </span>
                    )}
                  </div>
                )}
              </div>

              <div className="mt-5 pt-3.5 border-t border-[#EFECE7] flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const check = verificarAcessoDocumento(currentUser, proc);
                    if (!check.permitido) {
                      setDocBloqueadoModal(proc);
                    } else {
                      setViewingDoc(proc);
                      setViewDocModalOpen(true);
                    }
                  }}
                  className={`flex-1 py-2 px-3 rounded-xl font-semibold text-xs flex items-center justify-center gap-1.5 transition cursor-pointer whitespace-nowrap ${
                    restrito
                      ? 'bg-[#FFFBEB] hover:bg-[#FEF3C7] text-[#92400E] border border-[#F6D317]/40'
                      : 'bg-[#F5F4F1] hover:bg-[#EFECE7] text-[#4E3205]'
                  }`}
                >
                  {restrito ? (
                    <>
                      <Lock strokeWidth={1.75} className="w-3.5 h-3.5" />
                      <span>Restrito</span>
                    </>
                  ) : (
                    <>
                      <Eye strokeWidth={1.75} className="w-3.5 h-3.5" />
                      <span>Visualizar</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    if (currentUser.role === 'colaborador') {
                      setPermissaoCriarNegadaModal(true);
                    } else {
                      handleOpenRevisionModal(proc);
                    }
                  }}
                  className="flex-1 py-2 px-3 rounded-xl bg-[#FFF5F0] hover:bg-[#FFE8DC] text-[#C2410C] font-semibold text-xs flex items-center justify-center gap-1.5 transition cursor-pointer whitespace-nowrap"
                  title={
                    currentUser.role === 'colaborador'
                      ? 'Diretriz de Segurança: Leve sua sugestão ao seu Supervisor ou Coordenador'
                      : 'Abrir solicitação de alteração para validação da Qualidade'
                  }
                >
                  <GitPullRequest strokeWidth={1.75} className="w-3.5 h-3.5" />
                  <span>Solicitar Revisão</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Histórico de Solicitações */}
      <div className="saritur-card p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <FileBadge strokeWidth={1.75} className="w-4 h-4 text-[#F37137]" />
            <h3 className="text-sm font-semibold text-[#4E3205]">
              Solicitações de Revisão em Andamento ({solicitacoes.length})
            </h3>
          </div>
          <span className="text-xs text-[#8C857B]">
            Solicitação · Validação SGQ · Assinaturas
          </span>
        </div>

        {solicitacoes.length === 0 ? (
          <p className="text-xs text-[#8C857B] py-6 text-center">
            Nenhuma solicitação de revisão cadastrada no momento.
          </p>
        ) : (
          <div className="overflow-x-auto rounded-2xl border border-[#E7E5E0]">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAF9F7] text-[#8C857B] font-semibold border-b border-[#E7E5E0]">
                <tr>
                  <th className="py-3 px-4">Procedimento</th>
                  <th className="py-3 px-4">Motivo</th>
                  <th className="py-3 px-4">O que revisar</th>
                  <th className="py-3 px-4">Solicitante</th>
                  <th className="py-3 px-4">Data</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Ação</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFECE7] bg-white">
                {solicitacoes.map((sol) => (
                  <tr key={sol.id} className="hover:bg-[#FAF9F7] transition-colors">
                    <td className="py-3.5 px-4">
                      <span className="font-semibold text-[#4E3205] block">
                        {sol.codigoProcedimento}
                      </span>
                      <span className="text-[11px] text-[#8C857B] truncate block max-w-[170px]">
                        {sol.tituloProcedimento}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-[#5C554C]">
                      {sol.motivo === 'mudanca_processo' && 'Mudança de Processo'}
                      {sol.motivo === 'mudanca_responsabilidades' && 'Mudança de Responsabilidades'}
                      {sol.motivo === 'atualizacao_legislativa' && 'Atualização NR / Legal'}
                      {sol.motivo === 'melhoria_continua' && 'Melhoria Contínua'}
                      {sol.motivo === 'outro' && `Outro: ${sol.motivoOutroTexto || ''}`}
                    </td>
                    <td className="py-3.5 px-4 max-w-xs">
                      <p className="line-clamp-2 text-[#1F1A14]">{sol.oQueDeveSerRevisado}</p>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="font-medium text-[#1F1A14] block">{sol.solicitanteNome}</span>
                      <span className="text-[11px] text-[#8C857B]">
                        {sol.solicitanteSetor} · {sol.solicitanteUnidade}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-[#5C554C] text-[11px] tabular-nums">
                      {sol.dataSolicitacao}
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-flex items-center gap-1.5 text-[11px] font-semibold ${
                          sol.status === 'Pendente Validação'
                            ? 'text-[#B45309]'
                            : sol.status === 'Aprovado para Assinatura'
                            ? 'text-[#2563EB]'
                            : sol.status === 'Concluído'
                            ? 'text-[#16A34A]'
                            : 'text-[#DC2626]'
                        }`}
                      >
                        {sol.status === 'Pendente Validação' && (
                          <Clock strokeWidth={1.75} className="w-3.5 h-3.5" />
                        )}
                        {sol.status === 'Aprovado para Assinatura' && (
                          <PenTool strokeWidth={1.75} className="w-3.5 h-3.5" />
                        )}
                        {sol.status === 'Concluído' && (
                          <CheckCircle2 strokeWidth={1.75} className="w-3.5 h-3.5" />
                        )}
                        {sol.status === 'Reprovado' && (
                          <XCircle strokeWidth={1.75} className="w-3.5 h-3.5" />
                        )}
                        {sol.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      {currentUser.role === 'qualidade' && sol.status === 'Pendente Validação' ? (
                        <button
                          type="button"
                          onClick={() => {
                            setSolicitacaoEmAnalise(sol);
                            setParecerTexto('');
                            setAnaliseModalOpen(true);
                          }}
                          className="px-3 py-1.5 bg-[#F37137] hover:bg-[#E05E24] text-white rounded-lg text-xs font-semibold transition cursor-pointer"
                        >
                          Analisar
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            setSolicitacaoEmAnalise(sol);
                            setAnaliseModalOpen(true);
                          }}
                          className="px-3 py-1.5 bg-[#F5F4F1] hover:bg-[#EFECE7] text-[#4E3205] rounded-lg text-xs font-semibold transition cursor-pointer"
                        >
                          Ver Parecer
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* MODAL 1: Solicitar Revisão */}
      {revisionModalOpen && selectedProcedimento && (
        <div className="fixed inset-0 z-50 bg-[#1F1A14]/45 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full border border-[#E7E5E0] shadow-2xl overflow-hidden my-auto animate-in fade-in zoom-in-95 duration-150">
            <div className="bg-[#4E3205] px-6 py-4 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <GitPullRequest strokeWidth={1.75} className="w-5 h-5 text-[#F6D317]" />
                <div>
                  <h3 className="font-semibold text-sm">Solicitação de Revisão de Procedimento</h3>
                  <p className="text-[11px] text-white/75">
                    {selectedProcedimento.codigo} — {selectedProcedimento.titulo}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setRevisionModalOpen(false)}
                className="text-white/70 hover:text-white text-lg font-semibold p-1 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleEnviarSolicitacao} className="p-6 space-y-4 max-h-[82vh] overflow-y-auto">
              <div className="p-4 bg-[#FAF9F7] rounded-2xl border border-[#EFECE7] text-xs grid grid-cols-2 gap-3 text-[#5C554C]">
                <div>
                  <span className="text-[#8C857B] block text-[11px]">Tipo & Código</span>
                  <span className="font-semibold text-[#4E3205]">
                    {selectedProcedimento.tipo} ({selectedProcedimento.codigo})
                  </span>
                </div>
                <div>
                  <span className="text-[#8C857B] block text-[11px]">Revisão Atual</span>
                  <span className="font-semibold text-[#F37137]">{selectedProcedimento.revisaoAtual}</span>
                </div>
                <div>
                  <span className="text-[#8C857B] block text-[11px]">Área e Setor</span>
                  <span className="font-medium text-[#1F1A14]">
                    {selectedProcedimento.area} · {selectedProcedimento.setor}
                  </span>
                </div>
                <div>
                  <span className="text-[#8C857B] block text-[11px]">Solicitante</span>
                  <span className="font-medium text-[#1F1A14]">
                    {currentUser.nome} ({currentUser.unidade})
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4E3205] mb-2">
                  1. Motivo da Alteração <span className="text-[#DC2626]">*</span>
                </label>
                <div className="space-y-2">
                  {[
                    {
                      id: 'mudanca_processo' as MotivoRevisaoProcedimento,
                      title: 'Mudança de Processo',
                      desc: 'Alteração na rotina, novos passos operacionais, equipamentos ou ferramentas.',
                    },
                    {
                      id: 'mudanca_responsabilidades' as MotivoRevisaoProcedimento,
                      title: 'Mudança de Responsabilidades',
                      desc: 'Redefinição de cargos, papéis e quem aprova ou executa a atividade.',
                    },
                    {
                      id: 'atualizacao_legislativa' as MotivoRevisaoProcedimento,
                      title: 'Atualização de NRs / Legislação / Órgãos Reguladores',
                      desc: 'Conformidade com ANTT, DER-MG, Resoluções CONTRAN, MTE (NR 20, NR 35).',
                    },
                    {
                      id: 'melhoria_continua' as MotivoRevisaoProcedimento,
                      title: 'Oportunidade de Melhoria Contínua',
                      desc: 'Simplificação de rotina, mitigação de falhas recorrentes ou boas práticas.',
                    },
                    {
                      id: 'outro' as MotivoRevisaoProcedimento,
                      title: 'Outro Motivo Específico',
                      desc: 'Outra necessidade identificada que requeira atualização documental.',
                    },
                  ].map((item) => (
                    <label
                      key={item.id}
                      className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition ${
                        motivoSelecionado === item.id
                          ? 'bg-[#FFF5F0] border-[#F37137] text-[#1F1A14]'
                          : 'bg-white border-[#E7E5E0] hover:bg-[#FAF9F7] text-[#5C554C]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="motivo_revisao"
                        checked={motivoSelecionado === item.id}
                        onChange={() => setMotivoSelecionado(item.id)}
                        className="mt-1 accent-[#F37137]"
                      />
                      <div className="text-xs">
                        <span className="font-semibold text-[#4E3205] block">{item.title}</span>
                        <span className="text-[#8C857B] text-[11px]">{item.desc}</span>
                      </div>
                    </label>
                  ))}
                </div>

                {motivoSelecionado === 'outro' && (
                  <div className="mt-2">
                    <input
                      type="text"
                      value={motivoOutro}
                      onChange={(e) => setMotivoOutro(e.target.value)}
                      placeholder="Descreva brevemente o motivo específico..."
                      className="w-full bg-[#FAF9F7] border border-[#E7E5E0] rounded-xl p-2.5 text-xs text-[#1F1A14] focus:border-[#F37137] focus:outline-none"
                    />
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4E3205] mb-1.5">
                  2. O que deverá ser revisado? <span className="text-[#DC2626]">*</span>
                </label>
                <textarea
                  rows={3}
                  value={oQueRevisar}
                  onChange={(e) => setOQueRevisar(e.target.value)}
                  required
                  placeholder="Ex: Item 4.2 - Alterar o procedimento de teste de ar comprimido..."
                  className="w-full bg-[#FAF9F7] border border-[#E7E5E0] rounded-xl p-3 text-xs text-[#1F1A14] focus:bg-white focus:border-[#F37137] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4E3205] mb-1.5">
                  3. Justificativa e Impactos Esperados
                </label>
                <textarea
                  rows={2}
                  value={justificativa}
                  onChange={(e) => setJustificativa(e.target.value)}
                  placeholder="Explique por que esta alteração é necessária..."
                  className="w-full bg-[#FAF9F7] border border-[#E7E5E0] rounded-xl p-3 text-xs text-[#1F1A14] focus:bg-white focus:border-[#F37137] focus:outline-none"
                />
              </div>

              <div className="bg-[#FFFDF5] p-4 rounded-2xl border border-[#F6D317]/60 text-xs space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-medium text-[#8C857B] block">
                      ISO 9001:2015 · Cláusulas 7.2 e 7.3
                    </span>
                    <h5 className="font-semibold text-[#4E3205]">
                      Confere de Prova Gerada pelo Portal SGQ
                    </h5>
                  </div>
                </div>
                <p className="text-[11px] text-[#5C554C] leading-relaxed">
                  O portal gera automaticamente as questões da prova técnica a partir do conteúdo do procedimento. O gestor confere as perguntas ao submeter a revisão.
                </p>

                <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <span className="text-[11px] text-[#5C554C]">
                    {provaConferidaPeloGestor ? (
                      <span className="text-[#16A34A] font-semibold flex items-center gap-1">
                        <CheckCircle2 strokeWidth={1.75} className="w-3.5 h-3.5" />
                        Prova conferida pelo gestor solicitante
                      </span>
                    ) : (
                      'Conferir questões geradas:'
                    )}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      const prova = gerarOuObterProvaParaTreinamento(
                        selectedProcedimento?.titulo || oQueRevisar || 'Procedimento Operacional Padrão',
                        selectedProcedimento || undefined
                      );
                      setPreviewProvaGerada(prova);
                      setConfereModalOpen(true);
                    }}
                    className="px-3.5 py-2 bg-white hover:bg-[#FAF9F7] text-[#4E3205] font-semibold text-xs rounded-xl border border-[#E7E5E0] flex items-center gap-1.5 transition shrink-0 cursor-pointer"
                  >
                    <BookOpen strokeWidth={1.75} className="w-3.5 h-3.5 text-[#F37137]" />
                    <span>Dar Confere na Prova</span>
                  </button>
                </div>
              </div>

              <div className="pt-3 flex items-center justify-end gap-2 border-t border-[#EFECE7]">
                <button
                  type="button"
                  onClick={() => setRevisionModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-[#F5F4F1] hover:bg-[#EFECE7] text-[#4E3205] font-semibold text-xs transition cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#F37137] hover:bg-[#E05E24] text-white font-semibold text-xs flex items-center gap-1.5 transition cursor-pointer"
                >
                  <Send strokeWidth={1.75} className="w-3.5 h-3.5" />
                  <span>Enviar para Validação</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: Visualizador */}
      {viewDocModalOpen && viewingDoc && (
        <div className="fixed inset-0 z-50 bg-[#1F1A14]/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-3xl w-full border border-[#E7E5E0] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
            <div className="bg-[#4E3205] px-6 py-4 text-white flex items-center justify-between">
              <div>
                <span className="text-[11px] text-[#F6D317] font-medium">
                  {viewingDoc.tipo} · {viewingDoc.codigo}
                </span>
                <h3 className="font-semibold text-sm text-white mt-0.5">{viewingDoc.titulo}</h3>
              </div>
              <button
                type="button"
                onClick={() => setViewDocModalOpen(false)}
                className="text-white/70 hover:text-white text-lg font-semibold p-1 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-5 text-xs text-[#5C554C]">
              <div className="p-4 bg-[#FAF9F7] rounded-2xl border border-[#EFECE7] flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-[#8C857B]">Status: </span>
                  <span className="text-[#16A34A] font-semibold">{viewingDoc.status}</span>
                </div>
                <div>
                  <span className="text-[#8C857B]">Versão vigente: </span>
                  <span className="font-semibold text-[#F37137]">{viewingDoc.revisaoAtual}</span>
                </div>
                <div>
                  <span className="text-[#8C857B]">Homologação: </span>
                  <span className="font-medium text-[#1F1A14] tabular-nums">
                    {viewingDoc.dataRevisao}
                  </span>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-[#4E3205] text-sm mb-1.5">1. Objetivo & Escopo</h4>
                <p className="leading-relaxed bg-[#FAF9F7] p-4 rounded-2xl border border-[#EFECE7]">
                  {viewingDoc.descricao} Este documento aplica-se integralmente a todas as garagens,
                  estações de tráfego, manutenções e setores administrativos do Grupo Saritur.
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-[#4E3205] text-sm mb-1.5">2. Responsabilidades</h4>
                <ul className="list-disc list-inside space-y-1.5 bg-[#FAF9F7] p-4 rounded-2xl border border-[#EFECE7]">
                  <li>
                    <strong className="text-[#1F1A14]">Gestão da Qualidade (Tatiane Vilanova):</strong>{' '}
                    Monitoramento da aderência, controle de versões e auditorias semanais.
                  </li>
                  <li>
                    <strong className="text-[#1F1A14]">Gerência de {viewingDoc.area}:</strong> Garantir
                    que todos os colaboradores estejam treinados e certificados.
                  </li>
                  <li>
                    <strong className="text-[#1F1A14]">Executores do Setor {viewingDoc.setor}:</strong>{' '}
                    Cumprimento estrito das etapas e registro das evidências.
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-[#4E3205] text-sm mb-1.5">3. Histórico de Versões</h4>
                <div className="border border-[#E7E5E0] rounded-2xl overflow-hidden">
                  <table className="w-full text-left text-[11px]">
                    <thead className="bg-[#FAF9F7] font-semibold text-[#8C857B]">
                      <tr>
                        <th className="p-3">Revisão</th>
                        <th className="p-3">Data</th>
                        <th className="p-3">Descrição</th>
                        <th className="p-3">Aprovador</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EFECE7]">
                      <tr>
                        <td className="p-3 font-semibold text-[#F37137]">{viewingDoc.revisaoAtual}</td>
                        <td className="p-3 tabular-nums">{viewingDoc.dataRevisao}</td>
                        <td className="p-3">Revisão geral de procedimentos e alinhamento com NRs.</td>
                        <td className="p-3 font-medium text-[#1F1A14]">Tatiane Vilanova (SGQ)</td>
                      </tr>
                      <tr>
                        <td className="p-3 text-[#8C857B]">Rev. Anterior</td>
                        <td className="p-3 text-[#8C857B] tabular-nums">12/03/2024</td>
                        <td className="p-3 text-[#8C857B]">Emissão e padronização inicial do Grupo.</td>
                        <td className="p-3 text-[#8C857B]">Comitê SGQ</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <div className="p-4 bg-[#FAF9F7] border-t border-[#EFECE7] flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  setViewDocModalOpen(false);
                  handleOpenRevisionModal(viewingDoc);
                }}
                className="px-4 py-2 rounded-xl bg-[#FFF5F0] hover:bg-[#FFE8DC] text-[#C2410C] font-semibold text-xs flex items-center gap-1.5 transition cursor-pointer"
              >
                <GitPullRequest strokeWidth={1.75} className="w-3.5 h-3.5" />
                <span>Solicitar Revisão</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  showLocalFeedback(`Download iniciado: ${viewingDoc.codigo}.pdf (${viewingDoc.revisaoAtual}).`)
                }
                className="px-4 py-2 rounded-xl bg-[#4E3205] hover:bg-[#3A2503] text-white font-semibold text-xs flex items-center gap-1.5 transition cursor-pointer"
              >
                <Download strokeWidth={1.75} className="w-3.5 h-3.5" />
                <span>Baixar Documento PDF</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 3: Parecer */}
      {analiseModalOpen && solicitacaoEmAnalise && (
        <div className="fixed inset-0 z-50 bg-[#1F1A14]/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full border border-[#E7E5E0] shadow-2xl overflow-hidden">
            <div className="bg-[#4E3205] px-6 py-4 text-white flex items-center justify-between">
              <div>
                <span className="text-[11px] text-[#F6D317] font-medium">
                  Avaliação da Qualidade (SGQ)
                </span>
                <h3 className="font-semibold text-sm text-white mt-0.5">
                  {solicitacaoEmAnalise.codigoProcedimento} — {solicitacaoEmAnalise.tituloProcedimento}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setAnaliseModalOpen(false)}
                className="text-white/70 hover:text-white text-lg font-semibold p-1 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="p-6 space-y-4 text-xs">
              <div className="p-4 bg-[#FAF9F7] rounded-2xl border border-[#EFECE7] space-y-2">
                <div>
                  <span className="text-[#8C857B] block text-[11px]">Solicitante</span>
                  <span className="font-semibold text-[#1F1A14]">
                    {solicitacaoEmAnalise.solicitanteNome} · {solicitacaoEmAnalise.solicitanteSetor} (
                    {solicitacaoEmAnalise.solicitanteUnidade})
                  </span>
                </div>
                <div>
                  <span className="text-[#8C857B] block text-[11px]">Motivo Informado</span>
                  <span className="font-medium text-[#5C554C]">
                    {motivosDescricao[solicitacaoEmAnalise.motivo] || solicitacaoEmAnalise.motivo}
                  </span>
                </div>
                <div>
                  <span className="text-[#8C857B] block text-[11px]">O que deve ser revisado</span>
                  <p className="font-medium text-[#1F1A14] bg-white p-3 rounded-xl border border-[#EFECE7] mt-1">
                    {solicitacaoEmAnalise.oQueDeveSerRevisado}
                  </p>
                </div>
              </div>

              {currentUser.role === 'qualidade' &&
              solicitacaoEmAnalise.status === 'Pendente Validação' ? (
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#4E3205] mb-1.5">
                      Parecer Técnico da Qualidade <span className="text-[#DC2626]">*</span>
                    </label>
                    <textarea
                      rows={3}
                      value={parecerTexto}
                      onChange={(e) => setParecerTexto(e.target.value)}
                      placeholder="Descreva a avaliação da Qualidade e encaminhamento para assinaturas..."
                      className="w-full bg-[#FAF9F7] border border-[#E7E5E0] rounded-xl p-3 text-xs text-[#1F1A14] focus:bg-white focus:border-[#F37137] focus:outline-none"
                    />
                  </div>

                  <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#EFECE7]">
                    <button
                      type="button"
                      onClick={() => {
                        onUpdateSolicitacaoStatus(
                          solicitacaoEmAnalise.id,
                          'Reprovado',
                          parecerTexto || 'Solicitação reprovada após análise técnica do SGQ.'
                        );
                        setAnaliseModalOpen(false);
                      }}
                      className="px-4 py-2 rounded-xl bg-[#FEF2F2] hover:bg-[#FEE2E2] text-[#B91C1C] font-semibold text-xs transition flex items-center gap-1.5 cursor-pointer"
                    >
                      <XCircle strokeWidth={1.75} className="w-3.5 h-3.5" />
                      <span>Reprovar</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        onUpdateSolicitacaoStatus(
                          solicitacaoEmAnalise.id,
                          'Aprovado para Assinatura',
                          parecerTexto || 'Aprovado pelo SGQ. Encaminhado para assinaturas digitais.'
                        );
                        setAnaliseModalOpen(false);
                      }}
                      className="px-4 py-2 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold text-xs flex items-center gap-1.5 transition cursor-pointer"
                    >
                      <CheckCircle2 strokeWidth={1.75} className="w-3.5 h-3.5" />
                      <span>Aprovar & Assinaturas</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="p-4 bg-[#FAF9F7] rounded-2xl border border-[#EFECE7] space-y-2">
                  <p className="font-semibold text-[#4E3205]">Histórico de Validação</p>
                  <p className="text-[#5C554C]">
                    {solicitacaoEmAnalise.parecerQualidade ||
                      'Solicitação em análise pelo departamento de Gestão da Qualidade.'}
                  </p>
                  {solicitacaoEmAnalise.assinaturasNecessarias && (
                    <div className="pt-2 border-t border-[#EFECE7]">
                      <span className="text-[11px] font-semibold text-[#4E3205] block mb-1">
                        Signatários Requeridos:
                      </span>
                      <ul className="list-disc list-inside text-[11px] text-[#5C554C] space-y-0.5">
                        {solicitacaoEmAnalise.assinaturasNecessarias.map((ass, i) => (
                          <li key={i}>{ass}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {previewProvaGerada && (
        <ModalConfereGestor
          isOpen={confereModalOpen}
          onClose={() => setConfereModalOpen(false)}
          provaPreview={previewProvaGerada}
          onAprovarProvaProcedimento={() => {
            setProvaConferidaPeloGestor(true);
            setConfereModalOpen(false);
          }}
          currentUser={currentUser}
        />
      )}

      {/* MODAL ACESSO RESTRITO */}
      {docBloqueadoModal && (
        <div className="fixed inset-0 z-50 bg-[#1F1A14]/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-[#E7E5E0] shadow-2xl max-w-lg w-full overflow-hidden">
            <div className="bg-[#4E3205] p-5 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-white/10 text-[#F6D317]">
                  <Lock strokeWidth={1.75} className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm">
                    Acesso Restrito (ISO 9001 · Cláusula 7.5.3)
                  </h3>
                  <p className="text-xs text-white/75">
                    Controle de Confidencialidade da Informação Documentada
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setDocBloqueadoModal(null)}
                className="p-1 text-white/70 hover:text-white cursor-pointer"
              >
                <XCircle strokeWidth={1.75} className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-xs">
              <div className="p-4 rounded-2xl bg-[#FFFDF5] border border-[#F6D317]/60 text-[#4E3205] space-y-2">
                <p className="font-semibold text-sm">
                  A Matriz de Cargos e Competências não prevê essa liberação para o perfil logado no momento.
                </p>
                <p className="text-[#5C554C] leading-relaxed">
                  Em cumprimento ao item <strong>7.5.3</strong> da norma ISO 9001:2015, os documentos operacionais são restritos aos cargos habilitados na Matriz Oficial do SGQ.
                </p>
              </div>

              <div className="bg-[#FAF9F7] p-4 rounded-2xl border border-[#EFECE7] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[#8C857B]">Usuário</span>
                  <span className="font-semibold text-[#1F1A14]">
                    {currentUser.nome} ({currentUser.cargo})
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#8C857B]">Documento</span>
                  <span className="font-semibold text-[#F37137]">
                    {docBloqueadoModal.codigo} · {docBloqueadoModal.titulo}
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-[#FAF9F7] p-4 border-t border-[#EFECE7] flex justify-end">
              <button
                type="button"
                onClick={() => setDocBloqueadoModal(null)}
                className="px-5 py-2 rounded-xl bg-[#4E3205] hover:bg-[#3A2503] text-white font-semibold text-xs transition cursor-pointer"
              >
                Compreendido
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL ALÇADA NEGADA */}
      {permissaoCriarNegadaModal && (
        <div className="fixed inset-0 z-50 bg-[#1F1A14]/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-[#E7E5E0] shadow-2xl max-w-md w-full overflow-hidden">
            <div className="bg-[#4E3205] p-5 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-white/10 text-[#F6D317]">
                  <ShieldAlert strokeWidth={1.75} className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm">Alçada de Processos (RBAC)</h3>
                  <p className="text-xs text-white/75">Diretriz de Governança do SGQ Saritur</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPermissaoCriarNegadaModal(false)}
                className="p-1 text-white/70 hover:text-white cursor-pointer"
              >
                <XCircle strokeWidth={1.75} className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-xs">
              <div className="p-4 rounded-2xl bg-[#FAF9F7] border border-[#EFECE7] text-[#4E3205] space-y-1.5">
                <p className="font-semibold text-sm">
                  Seu perfil atual não permite a solicitação de novos processos.
                </p>
                <p className="text-[#5C554C] leading-relaxed">
                  Leve sua sugestão de melhoria ao seu Supervisor ou Coordenador direto para formalização na Lista Mestra.
                </p>
              </div>

              <div className="bg-[#FAF9F7] p-4 rounded-2xl border border-[#EFECE7] flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#FFF5F0] text-[#F37137] font-bold flex items-center justify-center text-sm">
                  {(currentUser.supervisorImediato?.nome || 'G')[0]}
                </div>
                <div>
                  <h4 className="font-semibold text-[#1F1A14]">
                    {currentUser.supervisorImediato?.nome || 'Carlos Eduardo Nogueira'}
                  </h4>
                  <p className="text-[11px] text-[#5C554C]">
                    {currentUser.supervisorImediato?.cargo || 'Gestor Operacional de Tráfego'} ·{' '}
                    {currentUser.unidade}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-[#FAF9F7] p-4 border-t border-[#EFECE7] flex justify-end">
              <button
                type="button"
                onClick={() => setPermissaoCriarNegadaModal(false)}
                className="px-5 py-2 rounded-xl bg-[#F37137] hover:bg-[#E05E24] text-white font-semibold text-xs transition cursor-pointer"
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL NOVO PROCESSO */}
      {novoProcessoModalOpen && (
        <div className="fixed inset-0 z-50 bg-[#1F1A14]/45 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl border border-[#E7E5E0] shadow-2xl max-w-xl w-full overflow-hidden my-8">
            <div className="bg-[#4E3205] p-5 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-[#F37137] text-white">
                  <FileBadge strokeWidth={1.75} className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm">Solicitação de Novo Processo / Procedimento</h3>
                  <p className="text-xs text-white/75">
                    Estruturação pela Liderança · {currentUser.unidade}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setNovoProcessoModalOpen(false)}
                className="p-1 text-white/70 hover:text-white cursor-pointer"
              >
                <XCircle strokeWidth={1.75} className="w-5 h-5" />
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!novoProcessoForm.titulo.trim() || !novoProcessoForm.objetivo.trim()) return;

                const novaSol: SolicitacaoRevisaoProcedimento = {
                  id: `sol-novo-${Date.now()}`,
                  procedimentoId: 'NOVO-PROCESSO',
                  codigoProcedimento: `NOV-${novoProcessoForm.tipo}-${Date.now().toString().slice(-4)}`,
                  tituloProcedimento: novoProcessoForm.titulo,
                  tipoProcedimento: novoProcessoForm.tipo,
                  solicitanteNome: currentUser.nome,
                  solicitanteCargo: currentUser.cargo,
                  solicitanteEmail: currentUser.email,
                  solicitanteSetor: novoProcessoForm.setor,
                  solicitanteUnidade: currentUser.unidade,
                  dataSolicitacao: new Date().toLocaleDateString('pt-BR'),
                  motivo: 'mudanca_processo',
                  oQueDeveSerRevisado: `[NOVO PROCESSO / ${novoProcessoForm.tipo}] ${novoProcessoForm.titulo}: ${novoProcessoForm.etapasRotina}`,
                  oQueRevisar: `[NOVO PROCESSO / ${novoProcessoForm.tipo}] ${novoProcessoForm.titulo}: ${novoProcessoForm.etapasRotina}`,
                  justificativa: `${novoProcessoForm.objetivo}. Justificativa: ${novoProcessoForm.justificativa}`,
                  status: 'Pendente Validação',
                  assinaturasNecessarias: [
                    'Tatiane Vilanova (SGQ)',
                    `${currentUser.nome} (${currentUser.cargo})`,
                    'Gerência Geral',
                  ],
                };

                onAddSolicitacao(novaSol);
                setNovoProcessoModalOpen(false);
                showLocalFeedback('Solicitação de novo processo submetida à Gestão da Qualidade.');
              }}
              className="p-6 space-y-4"
            >
              <div className="p-3.5 bg-[#FFFDF5] rounded-xl border border-[#F6D317]/60 text-[#4E3205] text-xs flex items-center gap-2.5">
                <ShieldCheck strokeWidth={1.75} className="w-4 h-4 text-[#F37137] shrink-0" />
                <span>
                  Como <strong>{currentUser.cargo}</strong> ({currentUser.unidade}), seu escopo será validado pelo SGQ antes da publicação.
                </span>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#4E3205] mb-1">
                  Título do Novo Processo *
                </label>
                <input
                  type="text"
                  value={novoProcessoForm.titulo}
                  onChange={(e) =>
                    setNovoProcessoForm({ ...novoProcessoForm, titulo: e.target.value })
                  }
                  placeholder="Ex: GRD - Checklist de Inspeção de Iluminação de Frota"
                  required
                  className="w-full bg-[#FAF9F7] border border-[#E7E5E0] rounded-xl px-3 py-2 text-xs text-[#1F1A14] focus:bg-white focus:border-[#F37137] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-[#4E3205] mb-1">
                    Tipo de Documento
                  </label>
                  <select
                    value={novoProcessoForm.tipo}
                    onChange={(e) =>
                      setNovoProcessoForm({
                        ...novoProcessoForm,
                        tipo: e.target.value as TipoProcedimento,
                      })
                    }
                    className="w-full bg-[#FAF9F7] border border-[#E7E5E0] rounded-xl px-3 py-2 text-xs text-[#1F1A14] focus:border-[#F37137] focus:outline-none"
                  >
                    <option value="GRD">GRD (Guia de Rotina Diária)</option>
                    <option value="Book">Book de Processos</option>
                    <option value="Política">Política Corporativa</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-[#4E3205] mb-1">
                    Setor ({currentUser.unidade})
                  </label>
                  <input
                    type="text"
                    value={novoProcessoForm.setor}
                    onChange={(e) =>
                      setNovoProcessoForm({ ...novoProcessoForm, setor: e.target.value })
                    }
                    required
                    className="w-full bg-[#FAF9F7] border border-[#E7E5E0] rounded-xl px-3 py-2 text-xs text-[#1F1A14] focus:bg-white focus:border-[#F37137] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#4E3205] mb-1">
                  Objetivo Operacional *
                </label>
                <textarea
                  rows={2}
                  value={novoProcessoForm.objetivo}
                  onChange={(e) =>
                    setNovoProcessoForm({ ...novoProcessoForm, objetivo: e.target.value })
                  }
                  placeholder="Descreva o propósito prático desta padronização..."
                  required
                  className="w-full bg-[#FAF9F7] border border-[#E7E5E0] rounded-xl p-3 text-xs text-[#1F1A14] focus:bg-white focus:border-[#F37137] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#4E3205] mb-1">
                  Etapas Principais da Rotina
                </label>
                <textarea
                  rows={3}
                  value={novoProcessoForm.etapasRotina}
                  onChange={(e) =>
                    setNovoProcessoForm({ ...novoProcessoForm, etapasRotina: e.target.value })
                  }
                  placeholder="Etapa 1... Etapa 2... Etapa 3..."
                  className="w-full bg-[#FAF9F7] border border-[#E7E5E0] rounded-xl p-3 text-xs text-[#1F1A14] focus:bg-white focus:border-[#F37137] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#4E3205] mb-1">
                  Justificativa de Melhoria
                </label>
                <textarea
                  rows={2}
                  value={novoProcessoForm.justificativa}
                  onChange={(e) =>
                    setNovoProcessoForm({ ...novoProcessoForm, justificativa: e.target.value })
                  }
                  placeholder="Motivo da criação..."
                  className="w-full bg-[#FAF9F7] border border-[#E7E5E0] rounded-xl p-3 text-xs text-[#1F1A14] focus:bg-white focus:border-[#F37137] focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-[#EFECE7]">
                <button
                  type="button"
                  onClick={() => setNovoProcessoModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-[#F5F4F1] hover:bg-[#EFECE7] text-[#4E3205] font-semibold text-xs transition cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#F37137] hover:bg-[#E05E24] text-white font-semibold text-xs transition cursor-pointer"
                >
                  Submeter ao SGQ
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
