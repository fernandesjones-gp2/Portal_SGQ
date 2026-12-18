import React, { useState } from 'react';
import {
  KeyRound,
  User,
  Hash,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Sparkles,
  Lock,
  X,
  CreditCard,
  UserCheck,
} from 'lucide-react';
import { UserProfile } from '../types';
import { bancoColaboradoresRH, autenticarPorCpfEChapa } from '../data/authService';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: UserProfile;
  onLoginSuccess: (user: UserProfile) => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  onLoginSuccess,
}) => {
  const [cpfInput, setCpfInput] = useState(currentUser.cpf || '');
  const [chapaInput, setChapaInput] = useState(currentUser.matricula || '');
  const [errorMessage, setErrorMessage] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);

  if (!isOpen) return null;

  const handleMascaraCpf = (val: string) => {
    const raw = val.replace(/\D/g, '').slice(0, 11);
    let formatted = raw;
    if (raw.length > 9) {
      formatted = `${raw.slice(0, 3)}.${raw.slice(3, 6)}.${raw.slice(6, 9)}-${raw.slice(9)}`;
    } else if (raw.length > 6) {
      formatted = `${raw.slice(0, 3)}.${raw.slice(3, 6)}.${raw.slice(6)}`;
    } else if (raw.length > 3) {
      formatted = `${raw.slice(0, 3)}.${raw.slice(3)}`;
    }
    setCpfInput(formatted);
    setErrorMessage('');
  };

  const handleMascaraChapa = (val: string) => {
    let raw = val.toUpperCase().trim();
    if (raw && !raw.startsWith('SAR-') && !isNaN(Number(raw))) {
      raw = `SAR-${raw}`;
    }
    setChapaInput(raw);
    setErrorMessage('');
  };

  const handleSubmeterLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsVerifying(true);
    setErrorMessage('');

    setTimeout(() => {
      const result = autenticarPorCpfEChapa(cpfInput, chapaInput);
      setIsVerifying(false);

      if (result.success && result.user) {
        onLoginSuccess(result.user);
      } else {
        setErrorMessage(result.mensagem);
      }
    }, 450);
  };

  const handlePreencherSimulado = (user: UserProfile) => {
    setCpfInput(user.cpf);
    setChapaInput(user.matricula);
    setErrorMessage('');
    onLoginSuccess(user);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#1F1A14]/50 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl border border-[#E7E5E0] shadow-2xl max-w-2xl w-full overflow-hidden my-8">
        {/* Header */}
        <div className="bg-[#4E3205] p-6 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white/80 hover:text-white transition"
          >
            <X className="w-5 h-5" strokeWidth={1.75} />
          </button>

          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-[#F37137] flex items-center justify-center font-bold text-white shadow-sm text-xl">
              S
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg sm:text-xl font-bold tracking-tight">
                  Autenticação Corporativa de Acesso
                </h2>
                <span className="text-[10px] font-bold uppercase tracking-wider bg-[#F6D317] text-[#4E3205] px-2.5 py-0.5 rounded-full">
                  RH / ERP
                </span>
              </div>
              <p className="text-xs text-white/80 mt-0.5">
                Validação via <strong>CPF + Chapa</strong> com sincronização de Cargo, Unidade e Perfil RBAC
              </p>
            </div>
          </div>
        </div>

        {/* Corpo */}
        <div className="p-6 space-y-6 max-h-[78vh] overflow-y-auto">
          <form onSubmit={handleSubmeterLogin} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-semibold text-[#4E3205] uppercase tracking-wider mb-1.5">
                  CPF do Colaborador
                </label>
                <div className="relative">
                  <User className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#8E887E]" strokeWidth={1.75} />
                  <input
                    type="text"
                    value={cpfInput}
                    onChange={(e) => handleMascaraCpf(e.target.value)}
                    placeholder="000.000.000-00"
                    required
                    className="w-full bg-[#FAF8F5] border border-[#E7E5E0] rounded-xl pl-9 pr-3 py-2.5 text-sm font-semibold text-[#1F1A14] focus:bg-white focus:ring-2 focus:ring-[#F37137]/30 focus:border-[#F37137] focus:outline-none transition tabular-nums"
                  />
                </div>
                <p className="text-[11px] text-[#8E887E] mt-1">
                  Apenas dígitos cadastrados na folha
                </p>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#4E3205] uppercase tracking-wider mb-1.5">
                  Chapa Funcional (Matrícula)
                </label>
                <div className="relative">
                  <Hash className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#8E887E]" strokeWidth={1.75} />
                  <input
                    type="text"
                    value={chapaInput}
                    onChange={(e) => handleMascaraChapa(e.target.value)}
                    placeholder="SAR-1025 ou 1025"
                    required
                    className="w-full bg-[#FAF8F5] border border-[#E7E5E0] rounded-xl pl-9 pr-3 py-2.5 text-sm font-semibold text-[#1F1A14] focus:bg-white focus:ring-2 focus:ring-[#F37137]/30 focus:border-[#F37137] focus:outline-none uppercase transition tabular-nums"
                  />
                </div>
                <p className="text-[11px] text-[#8E887E] mt-1">
                  Número de matrícula no Grupo Saritur
                </p>
              </div>
            </div>

            {errorMessage && (
              <div className="p-3.5 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" strokeWidth={1.75} />
                <div>
                  <p className="font-bold">Falha de Autenticação</p>
                  <p className="mt-0.5">{errorMessage}</p>
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <span className="text-[11px] text-[#6B655D] flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-emerald-600" strokeWidth={1.75} />
                Conexão segura com ERP/RH Saritur
              </span>

              <button
                type="submit"
                disabled={isVerifying}
                className="px-5 py-2.5 rounded-xl bg-[#F37137] hover:bg-[#E05E25] text-white font-semibold text-xs shadow-sm flex items-center gap-2 transition disabled:opacity-50"
              >
                {isVerifying ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Validando no ERP...
                  </>
                ) : (
                  <>
                    <KeyRound className="w-4 h-4" strokeWidth={1.75} />
                    Autenticar via CPF + Chapa
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Crachá Digital Ativo */}
          <div className="border-t border-[#E7E5E0] pt-5">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-[#F37137]" strokeWidth={1.75} />
                <h3 className="text-xs font-bold text-[#4E3205] uppercase tracking-wider">
                  Crachá Funcional Digital Ativo
                </h3>
              </div>
              <span className="text-[11px] text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full font-semibold flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" strokeWidth={1.75} />
                Autenticado
              </span>
            </div>

            <div className="bg-[#FAF9F7] rounded-2xl border border-[#E7E5E0] p-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-[#E7E5E0]/80">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-[#4E3205] text-white flex items-center justify-center font-bold text-sm">
                    {currentUser.nome
                      .split(' ')
                      .map((n) => n[0])
                      .slice(0, 2)
                      .join('')}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#4E3205]">{currentUser.nome}</h4>
                    <p className="text-xs font-semibold text-[#F37137]">{currentUser.cargo}</p>
                    <p className="text-[11px] text-[#7A746B]">{currentUser.email}</p>
                  </div>
                </div>

                <div className="sm:text-right sm:border-l sm:border-[#E7E5E0] sm:pl-4">
                  <span className="inline-block text-[11px] font-semibold px-2.5 py-0.5 rounded-full border border-[#F37137]/25 bg-[#FFF5F0] text-[#C2410C]">
                    {currentUser.role === 'qualidade'
                      ? 'Administrador da Qualidade'
                      : currentUser.role === 'gestor'
                      ? 'Liderança (Gestor / Supervisor)'
                      : 'Colaborador Operacional'}
                  </span>
                  <p className="text-[11px] text-[#6B655D] mt-1">
                    Unidade: <strong className="text-[#4E3205]">{currentUser.unidade}</strong>
                  </p>
                  <p className="text-[11px] text-[#6B655D]">
                    Setor: <strong className="text-[#4E3205]">{currentUser.setor}</strong>
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 text-[11px]">
                <div>
                  <span className="text-[#8E887E] block">CPF Vinculado</span>
                  <span className="font-semibold text-[#4E3205] tabular-nums">
                    {currentUser.cpf}
                  </span>
                </div>
                <div>
                  <span className="text-[#8E887E] block">Chapa / Matrícula</span>
                  <span className="font-semibold text-[#4E3205] tabular-nums">
                    {currentUser.matricula}
                  </span>
                </div>
                <div>
                  <span className="text-[#8E887E] block">Alçada Processos</span>
                  <span className="font-semibold text-[#4E3205]">
                    {currentUser.role === 'qualidade'
                      ? 'Criar / Editar Tudo'
                      : currentUser.role === 'gestor'
                      ? 'Solicitar Novo Processo'
                      : 'Leitura (Matriz)'}
                  </span>
                </div>
                <div>
                  <span className="text-[#8E887E] block">Alçada Riscos</span>
                  <span className="font-semibold text-[#4E3205]">
                    {currentUser.role === 'qualidade'
                      ? 'Todas Unidades'
                      : `Apenas ${currentUser.unidade}`}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Acesso Rápido para Auditoria */}
          <div className="bg-[#FAF8F5] rounded-2xl border border-[#E7E5E0] p-4">
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#F37137]" strokeWidth={1.75} />
                <h4 className="text-xs font-bold text-[#4E3205] uppercase tracking-wider">
                  Base Oficial RH Saritur (Acesso Rápido)
                </h4>
              </div>
              <span className="text-[11px] text-[#8E887E]">Clique para alternar</span>
            </div>
            <p className="text-xs text-[#6B655D] mb-3">
              Teste o comportamento do portal conforme o cargo e as permissões de cada perfil:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {bancoColaboradoresRH.map((colab) => (
                <button
                  key={colab.matricula}
                  type="button"
                  onClick={() => handlePreencherSimulado(colab)}
                  className={`p-3 rounded-xl border text-left transition flex items-center justify-between group ${
                    currentUser.matricula === colab.matricula
                      ? 'bg-[#FFF5F0] border-[#F37137]/50 ring-1 ring-[#F37137]/25'
                      : 'bg-white border-[#E7E5E0] hover:border-[#F37137]/30'
                  }`}
                >
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-[#4E3205] group-hover:text-[#F37137] transition">
                        {colab.nome}
                      </span>
                      <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-[#FAF8F5] text-[#6B655D] border border-[#E7E5E0]">
                        {colab.role === 'qualidade'
                          ? 'Admin SGQ'
                          : colab.role === 'gestor'
                          ? 'Liderança'
                          : 'Colaborador'}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#6B655D]">
                      {colab.cargo} · <strong className="text-[#4E3205]">{colab.unidade}</strong>
                    </p>
                    <p className="text-[10px] text-[#8E887E] font-mono tabular-nums">
                      CPF: {colab.cpf} · {colab.matricula}
                    </p>
                  </div>

                  {currentUser.matricula === colab.matricula ? (
                    <UserCheck className="w-4 h-4 text-[#F37137] shrink-0" strokeWidth={1.75} />
                  ) : (
                    <ArrowRight className="w-3.5 h-3.5 text-[#B8B3AA] group-hover:text-[#4E3205] shrink-0 group-hover:translate-x-0.5 transition" strokeWidth={1.75} />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-[#FAF8F5] px-6 py-4 border-t border-[#E7E5E0] flex items-center justify-between text-xs text-[#6B655D]">
          <span>Sistema de Gestão da Qualidade · ISO 9001:2015</span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-[#4E3205] hover:bg-[#3A2403] text-white font-semibold text-xs transition"
          >
            Continuar no Portal
          </button>
        </div>
      </div>
    </div>
  );
};
