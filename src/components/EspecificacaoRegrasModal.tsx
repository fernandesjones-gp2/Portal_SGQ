import React, { useState } from 'react';
import {
  FileCode,
  ShieldCheck,
  KeyRound,
  Users,
  Lock,
  X,
  Copy,
  Check,
  Building2,
} from 'lucide-react';

interface EspecificacaoRegrasModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EspecificacaoRegrasModal: React.FC<EspecificacaoRegrasModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [copiado, setCopiado] = useState(false);

  if (!isOpen) return null;

  const handleCopiarEspecificacao = () => {
    const texto = `ESPECIFICAÇÃO DE REGRAS DO SISTEMA (PARA TI / CONFIGURAÇÃO DA PLATAFORMA SGQ SARITUR)
ISO 9001:2015 - CLÁUSULAS 7.2, 7.3 E 7.5.3

1. REGRA DE AUTENTICAÇÃO (LOGIN):
• Credenciais: O acesso será exclusivamente via CPF + Chapa (Matrícula).
• Integração: O sistema cruza os dados via banco de dados do RH/ERP da Saritur para puxar automaticamente a Função (Cargo), Setor e a Unidade (Filial) do usuário autenticado.

2. REGRAS DE CONTROLE DE ACESSO E SEGURANÇA (RBAC):
• Administrador da Qualidade: Tem acesso a tudo. Pode criar, editar, excluir ou auditar qualquer processo ou risco do sistema em todas as filiais.
• Liderança (Gerentes, Coordenadores, Supervisores): Se pedirem para criar um novo processo, o sistema pode auxiliá-los a estruturar o escopo e direcioná-los ao formulário de "Solicitação de Novo Processo". Eles só podem tratar de riscos relacionados à sua própria Unidade.
• Colaboradores (Demais cargos operacionais): Se solicitarem a criação de um novo processo, o sistema NÃO deve estruturá-lo. Resposta oficial: "Seu perfil atual não permite a solicitação de novos processos. Por favor, leve sua sugestão de melhoria ao seu Supervisor ou Coordenador direto." Mostre a eles apenas os procedimentos que constam na Matriz de Cargos e Competências para a função deles e os riscos da unidade deles.
• Informativos: Podem ser acessados e lidos por todos os perfis.

3. POSTURA DE SEGURANÇA (ISO 9001 - CLÁUSULA 7.5.3):
• Proteja a informação documentada contra perda de confidencialidade e uso impróprio.
• Se o usuário solicitar um procedimento que não pertence ao cargo dele (ex: um operador pedindo o processo financeiro), negue o acesso informando: "Acesso Restrito (ISO 9001 - Cláusula 7.5.3): A Matriz de Cargos e Competências não prevê essa liberação para o perfil logado no momento."`;

    if (navigator.clipboard) {
      navigator.clipboard.writeText(texto).catch(() => {});
    }
    setCopiado(true);
    setTimeout(() => setCopiado(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#1F1A14]/50 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl border border-[#E7E5E0] shadow-2xl max-w-3xl w-full overflow-hidden my-6">
        {/* Header */}
        <div className="bg-[#4E3205] p-6 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white/80 hover:text-white transition"
          >
            <X className="w-5 h-5" strokeWidth={1.75} />
          </button>

          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-[#F37137] flex items-center justify-center text-white">
              <FileCode className="w-5 h-5" strokeWidth={1.75} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold tracking-tight">
                  Especificação de Regras do Sistema
                </h2>
                <span className="text-[10px] uppercase font-bold bg-[#F6D317] text-[#4E3205] px-2.5 py-0.5 rounded-full">
                  TI & Plataforma
                </span>
              </div>
              <p className="text-xs text-white/75 mt-0.5">
                Diretrizes de Autenticação (CPF+Chapa), RBAC e Segurança ISO 9001 (Cláusula 7.5.3)
              </p>
            </div>
          </div>
        </div>

        {/* Conteúdo */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          <div className="bg-[#FAF8F5] rounded-2xl border border-[#E7E5E0] p-5 space-y-3">
            <div className="flex items-center gap-2">
              <KeyRound className="w-4 h-4 text-[#F37137]" strokeWidth={1.75} />
              <h3 className="text-xs font-bold text-[#4E3205] uppercase tracking-wider">
                1. Regra de Autenticação (Login via ERP / RH)
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="bg-white p-3.5 rounded-xl border border-[#E7E5E0]">
                <span className="font-bold text-[#4E3205] block mb-1">Credenciais Exclusivas</span>
                <p className="text-[#6B655D] leading-relaxed">
                  O acesso ao portal é restrito exclusivamente via <strong>CPF + Chapa</strong> (Matrícula funcional da folha).
                </p>
              </div>
              <div className="bg-white p-3.5 rounded-xl border border-[#E7E5E0]">
                <span className="font-bold text-[#4E3205] block mb-1">Integração Automática</span>
                <p className="text-[#6B655D] leading-relaxed">
                  O sistema cruza os dados com o RH/ERP para derivar automaticamente a <strong>Função (Cargo)</strong> e a <strong>Unidade (Filial/Setor)</strong>.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-[#F37137]" strokeWidth={1.75} />
              <h3 className="text-xs font-bold text-[#4E3205] uppercase tracking-wider">
                2. Controle de Acesso e Segurança (RBAC)
              </h3>
            </div>

            <div className="space-y-3">
              <div className="p-4 rounded-2xl bg-[#FAF9F7] border border-[#E7E5E0] text-xs">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-bold text-[#4E3205] flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-[#F37137]" strokeWidth={1.75} />
                    Tier 1 · Administrador da Qualidade
                  </span>
                  <span className="text-[11px] font-semibold bg-[#FFF5F0] text-[#C2410C] border border-[#F37137]/20 px-2.5 py-0.5 rounded-full">
                    Acesso Pleno
                  </span>
                </div>
                <p className="text-[#6B655D] leading-relaxed">
                  Acesso irrestrito para criar, editar, excluir ou auditar processos e riscos em todas as unidades do grupo.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#FAF9F7] border border-[#E7E5E0] text-xs">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-bold text-[#4E3205] flex items-center gap-1.5">
                    <Building2 className="w-4 h-4 text-[#F37137]" strokeWidth={1.75} />
                    Tier 2 · Liderança (Gerentes, Coordenadores, Supervisores)
                  </span>
                  <span className="text-[11px] font-semibold bg-[#FFFDF5] text-[#4E3205] border border-[#F6D317]/60 px-2.5 py-0.5 rounded-full">
                    Alçada Local
                  </span>
                </div>
                <p className="text-[#6B655D] leading-relaxed">
                  Pode estruturar novos processos via formulário de Solicitação e tratar riscos relacionados exclusivamente à sua própria Unidade.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#FAF9F7] border border-[#E7E5E0] text-xs">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-bold text-[#4E3205] flex items-center gap-1.5">
                    <Users className="w-4 h-4 text-emerald-700" strokeWidth={1.75} />
                    Tier 3 · Colaboradores Operacionais
                  </span>
                  <span className="text-[11px] font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                    Acesso Matriz
                  </span>
                </div>
                <p className="text-[#6B655D] leading-relaxed">
                  Visualizam apenas os procedimentos da Matriz de Cargos e Competências e os riscos da sua unidade. Solicitações de novos processos são direcionadas ao gestor direto.
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#FAF8F5] border border-[#E7E5E0] text-xs flex flex-wrap items-center justify-between gap-2">
                <span className="font-bold text-[#4E3205]">Informativos Oficiais do SGQ</span>
                <span className="text-[#6B655D]">Leitura livre e universal para todos os perfis.</span>
              </div>
            </div>
          </div>

          <div className="bg-[#FFFDF5] rounded-2xl border border-[#F6D317]/60 p-5 space-y-2.5">
            <div className="flex items-center gap-2">
              <Lock className="w-4 h-4 text-[#4E3205]" strokeWidth={1.75} />
              <h3 className="text-xs font-bold text-[#4E3205] uppercase tracking-wider">
                3. Postura de Segurança (ISO 9001 · Cláusula 7.5.3)
              </h3>
            </div>
            <p className="text-xs text-[#6B5D4D] leading-relaxed">
              Proteção da informação documentada contra perda de confidencialidade e uso impróprio:
            </p>
            <div className="bg-white p-3.5 rounded-xl border border-[#E7E5E0] text-xs font-mono text-[#4E3205]">
              "Acesso Restrito (ISO 9001 - Cláusula 7.5.3): A Matriz de Cargos e Competências não prevê essa liberação para o perfil logado no momento."
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-[#FAF8F5] px-6 py-4 border-t border-[#E7E5E0] flex items-center justify-between">
          <button
            onClick={handleCopiarEspecificacao}
            className="px-4 py-2 rounded-xl bg-white hover:bg-[#F5F4F1] border border-[#E7E5E0] text-[#4E3205] font-semibold text-xs flex items-center gap-1.5 transition"
          >
            {copiado ? (
              <>
                <Check className="w-4 h-4 text-emerald-600" strokeWidth={1.75} />
                <span className="text-emerald-700">Especificação Copiada!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" strokeWidth={1.75} />
                <span>Copiar Especificação para TI</span>
              </>
            )}
          </button>

          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-[#4E3205] hover:bg-[#3A2403] text-white font-semibold text-xs transition"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
};
