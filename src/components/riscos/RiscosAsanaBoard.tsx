import React, { useState } from 'react';
import {
  ExternalLink,
  Mail,
  CheckCircle2,
  AlertOctagon,
  Sparkles,
  Building2,
  User,
  Calendar,
  Layers,
} from 'lucide-react';
import { RiscoItem, StatusRisco } from '../../types';

interface RiscosAsanaBoardProps {
  riscos: RiscoItem[];
  onOpenDetail: (risco: RiscoItem) => void;
  onOpenAsanaModal: (risco: RiscoItem) => void;
  onSendEmailAlert: (risco: RiscoItem) => void;
  onUpdateRiscoStatus: (riscoId: string, status: StatusRisco) => void;
}

export const RiscosAsanaBoard: React.FC<RiscosAsanaBoardProps> = ({
  riscos,
  onOpenAsanaModal,
  onSendEmailAlert,
  onUpdateRiscoStatus,
}) => {
  const [filterAsanaStatus, setFilterAsanaStatus] = useState<string>('todos');
  const hoje = new Date().toISOString().split('T')[0];

  const acoesAsana = riscos.filter(
    (r) =>
      r.tratativa === 'ABRIR PLANO DE AÇÃO' ||
      r.tratativa === 'ABRIR FOLHA DE OCORRÊNCIA' ||
      r.temPlanoAcao
  );

  const acoesFiltradas = acoesAsana.filter((r) => {
    const isVencida = r.status === 'Vencido' || (r.dataLimite < hoje && r.status !== 'Controlado');
    if (filterAsanaStatus === 'vencidas') return isVencida;
    if (filterAsanaStatus === 'em_andamento') return r.status === 'Em Tratamento' && !isVencida;
    if (filterAsanaStatus === 'concluidas') return r.status === 'Controlado';
    if (filterAsanaStatus === 'sem_asana') return !r.idAsana;
    return true;
  });

  const totalAcoes = acoesAsana.length;
  const totalConcluidas = acoesAsana.filter((r) => r.status === 'Controlado').length;
  const totalVencidas = acoesAsana.filter(
    (r) => r.status === 'Vencido' || (r.dataLimite < hoje && r.status !== 'Controlado')
  ).length;
  const totalEmAndamento = acoesAsana.filter(
    (r) => r.status === 'Em Tratamento' && !(r.dataLimite < hoje && r.status !== 'Controlado')
  ).length;

  return (
    <div className="space-y-5">
      {/* Top Banner & Stats */}
      <div className="bg-[#4E3205] rounded-3xl p-6 text-white shadow-md">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <span className="w-11 h-11 rounded-2xl bg-white/10 text-[#F6D317] flex items-center justify-center shrink-0">
              <Layers className="w-5 h-5" strokeWidth={1.75} />
            </span>
            <div>
              <h2 className="text-base font-bold">
                Gestão & Acompanhamento de Ações no Asana
              </h2>
              <p className="text-xs text-white/75 mt-0.5">
                Tratativas de alto impacto e folhas de ocorrência integradas ao projeto SGQ Saritur
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap tabular-nums">
            <div className="px-3.5 py-2 rounded-2xl bg-white/10 border border-white/10 text-center min-w-[82px]">
              <span className="text-[10px] text-white/70 block uppercase font-semibold">Total</span>
              <span className="text-lg font-bold">{totalAcoes}</span>
            </div>
            <div className="px-3.5 py-2 rounded-2xl bg-red-500/20 border border-red-400/30 text-center text-red-200 min-w-[82px]">
              <span className="text-[10px] block uppercase font-semibold">Vencidas</span>
              <span className="text-lg font-bold">{totalVencidas}</span>
            </div>
            <div className="px-3.5 py-2 rounded-2xl bg-[#F37137]/25 border border-[#F37137]/40 text-center text-[#FFE5D8] min-w-[96px]">
              <span className="text-[10px] block uppercase font-semibold">Andamento</span>
              <span className="text-lg font-bold">{totalEmAndamento}</span>
            </div>
            <div className="px-3.5 py-2 rounded-2xl bg-emerald-500/20 border border-emerald-400/30 text-center text-emerald-200 min-w-[88px]">
              <span className="text-[10px] block uppercase font-semibold">Concluídas</span>
              <span className="text-lg font-bold">{totalConcluidas}</span>
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-2 mt-5 pt-4 border-t border-white/15 overflow-x-auto text-xs font-semibold tabular-nums">
          <button
            onClick={() => setFilterAsanaStatus('todos')}
            className={`px-3.5 py-1.5 rounded-xl transition whitespace-nowrap ${
              filterAsanaStatus === 'todos'
                ? 'bg-white text-[#4E3205]'
                : 'bg-white/10 text-white/80 hover:bg-white/15'
            }`}
          >
            Todas as Ações ({totalAcoes})
          </button>
          <button
            onClick={() => setFilterAsanaStatus('vencidas')}
            className={`px-3.5 py-1.5 rounded-xl transition flex items-center gap-1.5 whitespace-nowrap ${
              filterAsanaStatus === 'vencidas'
                ? 'bg-red-600 text-white'
                : 'bg-white/10 text-red-200 hover:bg-white/15'
            }`}
          >
            <AlertOctagon className="w-3.5 h-3.5" strokeWidth={1.75} />
            Vencidas ({totalVencidas})
          </button>
          <button
            onClick={() => setFilterAsanaStatus('em_andamento')}
            className={`px-3.5 py-1.5 rounded-xl transition whitespace-nowrap ${
              filterAsanaStatus === 'em_andamento'
                ? 'bg-[#F37137] text-white'
                : 'bg-white/10 text-white/80 hover:bg-white/15'
            }`}
          >
            Em Andamento ({totalEmAndamento})
          </button>
          <button
            onClick={() => setFilterAsanaStatus('concluidas')}
            className={`px-3.5 py-1.5 rounded-xl transition whitespace-nowrap ${
              filterAsanaStatus === 'concluidas'
                ? 'bg-emerald-600 text-white'
                : 'bg-white/10 text-emerald-200 hover:bg-white/15'
            }`}
          >
            Concluídas ({totalConcluidas})
          </button>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {acoesFiltradas.map((risco) => {
          const isVencida =
            risco.status === 'Vencido' ||
            (risco.dataLimite < hoje && risco.status !== 'Controlado');

          return (
            <div
              key={risco.id}
              className={`saritur-card saritur-card-interactive p-5 flex flex-col justify-between ${
                isVencida ? 'border-red-300 bg-red-50/15' : ''
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-mono font-bold text-[11px] text-[#4E3205] bg-[#FAF8F5] px-2 py-0.5 rounded-lg border border-[#E7E5E0]">
                      {risco.codigo}
                    </span>
                    <span className="text-xs font-medium text-[#6B655D] flex items-center gap-1">
                      <Building2 className="w-3.5 h-3.5 text-[#8E887E]" strokeWidth={1.75} />
                      {risco.unidade}
                    </span>
                  </div>

                  {risco.idAsana ? (
                    <a
                      href={risco.linkAsana || '#'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#C2410C] bg-[#FFF5F0] hover:bg-[#FFE8DB] px-2 py-0.5 rounded-lg border border-[#F37137]/20 transition font-mono"
                      title="Abrir tarefa no Asana"
                    >
                      <ExternalLink className="w-2.5 h-2.5 text-[#F37137]" strokeWidth={1.75} />
                      {risco.idAsana}
                    </a>
                  ) : (
                    <span className="text-[10px] font-semibold text-[#4E3205] bg-[#FFFDF5] px-2 py-0.5 rounded-lg border border-[#F6D317]/60">
                      Sem Asana ID
                    </span>
                  )}
                </div>

                <div>
                  <h4 className="text-sm font-bold text-[#4E3205] leading-snug">
                    {risco.processoCritico || risco.processo}
                  </h4>
                  <p className="text-xs text-[#6B655D] mt-1 line-clamp-2">
                    {risco.descricaoRisco}
                  </p>
                </div>

                <div className="p-3.5 bg-[#FAF8F5] rounded-2xl border border-[#E7E5E0] text-xs">
                  <span className="font-semibold text-[#4E3205] text-[10px] uppercase tracking-wider mb-1 flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-[#F37137]" strokeWidth={1.75} />
                    Plano de Ação Definido
                  </span>
                  <p className="text-[#4A433A] leading-relaxed">
                    {risco.planoAcaoDescricao || 'Plano de ação a ser detalhado na tarefa Asana.'}
                  </p>
                </div>

                <div className="space-y-1.5 text-xs">
                  <div className="flex items-center justify-between text-[#6B655D]">
                    <span className="flex items-center gap-1.5 text-[11px] text-[#7A746B]">
                      <User className="w-3.5 h-3.5 text-[#8E887E]" strokeWidth={1.75} /> Responsável
                    </span>
                    <span className="font-semibold text-[#4E3205] truncate max-w-[170px]">
                      {risco.responsavelAcao}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-[#6B655D]">
                    <span className="flex items-center gap-1.5 text-[11px] text-[#7A746B]">
                      <Calendar className="w-3.5 h-3.5 text-[#8E887E]" strokeWidth={1.75} /> Prazo Limite
                    </span>
                    <span
                      className={`font-semibold tabular-nums ${
                        isVencida ? 'text-red-600' : 'text-[#4E3205]'
                      }`}
                    >
                      {risco.dataLimite} {isVencida ? '(VENCIDO)' : ''}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-[#E7E5E0]/70 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  {risco.status !== 'Controlado' ? (
                    <button
                      onClick={() => onUpdateRiscoStatus(risco.id, 'Controlado')}
                      className="px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-semibold text-[11px] border border-emerald-200 transition flex items-center gap-1"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={1.75} />
                      Concluir
                    </button>
                  ) : (
                    <button
                      onClick={() => onUpdateRiscoStatus(risco.id, 'Em Tratamento')}
                      className="px-3 py-1.5 rounded-xl bg-[#F5F4F1] hover:bg-[#ECE9E3] text-[#4E3205] font-semibold text-[11px] transition"
                    >
                      Reabrir
                    </button>
                  )}

                  <button
                    onClick={() => onOpenAsanaModal(risco)}
                    className="px-3 py-1.5 rounded-xl bg-[#F5F4F1] hover:bg-[#ECE9E3] text-[#4E3205] font-semibold text-[11px] transition"
                  >
                    Editar
                  </button>
                </div>

                {isVencida && (
                  <button
                    onClick={() => onSendEmailAlert(risco)}
                    className="px-3 py-1.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-semibold text-[11px] shadow-xs transition flex items-center gap-1"
                    title="Cobrar responsável por e-mail"
                  >
                    <Mail className="w-3.5 h-3.5" strokeWidth={1.75} />
                    Cobrar
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {acoesFiltradas.length === 0 && (
        <div className="p-8 text-center saritur-card text-[#7A746B] text-xs">
          Nenhuma ação encontrada com os filtros selecionados.
        </div>
      )}
    </div>
  );
};
