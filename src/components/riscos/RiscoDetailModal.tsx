import React from 'react';
import {
  X,
  ShieldAlert,
  Building2,
  ExternalLink,
  Mail,
  Layers,
  Sparkles,
} from 'lucide-react';
import { RiscoItem, StatusRisco } from '../../types';

interface RiscoDetailModalProps {
  risco: RiscoItem | null;
  onClose: () => void;
  onOpenAsanaModal: (risco: RiscoItem) => void;
  onSendEmailAlert: (risco: RiscoItem) => void;
  onUpdateRiscoStatus: (riscoId: string, status: StatusRisco) => void;
}

export const RiscoDetailModal: React.FC<RiscoDetailModalProps> = ({
  risco,
  onClose,
  onOpenAsanaModal,
  onSendEmailAlert,
}) => {
  if (!risco) return null;

  const hoje = new Date().toISOString().split('T')[0];
  const isVencida =
    risco.status === 'Vencido' || (risco.dataLimite < hoje && risco.status !== 'Controlado');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1F1A14]/50 backdrop-blur-xs">
      <div className="bg-white rounded-3xl shadow-2xl border border-[#E7E5E0] max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 flex items-center justify-between bg-[#4E3205] text-white">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-white/10 text-[#F6D317] flex items-center justify-center">
              <ShieldAlert className="w-5 h-5" strokeWidth={1.75} />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[11px] font-bold text-[#4E3205] bg-[#F6D317] px-2 py-0.5 rounded-full">
                  {risco.codigo}
                </span>
                <span className="text-xs font-medium text-white/80 flex items-center gap-1">
                  <Building2 className="w-3.5 h-3.5" strokeWidth={1.75} />
                  {risco.unidade} · {risco.setor}
                </span>
              </div>
              <h2 className="text-base font-bold text-white mt-0.5">
                {risco.processoCritico || risco.processo}
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-xl transition"
          >
            <X className="w-5 h-5" strokeWidth={1.75} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-5 text-xs text-[#4A433A]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-red-50/50 border border-red-200/80">
              <span className="font-bold text-red-800 text-[11px] uppercase tracking-wider block mb-1">
                Risco Relacionado ao Processo
              </span>
              <p className="text-[#1F1A14] font-medium leading-relaxed">
                {risco.riscoRelacionado || risco.descricaoRisco}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#FFF5F0] border border-[#F37137]/20">
              <span className="font-bold text-[#C2410C] text-[11px] uppercase tracking-wider block mb-1">
                Consequência / Impacto Operacional
              </span>
              <p className="text-[#1F1A14] font-medium leading-relaxed">
                {risco.consequencia ||
                  risco.impactoPotencial ||
                  'Impacto sob avaliação do setor responsável.'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E7E5E0]">
              <span className="font-bold text-[#4E3205] text-[11px] uppercase tracking-wider block mb-1">
                Medidas de Prevenção
              </span>
              <p className="text-[#4A433A] leading-relaxed">
                {risco.prevencao || 'Seguir normas operacionais e procedimentos do SGQ.'}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E7E5E0]">
              <span className="font-bold text-[#4E3205] text-[11px] uppercase tracking-wider block mb-1">
                Medidas de Mitigação
              </span>
              <p className="text-[#4A433A] leading-relaxed">
                {risco.mitigacao || 'Atendimento prioritário e plano corretivo.'}
              </p>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-[#4E3205] text-white space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-white/85 flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-[#F6D317]" strokeWidth={1.75} />
                Diagnóstico Quantitativo (Matriz SGI 676/17)
              </span>
              <span
                className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase ${
                  risco.tratativa === 'ABRIR PLANO DE AÇÃO'
                    ? 'bg-[#F37137] text-white'
                    : risco.tratativa === 'ABRIR FOLHA DE OCORRÊNCIA'
                    ? 'bg-[#F6D317] text-[#4E3205]'
                    : 'bg-emerald-600 text-white'
                }`}
              >
                Tratativa: {risco.tratativa}
              </span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-2 tabular-nums">
              <div className="bg-white/10 p-3 rounded-xl border border-white/10 text-center">
                <span className="text-[10px] text-white/70 uppercase block font-semibold">
                  Matriz GUT
                </span>
                <span className="text-lg font-bold text-[#F6D317]">{risco.gutTotal}</span>
                <span className="text-[10px] text-white/80 block">
                  G:{risco.gravidade} · U:{risco.urgencia} · T:{risco.tendencia}
                </span>
              </div>

              <div className="bg-white/10 p-3 rounded-xl border border-white/10 text-center">
                <span className="text-[10px] text-white/70 uppercase block font-semibold">
                  Matriz NPR
                </span>
                <span className="text-lg font-bold text-[#F37137]">{risco.npr}</span>
                <span className="text-[10px] text-white/80 block">
                  D:{risco.deteccao} · C:{risco.classificacao} · F:{risco.frequencia}
                </span>
              </div>

              <div className="bg-white/10 p-3 rounded-xl border border-white/10 text-center">
                <span className="text-[10px] text-white/70 uppercase block font-semibold">
                  Severidade
                </span>
                <span className="text-sm font-bold text-white mt-1 block">{risco.nivelRisco}</span>
              </div>

              <div className="bg-white/10 p-3 rounded-xl border border-white/10 text-center">
                <span className="text-[10px] text-white/70 uppercase block font-semibold">
                  Status SGQ
                </span>
                <span className="text-sm font-bold text-emerald-300 mt-1 block">
                  {risco.status}
                </span>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#FFF5F0] border border-[#F37137]/20 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-bold text-[#4E3205] flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#F37137]" strokeWidth={1.75} />
                Integração & Acompanhamento no Asana
              </span>
              {risco.idAsana && (
                <a
                  href={risco.linkAsana || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-[#C2410C] hover:text-[#4E3205] flex items-center gap-1 underline"
                >
                  <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.75} />
                  Abrir Tarefa ({risco.idAsana})
                </a>
              )}
            </div>

            <p className="text-[#1F1A14] font-medium">
              {risco.planoAcaoDescricao || 'Nenhum plano detalhado cadastrado no momento.'}
            </p>

            <div className="pt-2 border-t border-[#F37137]/15 grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
              <div>
                <span className="text-[#7A746B]">Responsável pela Ação: </span>
                <span className="font-semibold text-[#4E3205]">{risco.responsavelAcao}</span>
              </div>
              <div>
                <span className="text-[#7A746B]">Prazo Limite: </span>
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
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-[#FAF8F5] border-t border-[#E7E5E0] flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={() => {
              onClose();
              onOpenAsanaModal(risco);
            }}
            className="px-4 py-2 rounded-xl bg-[#F37137] hover:bg-[#E05E25] text-white font-semibold text-xs shadow-xs transition flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5" strokeWidth={1.75} />
            Editar Ação Asana
          </button>

          <div className="flex items-center gap-2">
            {isVencida && (
              <button
                onClick={() => {
                  onClose();
                  onSendEmailAlert(risco);
                }}
                className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white font-semibold text-xs shadow-xs transition flex items-center gap-1.5"
              >
                <Mail className="w-3.5 h-3.5" strokeWidth={1.75} />
                Notificar por E-mail
              </button>
            )}

            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-[#EFECE6] hover:bg-[#E4DFD7] text-[#4E3205] font-semibold text-xs transition"
            >
              Fechar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
