import React, { useState } from 'react';
import {
  Bot,
  Send,
  ShieldAlert,
  Lock,
  CheckCircle2,
  X,
  ArrowRight,
} from 'lucide-react';
import { UserProfile, ProcedimentoItem, RiscoItem } from '../types';

interface Message {
  id: string;
  sender: 'assistant' | 'user';
  text: string;
  timestamp: string;
  badge?: 'ISO 7.5.3' | 'RBAC' | 'Permitido' | 'Negado';
  actionButton?: {
    label: string;
    action: () => void;
  };
}

interface AssistenteSgqModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: UserProfile;
  procedimentos: ProcedimentoItem[];
  riscos: RiscoItem[];
  onOpenNovoProcesso?: () => void;
  onAbrirSolicitarProcesso?: () => void;
  onNavigate?: (section: string) => void;
}

export const AssistenteSgqModal: React.FC<AssistenteSgqModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  riscos,
  onOpenNovoProcesso,
  onAbrirSolicitarProcesso,
}) => {
  const triggerNovoProcesso = onAbrirSolicitarProcesso || onOpenNovoProcesso;
  const [inputText, setInputText] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'msg-welcome',
      sender: 'assistant',
      text: `Olá, ${currentUser.nome}! Sou o Agente Integrado ao Portal SGQ Saritur, calibrado com os requisitos da norma ISO 9001:2015.

Identifiquei seu acesso autenticado:
• CPF: ${currentUser.cpf} | Chapa: ${currentUser.matricula}
• Cargo: ${currentUser.cargo}
• Unidade: ${currentUser.unidade} (${currentUser.setor})
• Perfil RBAC: ${
        currentUser.role === 'qualidade'
          ? 'Administrador da Qualidade (Acesso Pleno)'
          : currentUser.role === 'gestor'
          ? 'Liderança (Gestão da Unidade)'
          : 'Colaborador Operacional (Acesso Matriz)'
      }

Como posso auxiliá-lo(a) dentro das suas diretrizes de conformidade hoje?`,
      timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  if (!isOpen) return null;

  const handleEnviarMensagem = (textoUsuario?: string) => {
    const prompt = (textoUsuario || inputText).trim();
    if (!prompt) return;

    const horaAtual = new Date().toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit',
    });

    const novaMensagemUsuario: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: prompt,
      timestamp: horaAtual,
    };

    setMessages((prev) => [...prev, novaMensagemUsuario]);
    setInputText('');

    setTimeout(() => {
      const pLower = prompt.toLowerCase();
      let resposta = '';
      let badge: Message['badge'] = undefined;
      let actionButton: Message['actionButton'] = undefined;

      if (
        pLower.includes('novo processo') ||
        pLower.includes('criar processo') ||
        pLower.includes('nova grd') ||
        pLower.includes('solicitar processo') ||
        pLower.includes('novo procedimento') ||
        pLower.includes('criar procedimento')
      ) {
        if (currentUser.role === 'colaborador') {
          const supervisor =
            currentUser.supervisorImediato?.nome || 'Supervisor ou Coordenador direto';
          resposta = `Seu perfil atual não permite a solicitação de novos processos. Por favor, leve sua sugestão de melhoria ao seu Supervisor ou Coordenador direto (${supervisor}).

Como colaborador operacional, você pode consultar os procedimentos previstos na Matriz de Cargos e Competências para sua função (${currentUser.cargo}) e registrar seu termo de ciência ou prova técnica de eficácia.`;
          badge = 'Negado';
        } else if (currentUser.role === 'gestor') {
          resposta = `Entendido, ${currentUser.nome}! Como Liderança (${currentUser.cargo} na Unidade ${currentUser.unidade}), você tem autorização para estruturar novos processos para sua área.

Para que a Gestão da Qualidade (Tatiane Vilanova) possa analisar e homologar o documento na Lista Mestra, recomendo estruturarmos:
1. Objetivo Operacional do Processo
2. Postos de Trabalho Aplicáveis na Unidade ${currentUser.unidade}
3. Etapas de Rotina Diária (Padrão GRD ou Book)
4. Indicadores de Medição e Pontos de Verificação (Checklist)

Você pode formalizar o escopo agora mesmo pelo formulário oficial de Solicitação de Novo Processo:`;
          badge = 'Permitido';
          if (triggerNovoProcesso) {
            actionButton = {
              label: 'Abrir Solicitação de Novo Processo',
              action: () => {
                onClose();
                triggerNovoProcesso();
              },
            };
          }
        } else {
          resposta = `Olá Tatiane! Como Administradora da Qualidade, você possui alçada corporativa irrestrita para cadastrar, editar, auditar ou revogar qualquer processo ou norma do Grupo Saritur em todas as filiais.`;
          badge = 'Permitido';
          if (triggerNovoProcesso) {
            actionButton = {
              label: 'Cadastrar Novo Procedimento na Lista Mestra',
              action: () => {
                onClose();
                triggerNovoProcesso();
              },
            };
          }
        }
      } else if (
        pLower.includes('financeir') ||
        pLower.includes('diretoria') ||
        pLower.includes('salário') ||
        pLower.includes('suprimentos') ||
        pLower.includes('almoxarifado') ||
        pLower.includes('book almoxarifado') ||
        pLower.includes('tráfego') ||
        pLower.includes('manutenção')
      ) {
        if (currentUser.role === 'colaborador') {
          const isMecanico = currentUser.cargo.toLowerCase().includes('mecân');
          const isMotorista = currentUser.cargo.toLowerCase().includes('motor');
          const isPista = currentUser.cargo.toLowerCase().includes('frent');

          const tentaFinanceiro = pLower.includes('financeir') || pLower.includes('diretoria');
          const tentaAlmoxarifado =
            pLower.includes('almoxarifado') && !currentUser.setor.toLowerCase().includes('almox');
          const tentaTrafego = pLower.includes('tráfego') && isMecanico;
          const tentaManutencao = pLower.includes('manutenção') && (isMotorista || isPista);

          if (tentaFinanceiro || tentaAlmoxarifado || tentaTrafego || tentaManutencao) {
            resposta = `Acesso Restrito (ISO 9001 - Cláusula 7.5.3): A Matriz de Cargos e Competências não prevê essa liberação para o perfil logado no momento (${currentUser.cargo} - ${currentUser.setor}).

Em atendimento ao requisito 7.5.3 da norma (Controle de Informação Documentada contra perda de confidencialidade e uso impróprio), os documentos operacionais desta área estão restritos aos colaboradores habilitados da respectiva função.

Se você precisar deste conteúdo para uma tarefa oficial, solicite autorização formal ao seu gestor direto (${currentUser.supervisorImediato?.nome || 'Gestor da Garagem'}).`;
            badge = 'ISO 7.5.3';
          } else {
            resposta = `Documento Liberado: O procedimento solicitado possui aderência validada com seu cargo (${currentUser.cargo}) e está disponível na sessão de Procedimentos Padrões do portal.`;
            badge = 'Permitido';
          }
        } else {
          resposta = `Acesso Liberado: Como ${currentUser.cargo}, você possui credencial liberada para consulta das informações documentadas do Grupo Saritur.`;
          badge = 'Permitido';
        }
      } else if (
        pLower.includes('risco') ||
        pLower.includes('matriz de risco') ||
        pLower.includes('asana')
      ) {
        if (currentUser.role === 'colaborador') {
          const riscosUnidade = riscos.filter((r) =>
            r.unidade.toLowerCase().includes(currentUser.unidade.toLowerCase())
          );
          resposta = `Na Unidade ${currentUser.unidade}, temos ${riscosUnidade.length} riscos mapeados aplicáveis à sua rotina operacional.
Como colaborador, você tem acesso consultivo aos planos preventivos da sua própria unidade para garantir a segurança da operação e evitar desvios de processo.`;
          badge = 'RBAC';
        } else if (currentUser.role === 'gestor') {
          const riscosUnidade = riscos.filter((r) =>
            r.unidade.toLowerCase().includes(currentUser.unidade.toLowerCase())
          );
          resposta = `Conforme o RBAC do Portal SGQ, como Liderança da Unidade ${currentUser.unidade}, você está habilitado a tratar e validar os ${riscosUnidade.length} riscos alocados exclusivamente na sua filial.

Você não possui alçada para alterar tratativas de outras garagens, garantindo a integridade dos planos de ação de cada gestor local.`;
          badge = 'RBAC';
        } else {
          resposta = `Como Administradora da Qualidade, você possui visão consolidada dos ${riscos.length} riscos cadastrados em todas as garagens do Grupo Saritur (Duval de Barros, São Marcos, Timóteo, Lagoa Santa e ADM Central), com permissão para auditar tratativas e disparar notificações preventivas.`;
          badge = 'Permitido';
        }
      } else if (
        pLower.includes('informativo') ||
        pLower.includes('comunicado') ||
        pLower.includes('aviso')
      ) {
        resposta = `Os Informativos Oficiais do SGQ possuem distribuição universal no Grupo Saritur e podem ser acessados livremente por todos os perfis (Colaboradores, Lideranças e Gestão da Qualidade). Todos estão convidados a ler os comunicados vigentes na aba de Informativos.`;
        badge = 'Permitido';
      } else if (
        pLower.includes('posso acessar') ||
        pLower.includes('meus procedimentos') ||
        pLower.includes('minha função')
      ) {
        if (currentUser.role === 'colaborador') {
          const permitidos = currentUser.procedimentosLiberados || [];
          resposta = `Conforme a Matriz de Cargos e Competências cadastrada no ERP para sua função (${currentUser.cargo} - Setor ${currentUser.setor}):

Seus procedimentos e treinamentos liberados são:
${permitidos.map((p) => `• ${p}`).join('\n')}

Qualquer documento fora deste escopo tem acesso restrito em conformidade com a ISO 9001 (Cláusula 7.5.3).`;
          badge = 'ISO 7.5.3';
        } else {
          resposta = `Seu perfil (${currentUser.cargo}) possui credenciamento para navegar em todos os procedimentos vigentes e matrizes de conformidade do grupo.`;
          badge = 'Permitido';
        }
      } else {
        resposta = `Recebido, ${currentUser.nome}. Como Agente SGQ integrado, atuo validando continuamente o perfil autenticado (CPF: ${currentUser.cpf} / Chapa: ${currentUser.matricula}) para garantir o cumprimento das normas ISO 9001:2015.

Você pode me consultar sobre:
• Procedimentos autorizados para sua função
• Solicitação de novos processos ou melhorias
• Riscos operacionais mapeados para sua Unidade (${currentUser.unidade})
• Informativos e diretrizes da Qualidade`;
      }

      const respostaAssistant: Message = {
        id: `assistant-${Date.now()}`,
        sender: 'assistant',
        text: resposta,
        timestamp: new Date().toLocaleTimeString('pt-BR', {
          hour: '2-digit',
          minute: '2-digit',
        }),
        badge,
        actionButton,
      };

      setMessages((prev) => [...prev, respostaAssistant]);
    }, 350);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#1F1A14]/50 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl border border-[#E7E5E0] shadow-2xl max-w-2xl w-full flex flex-col h-[640px] max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="bg-[#4E3205] p-5 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#F37137] flex items-center justify-center text-white">
              <Bot className="w-5 h-5" strokeWidth={1.75} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-sm sm:text-base tracking-tight">
                  Assistente SGQ ISO 9001
                </h3>
                <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-[#F6D317] text-[#4E3205]">
                  Agente Integrado
                </span>
              </div>
              <p className="text-xs text-white/75">
                Auditoria de Acesso RBAC & Cláusula 7.5.3 em Tempo Real
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white/80 hover:text-white transition"
          >
            <X className="w-5 h-5" strokeWidth={1.75} />
          </button>
        </div>

        {/* Barra de Status */}
        <div className="bg-[#FAF8F5] border-b border-[#E7E5E0] px-5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs shrink-0">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="font-semibold text-[#4E3205]">{currentUser.nome}</span>
            <span className="text-[#7A746B]">({currentUser.cargo})</span>
          </div>
          <div className="flex items-center gap-3 text-[11px] text-[#6B655D] tabular-nums">
            <span>
              CPF: <strong className="text-[#4E3205]">{currentUser.cpf}</strong>
            </span>
            <span>
              Chapa: <strong className="text-[#4E3205]">{currentUser.matricula}</strong>
            </span>
            <span className="font-semibold px-2 py-0.5 rounded-full bg-[#FFF5F0] text-[#C2410C] border border-[#F37137]/20">
              {currentUser.role === 'qualidade'
                ? 'Admin SGQ'
                : currentUser.role === 'gestor'
                ? 'Liderança'
                : 'Colaborador'}
            </span>
          </div>
        </div>

        {/* Mensagens */}
        <div className="flex-1 p-5 overflow-y-auto space-y-3 bg-[#F8F8F7]">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl p-4 text-xs shadow-xs ${
                  msg.sender === 'user'
                    ? 'bg-[#4E3205] text-white rounded-br-sm'
                    : 'bg-white text-[#1F1A14] border border-[#E7E5E0] rounded-bl-sm'
                }`}
              >
                {msg.badge && (
                  <div className="mb-2">
                    <span
                      className={`inline-flex items-center gap-1 text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                        msg.badge === 'ISO 7.5.3' || msg.badge === 'Negado'
                          ? 'bg-red-50 text-red-700 border border-red-200'
                          : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      }`}
                    >
                      {msg.badge === 'ISO 7.5.3' && <Lock className="w-3 h-3" strokeWidth={1.75} />}
                      {msg.badge === 'Negado' && <ShieldAlert className="w-3 h-3" strokeWidth={1.75} />}
                      {msg.badge === 'Permitido' && <CheckCircle2 className="w-3 h-3" strokeWidth={1.75} />}
                      {msg.badge}
                    </span>
                  </div>
                )}

                <p className="whitespace-pre-line leading-relaxed">{msg.text}</p>

                {msg.actionButton && (
                  <div className="mt-3 pt-2.5 border-t border-[#E7E5E0]">
                    <button
                      onClick={msg.actionButton.action}
                      className="px-3.5 py-2 rounded-xl bg-[#F37137] hover:bg-[#E05E25] text-white font-semibold text-xs flex items-center gap-1.5 transition shadow-xs"
                    >
                      <span>{msg.actionButton.label}</span>
                      <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                    </button>
                  </div>
                )}
              </div>
              <span className="text-[10px] text-[#8E887E] mt-1 px-1 tabular-nums">
                {msg.timestamp}
              </span>
            </div>
          ))}
        </div>

        {/* Sugestões */}
        <div className="px-4 py-2.5 bg-[#FAF8F5] border-t border-[#E7E5E0] flex items-center gap-2 overflow-x-auto text-[11px] shrink-0">
          <span className="text-[#7A746B] font-semibold whitespace-nowrap">Sugestões:</span>
          {currentUser.role === 'colaborador' ? (
            <>
              <button
                type="button"
                onClick={() => handleEnviarMensagem('Gostaria de criar um novo processo')}
                className="px-3 py-1 rounded-full bg-white border border-[#E7E5E0] text-[#4E3205] hover:border-[#F37137] hover:text-[#F37137] transition whitespace-nowrap"
              >
                Solicitar novo processo
              </button>
              <button
                type="button"
                onClick={() => handleEnviarMensagem('Posso acessar o processo financeiro?')}
                className="px-3 py-1 rounded-full bg-white border border-[#E7E5E0] text-[#4E3205] hover:border-[#F37137] hover:text-[#F37137] transition whitespace-nowrap"
              >
                Consultar processo financeiro
              </button>
              <button
                type="button"
                onClick={() => handleEnviarMensagem('Quais procedimentos posso acessar?')}
                className="px-3 py-1 rounded-full bg-white border border-[#E7E5E0] text-[#4E3205] hover:border-[#F37137] hover:text-[#F37137] transition whitespace-nowrap"
              >
                Minha Matriz de Procedimentos
              </button>
              <button
                type="button"
                onClick={() => handleEnviarMensagem('Quais os riscos da minha unidade?')}
                className="px-3 py-1 rounded-full bg-white border border-[#E7E5E0] text-[#4E3205] hover:border-[#F37137] hover:text-[#F37137] transition whitespace-nowrap"
              >
                Riscos da Unidade {currentUser.unidade}
              </button>
            </>
          ) : currentUser.role === 'gestor' ? (
            <>
              <button
                type="button"
                onClick={() =>
                  handleEnviarMensagem('Quero criar um novo processo para a minha unidade')
                }
                className="px-3 py-1 rounded-full bg-white border border-[#E7E5E0] text-[#4E3205] hover:border-[#F37137] hover:text-[#F37137] transition whitespace-nowrap"
              >
                Criar novo processo
              </button>
              <button
                type="button"
                onClick={() => handleEnviarMensagem('Como tratar os riscos da minha unidade?')}
                className="px-3 py-1 rounded-full bg-white border border-[#E7E5E0] text-[#4E3205] hover:border-[#F37137] hover:text-[#F37137] transition whitespace-nowrap"
              >
                Tratar riscos ({currentUser.unidade})
              </button>
              <button
                type="button"
                onClick={() => handleEnviarMensagem('Ver informativos vigentes')}
                className="px-3 py-1 rounded-full bg-white border border-[#E7E5E0] text-[#4E3205] hover:border-[#F37137] hover:text-[#F37137] transition whitespace-nowrap"
              >
                Informativos vigentes
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => handleEnviarMensagem('Auditar processos e riscos do sistema')}
                className="px-3 py-1 rounded-full bg-white border border-[#E7E5E0] text-[#4E3205] hover:border-[#F37137] hover:text-[#F37137] transition whitespace-nowrap"
              >
                Auditar processos e riscos
              </button>
              <button
                type="button"
                onClick={() => handleEnviarMensagem('Cadastrar novo procedimento corporativo')}
                className="px-3 py-1 rounded-full bg-white border border-[#E7E5E0] text-[#4E3205] hover:border-[#F37137] hover:text-[#F37137] transition whitespace-nowrap"
              >
                Cadastrar procedimento
              </button>
              <button
                type="button"
                onClick={() => handleEnviarMensagem('Verificar conformidade ISO 7.5.3')}
                className="px-3 py-1 rounded-full bg-white border border-[#E7E5E0] text-[#4E3205] hover:border-[#F37137] hover:text-[#F37137] transition whitespace-nowrap"
              >
                Status da Cláusula 7.5.3
              </button>
            </>
          )}
        </div>

        {/* Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleEnviarMensagem();
          }}
          className="p-3.5 bg-white border-t border-[#E7E5E0] flex items-center gap-2 shrink-0"
        >
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={`Pergunte ao Agente SGQ (${currentUser.cargo})...`}
            className="flex-1 bg-[#FAF8F5] border border-[#E7E5E0] rounded-xl px-4 py-2.5 text-xs text-[#1F1A14] focus:bg-white focus:ring-2 focus:ring-[#F37137]/30 focus:border-[#F37137] focus:outline-none transition"
          />
          <button
            type="submit"
            disabled={!inputText.trim()}
            className="p-2.5 rounded-xl bg-[#F37137] hover:bg-[#E05E25] text-white transition disabled:opacity-40 shadow-xs"
          >
            <Send className="w-4 h-4" strokeWidth={1.75} />
          </button>
        </form>
      </div>
    </div>
  );
};
