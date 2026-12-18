import React, { useState, useMemo } from 'react';
import {
  ClipboardList,
  Search,
  Filter,
  Download,
  Trash2,
  Edit3,
  CheckCircle2,
  XCircle,
  Clock,
  Laptop,
  FileSpreadsheet,
  FileText,
  Send,
} from 'lucide-react';
import {
  FormularioItem,
  SolicitacaoFormulario,
  MotivoFormulario,
  UserProfile,
} from '../types';

interface FormulariosSectionProps {
  formularios: FormularioItem[];
  solicitacoes: SolicitacaoFormulario[];
  onAddSolicitacao: (solicitacao: SolicitacaoFormulario) => void;
  onUpdateSolicitacaoStatus: (
    solicitacaoId: string,
    status: SolicitacaoFormulario['status'],
    parecer?: string
  ) => void;
  currentUser: UserProfile;
}

export const FormulariosSection: React.FC<FormulariosSectionProps> = ({
  formularios,
  solicitacoes,
  onAddSolicitacao,
  onUpdateSolicitacaoStatus,
  currentUser,
}) => {
  const [selectedArea, setSelectedArea] = useState<string>('todas');
  const [selectedFormato, setSelectedFormato] = useState<string>('todos');
  const [selectedStatus, setSelectedStatus] = useState<string>('todos');
  const [busca, setBusca] = useState<string>('');
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);

  const [actionModalOpen, setActionModalOpen] = useState(false);
  const [selectedFormulario, setSelectedFormulario] = useState<FormularioItem | null>(null);
  const [tipoAcao, setTipoAcao] = useState<'Alteracao' | 'Exclusao'>('Alteracao');
  const [motivoSelecionado, setMotivoSelecionado] =
    useState<MotivoFormulario>('mudanca_processo');
  const [motivoOutro, setMotivoOutro] = useState('');
  const [oQueRevisarExcluir, setOQueRevisarExcluir] = useState('');
  const [sistemaDestino, setSistemaDestino] = useState('');

  const [analiseModalOpen, setAnaliseModalOpen] = useState(false);
  const [solicitacaoEmAnalise, setSolicitacaoEmAnalise] =
    useState<SolicitacaoFormulario | null>(null);
  const [parecerTexto, setParecerTexto] = useState('');

  const areasUnicas = useMemo(
    () => Array.from(new Set(formularios.map((f) => f.area))).sort(),
    [formularios]
  );

  const formulariosFiltrados = useMemo(() => {
    return formularios.filter((f) => {
      const matchArea = selectedArea === 'todas' || f.area === selectedArea;
      const matchFormato = selectedFormato === 'todos' || f.formato === selectedFormato;
      const matchStatus = selectedStatus === 'todos' || f.status === selectedStatus;
      const matchBusca =
        !busca ||
        f.codigo.toLowerCase().includes(busca.toLowerCase()) ||
        f.titulo.toLowerCase().includes(busca.toLowerCase()) ||
        f.setor.toLowerCase().includes(busca.toLowerCase());

      return matchArea && matchFormato && matchStatus && matchBusca;
    });
  }, [formularios, selectedArea, selectedFormato, selectedStatus, busca]);

  const handleOpenActionModal = (form: FormularioItem, acao: 'Alteracao' | 'Exclusao') => {
    setSelectedFormulario(form);
    setTipoAcao(acao);
    setMotivoSelecionado(acao === 'Exclusao' ? 'formulario_passou_sistema' : 'mudanca_processo');
    setMotivoOutro('');
    setOQueRevisarExcluir('');
    setSistemaDestino('');
    setActionModalOpen(true);
  };

  const handleEnviarSolicitacao = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFormulario || !oQueRevisarExcluir.trim()) return;

    const novaSolicitacao: SolicitacaoFormulario = {
      id: `sol-form-${Date.now()}`,
      formularioId: selectedFormulario.id,
      codigoFormulario: selectedFormulario.codigo,
      tituloFormulario: selectedFormulario.titulo,
      tipoAcao,
      motivo: motivoSelecionado,
      motivoOutroTexto: motivoSelecionado === 'outro' ? motivoOutro : undefined,
      oQueRevisarOuExcluir: oQueRevisarExcluir,
      sistemaDestino: motivoSelecionado === 'formulario_passou_sistema' ? sistemaDestino : undefined,
      solicitanteNome: currentUser.nome,
      solicitanteEmail: currentUser.email,
      solicitanteSetor: currentUser.setor,
      dataSolicitacao: new Date().toLocaleString('pt-BR'),
      status: 'Pendente Validação',
    };

    onAddSolicitacao(novaSolicitacao);
    setActionModalOpen(false);
  };

  const motivosDescricao: Record<MotivoFormulario, string> = {
    mudanca_processo: 'Mudança de Processo (Nova rotina, campos adicionais ou alteração de fluxo)',
    formulario_passou_sistema:
      'Formulário passou para Sistema (Digitalizado no Globus, ERP ou App)',
    obsolescencia: 'Obsolescência / Formulário descontinuado ou sem utilização',
    ajuste_campos: 'Ajuste de Campos / Padronização visual e cabeçalho',
    outro: 'Outro Motivo',
  };

  return (
    <div className="space-y-6">
      {feedbackMsg && (
        <div className="px-4 py-3 rounded-2xl bg-[#4E3205] text-white text-xs font-medium flex items-center justify-between shadow-sm">
          <span>{feedbackMsg}</span>
          <button
            type="button"
            onClick={() => setFeedbackMsg(null)}
            className="text-white/70 hover:text-white ml-4 cursor-pointer"
          >
            ✕
          </button>
        </div>
      )}

      {/* Header */}
      <div className="saritur-card p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <span className="p-3 bg-[#F5F3FF] text-[#6D28D9] rounded-2xl shrink-0">
            <ClipboardList strokeWidth={1.75} className="w-5 h-5" />
          </span>
          <div>
            <h1 className="text-xl font-bold text-[#4E3205]">Formulários Oficiais do SGQ</h1>
            <p className="text-xs text-[#5C554C] mt-0.5">
              Controle de formulários, modelos para download, alterações e digitalização em sistema
            </p>
          </div>
        </div>

        <div className="text-xs text-[#5C554C] tabular-nums flex items-center gap-2">
          <span>
            <strong className="text-[#4E3205]">{formularios.length}</strong> formulários
          </span>
          <span aria-hidden="true">·</span>
          <span>
            <strong className="text-[#B45309]">
              {solicitacoes.filter((s) => s.status === 'Pendente Validação').length}
            </strong>{' '}
            validações pendentes
          </span>
        </div>
      </div>

      {/* Filtros */}
      <div className="saritur-card p-5 space-y-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#4E3205]">
          <Filter strokeWidth={1.75} className="w-4 h-4 text-[#F37137]" />
          <span>Filtros de Formulários</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-[11px] font-medium text-[#5C554C] mb-1.5">Área</label>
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
            <label className="block text-[11px] font-medium text-[#5C554C] mb-1.5">Formato</label>
            <select
              value={selectedFormato}
              onChange={(e) => setSelectedFormato(e.target.value)}
              className="w-full bg-[#FAF9F7] border border-[#E7E5E0] rounded-xl px-3 py-2 text-xs text-[#1F1A14] focus:border-[#F37137] focus:outline-none"
            >
              <option value="todos">Todos os Formatos</option>
              <option value="Sistema (Online)">Sistema (Online / App)</option>
              <option value="PDF">PDF</option>
              <option value="Excel">Excel</option>
              <option value="Word">Word</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-medium text-[#5C554C] mb-1.5">Status</label>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full bg-[#FAF9F7] border border-[#E7E5E0] rounded-xl px-3 py-2 text-xs text-[#1F1A14] focus:border-[#F37137] focus:outline-none"
            >
              <option value="todos">Todos os Status</option>
              <option value="Vigente">Vigente</option>
              <option value="Em Revisão">Em Revisão</option>
              <option value="Excluído / Obsoleto">Excluído / Obsoleto</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-medium text-[#5C554C] mb-1.5">Buscar</label>
            <div className="relative">
              <Search
                strokeWidth={1.75}
                className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#8C857B]"
              />
              <input
                type="text"
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                placeholder="Código, título ou setor..."
                className="w-full bg-[#FAF9F7] border border-[#E7E5E0] rounded-xl pl-9 pr-4 py-2 text-xs text-[#1F1A14] focus:bg-white focus:border-[#F37137] focus:outline-none"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Tabela de Formulários */}
      <div className="saritur-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAF9F7] text-[#8C857B] font-semibold border-b border-[#E7E5E0]">
              <tr>
                <th className="py-3.5 px-4">Código & Versão</th>
                <th className="py-3.5 px-4">Título do Formulário</th>
                <th className="py-3.5 px-4">Área & Setor</th>
                <th className="py-3.5 px-4">Formato</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFECE7] bg-white">
              {formulariosFiltrados.map((form) => (
                <tr key={form.id} className="hover:bg-[#FAF9F7] transition-colors">
                  <td className="py-3.5 px-4">
                    <span className="font-semibold text-[#4E3205] block">{form.codigo}</span>
                    <span className="text-[11px] text-[#8C857B] tabular-nums">
                      {form.revisaoAtual}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 max-w-sm">
                    <span className="font-semibold text-[#1F1A14] block">{form.titulo}</span>
                    <p className="text-[11px] text-[#8C857B] line-clamp-1">{form.descricao}</p>
                    {form.sistemaDestino && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#16A34A] mt-1">
                        <Laptop strokeWidth={1.75} className="w-3 h-3" />
                        Digitalizado em: {form.sistemaDestino}
                      </span>
                    )}
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="font-medium text-[#1F1A14] block">{form.area}</span>
                    <span className="text-[11px] text-[#8C857B]">{form.setor}</span>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#4E3205]">
                      {form.formato === 'Sistema (Online)' ? (
                        <Laptop strokeWidth={1.75} className="w-3.5 h-3.5 text-[#16A34A]" />
                      ) : form.formato === 'Excel' ? (
                        <FileSpreadsheet strokeWidth={1.75} className="w-3.5 h-3.5 text-[#15803D]" />
                      ) : (
                        <FileText strokeWidth={1.75} className="w-3.5 h-3.5 text-[#F37137]" />
                      )}
                      {form.formato}
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`text-[11px] font-semibold ${
                        form.status === 'Vigente'
                          ? 'text-[#16A34A]'
                          : form.status === 'Em Revisão'
                          ? 'text-[#B45309]'
                          : 'text-[#8C857B] line-through'
                      }`}
                    >
                      {form.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setFeedbackMsg(`Baixando modelo atualizado de ${form.codigo}...`);
                          setTimeout(() => setFeedbackMsg(null), 3000);
                        }}
                        className="p-2 rounded-lg bg-[#F5F4F1] hover:bg-[#EFECE7] text-[#4E3205] transition cursor-pointer"
                        title="Baixar Modelo de Formulário"
                      >
                        <Download strokeWidth={1.75} className="w-3.5 h-3.5" />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleOpenActionModal(form, 'Alteracao')}
                        className="px-2.5 py-1.5 rounded-lg bg-[#FFF5F0] hover:bg-[#FFE8DC] text-[#C2410C] font-semibold text-[11px] flex items-center gap-1 transition cursor-pointer"
                      >
                        <Edit3 strokeWidth={1.75} className="w-3 h-3" />
                        Alterar
                      </button>

                      <button
                        type="button"
                        onClick={() => handleOpenActionModal(form, 'Exclusao')}
                        className="px-2.5 py-1.5 rounded-lg bg-[#FEF2F2] hover:bg-[#FEE2E2] text-[#B91C1C] font-semibold text-[11px] flex items-center gap-1 transition cursor-pointer"
                      >
                        <Trash2 strokeWidth={1.75} className="w-3 h-3" />
                        Excluir
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Painel de Solicitações */}
      <div className="saritur-card p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Clock strokeWidth={1.75} className="w-4 h-4 text-[#F37137]" />
            <h3 className="text-sm font-semibold text-[#4E3205]">
              Solicitações de Alteração e Exclusão ({solicitacoes.length})
            </h3>
          </div>
          <span className="text-xs text-[#8C857B]">
            A Qualidade analisa e disponibiliza nova versão ou confirma exclusão
          </span>
        </div>

        {solicitacoes.length === 0 ? (
          <p className="text-xs text-[#8C857B] py-4 text-center">
            Nenhuma solicitação de alteração ou exclusão pendente.
          </p>
        ) : (
          <div className="overflow-x-auto rounded-2xl border border-[#E7E5E0]">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAF9F7] text-[#8C857B] font-semibold border-b border-[#E7E5E0]">
                <tr>
                  <th className="py-3 px-4">Formulário</th>
                  <th className="py-3 px-4">Tipo</th>
                  <th className="py-3 px-4">Motivo</th>
                  <th className="py-3 px-4">Detalhamento</th>
                  <th className="py-3 px-4">Solicitante</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Ação</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFECE7] bg-white">
                {solicitacoes.map((sol) => (
                  <tr key={sol.id} className="hover:bg-[#FAF9F7] transition-colors">
                    <td className="py-3.5 px-4">
                      <span className="font-semibold text-[#4E3205] block">
                        {sol.codigoFormulario}
                      </span>
                      <span className="text-[11px] text-[#8C857B]">{sol.tituloFormulario}</span>
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`font-semibold text-[11px] ${
                          sol.tipoAcao === 'Alteracao' ? 'text-[#4E3205]' : 'text-[#B91C1C]'
                        }`}
                      >
                        {sol.tipoAcao === 'Alteracao' ? 'Revisão / Alteração' : 'Exclusão Definitiva'}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="text-[#5C554C]">
                        {motivosDescricao[sol.motivo] || sol.motivo}
                      </span>
                      {sol.sistemaDestino && (
                        <span className="block text-[11px] text-[#16A34A] font-medium">
                          Para: {sol.sistemaDestino}
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 max-w-xs">
                      <p className="line-clamp-2 text-[#1F1A14]">{sol.oQueRevisarOuExcluir}</p>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="font-medium text-[#1F1A14] block">{sol.solicitanteNome}</span>
                      <span className="text-[11px] text-[#8C857B]">{sol.solicitanteSetor}</span>
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`text-[11px] font-semibold ${
                          sol.status === 'Pendente Validação'
                            ? 'text-[#B45309]'
                            : sol.status === 'Aprovado' || sol.status === 'Concluído'
                            ? 'text-[#16A34A]'
                            : 'text-[#DC2626]'
                        }`}
                      >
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
                          Validar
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

      {/* MODAL 1: Solicitar Alteração / Exclusão */}
      {actionModalOpen && selectedFormulario && (
        <div className="fixed inset-0 z-50 bg-[#1F1A14]/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full border border-[#E7E5E0] shadow-2xl overflow-hidden">
            <div className="bg-[#4E3205] px-6 py-4 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ClipboardList strokeWidth={1.75} className="w-5 h-5 text-[#F6D317]" />
                <div>
                  <h3 className="font-semibold text-sm">
                    {tipoAcao === 'Alteracao'
                      ? 'Solicitação de Alteração'
                      : 'Solicitação de Exclusão'}{' '}
                    de Formulário
                  </h3>
                  <p className="text-[11px] text-white/75">
                    {selectedFormulario.codigo} — {selectedFormulario.titulo}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActionModalOpen(false)}
                className="text-white/70 hover:text-white text-lg font-semibold p-1 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleEnviarSolicitacao} className="p-6 space-y-4 max-h-[82vh] overflow-y-auto">
              <div className="flex items-center gap-1.5 p-1 bg-[#F3F2EF] rounded-xl">
                <button
                  type="button"
                  onClick={() => setTipoAcao('Alteracao')}
                  className={`flex-1 py-2 rounded-lg text-xs font-semibold transition flex items-center justify-center gap-1.5 cursor-pointer ${
                    tipoAcao === 'Alteracao'
                      ? 'bg-white text-[#4E3205] shadow-xs'
                      : 'text-[#5C554C] hover:text-[#1F1A14]'
                  }`}
                >
                  <Edit3 strokeWidth={1.75} className="w-3.5 h-3.5" />
                  <span>Alteração / Revisão</span>
                </button>

                <button
                  type="button"
                  onClick={() => setTipoAcao('Exclusao')}
                  className={`flex-1 py-2 rounded-lg text-xs font-semibold transition flex items-center justify-center gap-1.5 cursor-pointer ${
                    tipoAcao === 'Exclusao'
                      ? 'bg-white text-[#B91C1C] shadow-xs'
                      : 'text-[#5C554C] hover:text-[#1F1A14]'
                  }`}
                >
                  <Trash2 strokeWidth={1.75} className="w-3.5 h-3.5" />
                  <span>Exclusão Definitiva</span>
                </button>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4E3205] mb-2">
                  1. Motivo da {tipoAcao === 'Alteracao' ? 'Alteração' : 'Exclusão'}{' '}
                  <span className="text-[#DC2626]">*</span>
                </label>
                <div className="space-y-2">
                  {[
                    {
                      id: 'mudanca_processo' as MotivoFormulario,
                      title: 'Mudança de Processo',
                      desc: 'O processo operacional mudou e o formulário exige novos campos ou passos.',
                    },
                    {
                      id: 'formulario_passou_sistema' as MotivoFormulario,
                      title: 'Formulário passou para Sistema (Digitalização)',
                      desc: 'A rotina foi informatizada no ERP, Globus ou App.',
                    },
                    {
                      id: 'obsolescencia' as MotivoFormulario,
                      title: 'Obsolescência / Descontinuação',
                      desc: 'O formulário não é mais utilizado ou foi unificado.',
                    },
                    {
                      id: 'ajuste_campos' as MotivoFormulario,
                      title: 'Ajuste de Campos / Cabeçalho',
                      desc: 'Correções pontuais de texto ou padronização.',
                    },
                    {
                      id: 'outro' as MotivoFormulario,
                      title: 'Outro Motivo',
                      desc: 'Outra justificativa operacional específica.',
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
                        name="motivo_form"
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

                {motivoSelecionado === 'formulario_passou_sistema' && (
                  <div className="mt-3 p-3.5 bg-[#ECFDF5] border border-[#16A34A]/30 rounded-xl space-y-1.5">
                    <label className="block text-[11px] font-semibold text-[#14532D]">
                      Nome do Sistema / Módulo de destino <span className="text-[#DC2626]">*</span>
                    </label>
                    <input
                      type="text"
                      value={sistemaDestino}
                      onChange={(e) => setSistemaDestino(e.target.value)}
                      required
                      placeholder="Ex: Globus Web - Módulo Tráfego / App de Manutenção"
                      className="w-full bg-white border border-[#16A34A]/30 rounded-xl p-2 text-xs text-[#1F1A14] focus:outline-none"
                    />
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4E3205] mb-1.5">
                  2. {tipoAcao === 'Alteracao' ? 'O que deverá ser revisado?' : 'Justificativa para Exclusão'}{' '}
                  <span className="text-[#DC2626]">*</span>
                </label>
                <textarea
                  rows={3}
                  value={oQueRevisarExcluir}
                  onChange={(e) => setOQueRevisarExcluir(e.target.value)}
                  required
                  placeholder="Descreva os detalhes da alteração ou exclusão..."
                  className="w-full bg-[#FAF9F7] border border-[#E7E5E0] rounded-xl p-3 text-xs text-[#1F1A14] focus:bg-white focus:border-[#F37137] focus:outline-none"
                />
              </div>

              <div className="pt-3 flex items-center justify-end gap-2 border-t border-[#EFECE7]">
                <button
                  type="button"
                  onClick={() => setActionModalOpen(false)}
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

      {/* MODAL 2: Avaliação */}
      {analiseModalOpen && solicitacaoEmAnalise && (
        <div className="fixed inset-0 z-50 bg-[#1F1A14]/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full border border-[#E7E5E0] shadow-2xl overflow-hidden">
            <div className="bg-[#4E3205] px-6 py-4 text-white flex items-center justify-between">
              <div>
                <span className="text-[11px] text-[#F6D317] font-medium">
                  Validação da Qualidade (SGQ)
                </span>
                <h3 className="font-semibold text-sm text-white mt-0.5">
                  {solicitacaoEmAnalise.codigoFormulario} — {solicitacaoEmAnalise.tituloFormulario}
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
                  <span className="text-[#8C857B] block text-[11px]">Ação Solicitada</span>
                  <span className="font-semibold text-[#4E3205]">
                    {solicitacaoEmAnalise.tipoAcao === 'Alteracao'
                      ? 'Alteração / Nova Versão'
                      : 'Exclusão do Formulário'}
                  </span>
                </div>
                <div>
                  <span className="text-[#8C857B] block text-[11px]">Motivo</span>
                  <span className="font-medium text-[#5C554C]">
                    {motivosDescricao[solicitacaoEmAnalise.motivo] || solicitacaoEmAnalise.motivo}
                  </span>
                </div>
                {solicitacaoEmAnalise.sistemaDestino && (
                  <div>
                    <span className="text-[#8C857B] block text-[11px]">Novo Sistema</span>
                    <span className="font-semibold text-[#16A34A]">
                      {solicitacaoEmAnalise.sistemaDestino}
                    </span>
                  </div>
                )}
                <div>
                  <span className="text-[#8C857B] block text-[11px]">Detalhamento</span>
                  <p className="font-medium text-[#1F1A14] bg-white p-3 rounded-xl border border-[#EFECE7] mt-1">
                    {solicitacaoEmAnalise.oQueRevisarOuExcluir}
                  </p>
                </div>
              </div>

              {currentUser.role === 'qualidade' &&
              solicitacaoEmAnalise.status === 'Pendente Validação' ? (
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#4E3205] mb-1.5">
                      Parecer e Ação da Qualidade <span className="text-[#DC2626]">*</span>
                    </label>
                    <textarea
                      rows={3}
                      value={parecerTexto}
                      onChange={(e) => setParecerTexto(e.target.value)}
                      placeholder="Descreva o parecer técnico..."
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
                          'Aprovado',
                          parecerTexto ||
                            (solicitacaoEmAnalise.tipoAcao === 'Alteracao'
                              ? 'Nova versão do formulário homologada e disponibilizada no portal.'
                              : 'Exclusão confirmada. Formulário descontinuado/substituído por sistema.')
                        );
                        setAnaliseModalOpen(false);
                      }}
                      className="px-4 py-2 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold text-xs flex items-center gap-1.5 transition cursor-pointer"
                    >
                      <CheckCircle2 strokeWidth={1.75} className="w-3.5 h-3.5" />
                      <span>
                        {solicitacaoEmAnalise.tipoAcao === 'Alteracao'
                          ? 'Aprovar Nova Versão'
                          : 'Confirmar Exclusão'}
                      </span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="p-4 bg-[#FAF9F7] rounded-2xl border border-[#EFECE7]">
                  <p className="font-semibold text-[#4E3205] mb-1">Parecer da Qualidade</p>
                  <p className="text-[#5C554C]">
                    {solicitacaoEmAnalise.parecerQualidade ||
                      'Em processo de avaliação pelo time de Gestão da Qualidade.'}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
