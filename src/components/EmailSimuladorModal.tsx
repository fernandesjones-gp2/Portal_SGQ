import React from 'react';
import { Mail, X, Send } from 'lucide-react';

export interface EmailData {
  destinatarioNome: string;
  destinatarioEmail: string;
  assunto: string;
  corpoHtml: string;
  tipo: 'risco_vencido' | 'calibracao_vencida' | 'cobranca_treinamento' | 'revisao_aprovada';
}

interface EmailSimuladorModalProps {
  isOpen: boolean;
  onClose: () => void;
  emailData: EmailData | null;
  onConfirmSend: () => void;
}

export const EmailSimuladorModal: React.FC<EmailSimuladorModalProps> = ({
  isOpen,
  onClose,
  emailData,
  onConfirmSend,
}) => {
  if (!isOpen || !emailData) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#1F1A14]/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-xl w-full border border-[#E7E5E0] shadow-2xl overflow-hidden">
        <div className="bg-[#4E3205] px-6 py-4 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-white/10 text-[#F6D317] flex items-center justify-center">
              <Mail className="w-4 h-4" strokeWidth={1.75} />
            </span>
            <div>
              <h3 className="font-bold text-sm">Disparo Automático de Notificação por E-mail</h3>
              <p className="text-[11px] text-white/75">Sistema SGQ Integrado · Grupo Saritur</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-white/70 hover:text-white p-1.5 rounded-xl hover:bg-white/10 transition"
          >
            <X className="w-4 h-4" strokeWidth={1.75} />
          </button>
        </div>

        <div className="p-6 space-y-4 text-xs">
          <div className="bg-[#FAF8F5] p-4 rounded-2xl border border-[#E7E5E0] space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[#7A746B] text-[11px] font-medium">Para:</span>
              <span className="font-semibold text-[#4E3205] text-right">
                {emailData.destinatarioNome} &lt;{emailData.destinatarioEmail}&gt;
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[#7A746B] text-[11px] font-medium">Remetente:</span>
              <span className="font-medium text-[#1F1A14]">
                Gestão da Qualidade &lt;qualidade@saritur.com.br&gt;
              </span>
            </div>
            <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#E7E5E0]">
              <span className="text-[#7A746B] text-[11px] font-medium">Assunto:</span>
              <span className="font-bold text-[#F37137] text-right">{emailData.assunto}</span>
            </div>
          </div>

          <div className="p-4 bg-white border border-[#E7E5E0] rounded-2xl space-y-3">
            <div className="flex items-center justify-between border-b pb-2 border-[#E7E5E0]">
              <span className="text-[11px] font-bold text-[#4E3205]">
                Portal SGQ — Notificação Oficial
              </span>
              <span className="text-[11px] text-[#8E887E] tabular-nums">
                {new Date().toLocaleDateString('pt-BR')}
              </span>
            </div>

            <div
              className="text-[#4A433A] leading-relaxed text-xs space-y-2"
              dangerouslySetInnerHTML={{ __html: emailData.corpoHtml }}
            />

            <div className="pt-3 border-t border-[#E7E5E0]/70 text-[11px] text-[#8E887E]">
              E-mail automático gerado pelo Sistema de Gestão da Qualidade Saritur.
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#E7E5E0]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-[#F5F4F1] hover:bg-[#ECE9E3] text-[#4E3205] font-semibold text-xs transition"
            >
              Cancelar
            </button>
            <button
              type="button"
              onClick={onConfirmSend}
              className="px-5 py-2 rounded-xl bg-[#F37137] hover:bg-[#E05E25] text-white font-semibold text-xs shadow-sm flex items-center gap-1.5 transition"
            >
              <Send className="w-3.5 h-3.5" strokeWidth={1.75} />
              Confirmar e Enviar E-mail
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
