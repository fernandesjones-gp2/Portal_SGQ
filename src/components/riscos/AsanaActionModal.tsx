import React, { useState } from 'react';
import {
  X,
  Sparkles,
  CheckCircle2,
  Calendar,
  User,
  Mail,
} from 'lucide-react';
import { RiscoItem, StatusRisco } from '../../types';

interface AsanaActionModalProps {
  risco: RiscoItem | null;
  onClose: () => void;
  onSave: (updatedRisco: RiscoItem) => void;
}

export const AsanaActionModal: React.FC<AsanaActionModalProps> = ({
  risco,
  onClose,
  onSave,
}) => {
  const defaultIdAsana =
    risco?.idAsana || `ASN-${Math.floor(100000 + Math.random() * 900000)}`;
  const [idAsana, setIdAsana] = useState<string>(defaultIdAsana);
  const [linkAsana, setLinkAsana] = useState<string>(
    risco?.linkAsana || `https://app.asana.com/0/saritur-sgq/${defaultIdAsana}`
  );
  const [planoAcaoDescricao, setPlanoAcaoDescricao] = useState<string>(
    risco?.planoAcaoDescricao || ''
  );
  const [responsavelAcao, setResponsavelAcao] = useState<string>(
    risco?.responsavelAcao || ''
  );
  const [emailResponsavel, setEmailResponsavel] = useState<string>(
    risco?.emailResponsavel || ''
  );
  const [dataLimite, setDataLimite] = useState<string>(
    risco?.dataLimite || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
  );
  const [status, setStatus] = useState<StatusRisco>(risco?.status || 'Em Tratamento');

  if (!risco) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const updated: RiscoItem = {
      ...risco,
      idAsana: idAsana.trim(),
      linkAsana: linkAsana.trim(),
      planoAcaoDescricao: planoAcaoDescricao.trim(),
      responsavelAcao: responsavelAcao.trim(),
      emailResponsavel: emailResponsavel.trim(),
      dataLimite,
      status,
      temPlanoAcao: true,
      tratativa: risco.tratativa === 'ACOMPANHAR' ? 'ABRIR PLANO DE AÇÃO' : risco.tratativa,
    };

    onSave(updated);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1F1A14]/50 backdrop-blur-xs">
      <div className="bg-white rounded-3xl shadow-2xl border border-[#E7E5E0] max-w-xl w-full flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 flex items-center justify-between bg-[#4E3205] text-white">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-white/10 text-[#F6D317] flex items-center justify-center">
              <Sparkles className="w-5 h-5" strokeWidth={1.75} />
            </span>
            <div>
              <h2 className="text-base font-bold">Vincular / Abrir Ação no Asana</h2>
              <p className="text-xs text-white/75">
                {risco.codigo} · {risco.processoCritico || risco.processo}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-xl transition"
          >
            <X className="w-5 h-5" strokeWidth={1.75} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-[#4E3205] mb-1.5">
                ID da Tarefa Asana *
              </label>
              <input
                type="text"
                required
                value={idAsana}
                onChange={(e) => {
                  setIdAsana(e.target.value);
                  setLinkAsana(`https://app.asana.com/0/saritur-sgq/${e.target.value}`);
                }}
                className="w-full bg-[#FAF8F5] border border-[#E7E5E0] rounded-xl px-3 py-2 text-xs text-[#4E3205] font-mono font-bold focus:ring-2 focus:ring-[#F37137]/30 focus:border-[#F37137] focus:outline-none"
                placeholder="Ex: ASN-103341"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-[#4E3205] mb-1.5">
                Link Direto da Tarefa Asana
              </label>
              <input
                type="url"
                value={linkAsana}
                onChange={(e) => setLinkAsana(e.target.value)}
                className="w-full bg-[#FAF8F5] border border-[#E7E5E0] rounded-xl px-3 py-2 text-xs text-[#1F1A14] focus:ring-2 focus:ring-[#F37137]/30 focus:border-[#F37137] focus:outline-none"
                placeholder="https://app.asana.com/..."
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-[#4E3205] mb-1.5">
              Descrição do Plano de Ação / Tratativa *
            </label>
            <textarea
              required
              rows={3}
              value={planoAcaoDescricao}
              onChange={(e) => setPlanoAcaoDescricao(e.target.value)}
              className="w-full bg-[#FAF8F5] border border-[#E7E5E0] rounded-xl px-3 py-2.5 text-xs text-[#1F1A14] focus:ring-2 focus:ring-[#F37137]/30 focus:border-[#F37137] focus:outline-none resize-none"
              placeholder="Descreva as medidas corretivas ou preventivas definidas na tarefa do Asana..."
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-[#4E3205] mb-1.5 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-[#8E887E]" strokeWidth={1.75} />
                Responsável pela Execução *
              </label>
              <input
                type="text"
                required
                value={responsavelAcao}
                onChange={(e) => setResponsavelAcao(e.target.value)}
                className="w-full bg-[#FAF8F5] border border-[#E7E5E0] rounded-xl px-3 py-2 text-xs text-[#1F1A14] focus:ring-2 focus:ring-[#F37137]/30 focus:border-[#F37137] focus:outline-none"
                placeholder="Nome e setor do responsável"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-[#4E3205] mb-1.5 flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-[#8E887E]" strokeWidth={1.75} />
                E-mail para Notificações *
              </label>
              <input
                type="email"
                required
                value={emailResponsavel}
                onChange={(e) => setEmailResponsavel(e.target.value)}
                className="w-full bg-[#FAF8F5] border border-[#E7E5E0] rounded-xl px-3 py-2 text-xs text-[#1F1A14] focus:ring-2 focus:ring-[#F37137]/30 focus:border-[#F37137] focus:outline-none"
                placeholder="responsavel@saritur.com.br"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-[#4E3205] mb-1.5 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#8E887E]" strokeWidth={1.75} />
                Data Limite de Conclusão *
              </label>
              <input
                type="date"
                required
                value={dataLimite}
                onChange={(e) => setDataLimite(e.target.value)}
                className="w-full bg-[#FAF8F5] border border-[#E7E5E0] rounded-xl px-3 py-2 text-xs text-[#1F1A14] focus:ring-2 focus:ring-[#F37137]/30 focus:border-[#F37137] focus:outline-none tabular-nums"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-[#4E3205] mb-1.5">
                Status Atual do Plano
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as StatusRisco)}
                className="w-full bg-[#FAF8F5] border border-[#E7E5E0] rounded-xl px-3 py-2 text-xs text-[#4E3205] focus:ring-2 focus:ring-[#F37137]/30 focus:border-[#F37137] focus:outline-none font-semibold"
              >
                <option value="Em Tratamento">Em Tratamento (Andamento)</option>
                <option value="Controlado">Controlado (Concluído)</option>
                <option value="Vencido">Vencido</option>
                <option value="Identificado">Identificado (Pendente)</option>
              </select>
            </div>
          </div>

          <div className="pt-4 border-t border-[#E7E5E0] flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-[#F5F4F1] hover:bg-[#ECE9E3] text-[#4E3205] font-semibold text-xs transition"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-[#F37137] hover:bg-[#E05E25] text-white font-semibold text-xs shadow-sm transition flex items-center gap-1.5"
            >
              <CheckCircle2 className="w-4 h-4" strokeWidth={1.75} />
              Salvar Plano no Asana
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
