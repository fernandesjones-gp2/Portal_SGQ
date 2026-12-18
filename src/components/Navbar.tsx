import React from 'react';
import {
  Bell,
  ChevronDown,
  UserCheck,
  Search,
  Bot,
  FileCode2,
  KeyRound,
} from 'lucide-react';
import { NavSection, UserProfile } from '../types';

interface NavbarProps {
  activeSection: NavSection;
  setActiveSection: (section: NavSection) => void;
  currentUser: UserProfile;
  setCurrentUser: (user: UserProfile) => void;
  availableUsers: UserProfile[];
  pendingCount: number;
  onOpenNotifications: () => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  onOpenLoginModal?: () => void;
  onOpenAssistenteModal?: () => void;
  onOpenRegrasModal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  setActiveSection,
  currentUser,
  setCurrentUser,
  availableUsers,
  pendingCount,
  onOpenNotifications,
  searchTerm,
  setSearchTerm,
  onOpenLoginModal,
  onOpenAssistenteModal,
  onOpenRegrasModal,
}) => {
  const [userDropdownOpen, setUserDropdownOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-[#E7E5E0] text-[#1F1A14]">
      <div className="max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-10">
        <div className="flex items-center justify-between h-[72px] gap-6">
          {/* Brand */}
          <button
            type="button"
            onClick={() => setActiveSection('dashboard')}
            className="flex items-center gap-3.5 cursor-pointer group select-none text-left whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F37137] rounded-xl px-1 py-1"
            title="Ir para a Visão Geral do SGQ"
          >
            <img
              src="/saritur-logo-trimmed.png"
              alt="Grupo Saritur"
              referrerPolicy="no-referrer"
              className="h-7 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]"
            />
            <span className="h-5 w-px bg-[#E7E5E0] hidden sm:block" aria-hidden="true" />
            <span className="font-semibold text-[15px] tracking-tight text-[#4E3205] whitespace-nowrap shrink-0">
              Portal SGQ
            </span>
          </button>

          {/* Search */}
          <div className="hidden lg:flex flex-1 max-w-lg">
            <div className="relative w-full">
              <Search
                strokeWidth={1.75}
                className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8C857B] pointer-events-none"
              />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Pesquisar procedimentos, GRDs, NRs ou formulários..."
                className="w-full bg-[#F5F4F1] hover:bg-[#EFECE7]/80 focus:bg-white border border-transparent focus:border-[#F37137]/50 rounded-xl pl-10 pr-4 py-2 text-xs text-[#1F1A14] placeholder-[#8C857B] focus:outline-none focus:ring-4 focus:ring-[#F37137]/10 transition-all duration-200"
              />
            </div>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5 shrink-0">
            {onOpenAssistenteModal && (
              <button
                type="button"
                onClick={onOpenAssistenteModal}
                className="px-3.5 py-2 rounded-xl bg-[#F37137] hover:bg-[#E05E24] text-white text-xs font-semibold transition-all duration-200 flex items-center gap-2 shadow-[0_2px_10px_-2px_rgba(243,113,55,0.4)] hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer"
                title="Agente Assistente do SGQ integrado com regras ISO 9001 (7.5.3)"
              >
                <Bot strokeWidth={1.8} className="w-4 h-4" />
                <span className="hidden md:inline">Assistente SGQ</span>
              </button>
            )}

            {onOpenRegrasModal && (
              <button
                type="button"
                onClick={onOpenRegrasModal}
                className="px-3 py-2 rounded-xl bg-[#F7F6F4] hover:bg-[#EFECE7] border border-[#E7E5E0] text-[#4E3205] transition-all duration-200 flex items-center gap-2 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer"
                title="Especificação de Regras do Sistema (TI / Plataforma)"
              >
                <FileCode2 strokeWidth={1.75} className="w-4 h-4 text-[#8C857B]" />
                <span className="hidden xl:inline">Regras TI</span>
              </button>
            )}

            <button
              type="button"
              id="btn-sininho-qualidade"
              onClick={onOpenNotifications}
              className="relative px-3 py-2 rounded-xl bg-[#F7F6F4] hover:bg-[#EFECE7] border border-[#E7E5E0] transition-all duration-200 text-[#4E3205] flex items-center gap-2 group whitespace-nowrap shrink-0 cursor-pointer"
              title="Central de Notificações e Validações da Qualidade"
            >
              <Bell
                strokeWidth={1.75}
                className="w-4 h-4 text-[#4E3205] group-hover:text-[#F37137] transition-colors"
              />
              <span className="hidden xl:inline-block text-xs font-medium text-[#4E3205]">
                Central
              </span>
              {pendingCount > 0 && (
                <span className="flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full bg-[#F6D317] text-[#4E3205] text-[11px] font-bold tabular-nums">
                  {pendingCount}
                </span>
              )}
            </button>

            {/* User Switcher */}
            <div className="relative">
              <button
                type="button"
                id="btn-user-switcher"
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                className="flex items-center gap-2.5 p-1.5 sm:pl-2 sm:pr-3 rounded-xl bg-white hover:bg-[#F7F6F4] border border-[#E7E5E0] text-left transition-all duration-200 cursor-pointer shrink-0"
              >
                <div className="w-8 h-8 rounded-full bg-[#4E3205] flex items-center justify-center font-semibold text-xs text-[#F6D317] shrink-0">
                  {currentUser.nome
                    .split(' ')
                    .map((n) => n[0])
                    .slice(0, 2)
                    .join('')}
                </div>
                <div className="hidden sm:block leading-tight text-xs whitespace-nowrap">
                  <div className="font-semibold text-[#1F1A14] flex items-center gap-1.5">
                    <span>
                      {currentUser.nome.split(' ')[0]} {currentUser.nome.split(' ')[1] || ''}
                    </span>
                    <ChevronDown strokeWidth={1.75} className="w-3.5 h-3.5 text-[#8C857B]" />
                  </div>
                  <div className="text-[11px] text-[#8C857B] font-normal">
                    {currentUser.role === 'qualidade'
                      ? 'Analista SGQ'
                      : currentUser.role === 'gestor'
                      ? `Gestor · ${currentUser.unidade}`
                      : `Colaborador · ${currentUser.setor}`}
                  </div>
                </div>
              </button>

              {userDropdownOpen && (
                <div
                  className="absolute right-0 mt-2.5 w-80 bg-white border border-[#E7E5E0] rounded-2xl shadow-[0_16px_40px_-12px_rgba(78,50,5,0.16)] py-2 z-50 animate-in fade-in zoom-in-95 duration-150"
                  onMouseLeave={() => setUserDropdownOpen(false)}
                >
                  <div className="px-4 py-3 border-b border-[#EFECE7] bg-[#FAF9F7]">
                    <div className="flex items-center justify-between text-[11px] text-[#8C857B] mb-1">
                      <span>Acesso autenticado</span>
                      <span className="text-[#16A34A] font-semibold">Ativo</span>
                    </div>
                    <p className="text-xs font-semibold text-[#1F1A14]">{currentUser.nome}</p>
                    <p className="text-[11px] text-[#5C554C] mt-0.5 tabular-nums">
                      CPF {currentUser.cpf || '028.914.556-32'} · Chapa {currentUser.matricula || 'SAR-0010'}
                    </p>
                    <p className="text-[11px] text-[#F37137] font-medium mt-0.5">
                      {currentUser.cargo} · {currentUser.unidade}
                    </p>
                  </div>

                  {onOpenLoginModal && (
                    <div className="p-2.5 border-b border-[#EFECE7]">
                      <button
                        type="button"
                        onClick={() => {
                          setUserDropdownOpen(false);
                          onOpenLoginModal();
                        }}
                        className="w-full py-2 px-3 rounded-xl bg-[#4E3205] hover:bg-[#3A2503] text-white font-semibold text-xs flex items-center justify-center gap-2 transition cursor-pointer"
                      >
                        <KeyRound strokeWidth={1.75} className="w-3.5 h-3.5 text-[#F6D317]" />
                        Acessar com outro CPF / Chapa
                      </button>
                    </div>
                  )}

                  <div className="px-4 py-2 border-b border-[#EFECE7]">
                    <p className="text-[11px] font-medium text-[#8C857B]">
                      Perfis disponíveis no banco RH
                    </p>
                  </div>

                  <div className="py-1 max-h-60 overflow-y-auto">
                    {availableUsers.map((user, idx) => {
                      const selected = currentUser.matricula === user.matricula;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => {
                            setCurrentUser(user);
                            setUserDropdownOpen(false);
                          }}
                          className={`w-full text-left px-4 py-2.5 text-xs flex items-center justify-between transition cursor-pointer ${
                            selected
                              ? 'bg-[#FFF5F0] text-[#4E3205]'
                              : 'text-[#5C554C] hover:bg-[#FAF9F7]'
                          }`}
                        >
                          <div className="min-w-0 pr-2">
                            <p className="font-semibold text-[#1F1A14] truncate">{user.nome}</p>
                            <p className="text-[11px] text-[#5C554C] truncate">
                              {user.cargo} · {user.unidade}
                            </p>
                            <p className="text-[10px] font-mono text-[#8C857B] tabular-nums">
                              {user.cpf} · {user.matricula}
                            </p>
                          </div>
                          {selected && (
                            <UserCheck strokeWidth={1.8} className="w-4 h-4 text-[#F37137] shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  <div className="px-4 pt-2.5 pb-1.5 border-t border-[#EFECE7] flex items-center justify-between text-[11px] text-[#8C857B]">
                    <span>Unidade atual</span>
                    <span className="font-semibold text-[#4E3205]">{currentUser.unidade}</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
