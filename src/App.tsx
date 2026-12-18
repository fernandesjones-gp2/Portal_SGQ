import React, { useState, useMemo } from 'react';
import {
  NavSection,
  UserProfile,
  ProcedimentoItem,
  FormularioItem,
  RiscoItem,
  CalibracaoItem,
  ColaboradorTreinamentoAudit,
  InformativoItem,
  SolicitacaoRevisaoProcedimento,
  SolicitacaoFormulario,
  SolicitacaoInformativo,
  StatusRisco,
  ResultadoProvaTreinamento,
} from './types';
import {
  currentUser as defaultUser,
  availableUsers,
  initialProcedimentos,
  initialFormularios,
  initialRiscos,
  initialCalibracoes,
  initialInformativos,
  initialSolicitacoesProcedimentos,
  initialSolicitacoesFormularios,
  sariturUnidades,
} from './data/mockData';
import { initialColaboradoresAudit } from './data/treinamentosAuditDataset';
import { initialResultadosProvas } from './data/provasDataset';

import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { DashboardOverview } from './components/DashboardOverview';
import { ProcedimentosSection } from './components/ProcedimentosSection';
import { FormulariosSection } from './components/FormulariosSection';
import { RiscosSection } from './components/RiscosSection';
import { CalibracaoSection } from './components/CalibracaoSection';
import { MatrizCompetenciasSection } from './components/MatrizCompetenciasSection';
import { TreinamentosSection } from './components/TreinamentosSection';
import { InformativosSection } from './components/InformativosSection';
import { CentralValidacoesSection } from './components/CentralValidacoesSection';
import { EmailSimuladorModal, EmailData } from './components/EmailSimuladorModal';
import { NotificationsDrawer, NotificationItem } from './components/NotificationsDrawer';
import { LoginModal } from './components/LoginModal';
import { AssistenteSgqModal } from './components/AssistenteSgqModal';
import { EspecificacaoRegrasModal } from './components/EspecificacaoRegrasModal';

export default function App() {
  // Navigation & User state
  const [activeSection, setActiveSection] = useState<NavSection>('dashboard');
  const [currentUser, setCurrentUser] = useState<UserProfile>(defaultUser);
  const [globalSearchTerm, setGlobalSearchTerm] = useState('');

  // Security & RBAC Modals
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isAssistenteModalOpen, setIsAssistenteModalOpen] = useState(false);
  const [isRegrasModalOpen, setIsRegrasModalOpen] = useState(false);

  // Data states with persistence within session
  const [procedimentos, setProcedimentos] = useState<ProcedimentoItem[]>(initialProcedimentos);
  const [formularios, setFormularios] = useState<FormularioItem[]>(initialFormularios);
  const [riscos, setRiscos] = useState<RiscoItem[]>(initialRiscos);
  const [calibracoes, setCalibracoes] = useState<CalibracaoItem[]>(initialCalibracoes);
  const [colaboradoresAudit, setColaboradoresAudit] =
    useState<ColaboradorTreinamentoAudit[]>(initialColaboradoresAudit);
  const [informativos, setInformativos] = useState<InformativoItem[]>(initialInformativos);
  const [resultadosProvas, setResultadosProvas] =
    useState<ResultadoProvaTreinamento[]>(initialResultadosProvas);

  // Solicitations / Workflows
  const [solicitacoesProcedimentos, setSolicitacoesProcedimentos] = useState<
    SolicitacaoRevisaoProcedimento[]
  >(initialSolicitacoesProcedimentos);

  const [solicitacoesFormularios, setSolicitacoesFormularios] = useState<
    SolicitacaoFormulario[]
  >(initialSolicitacoesFormularios);

  const [solicitacoesInformativos, setSolicitacoesInformativos] = useState<
    SolicitacaoInformativo[]
  >([
    {
      id: 'sol-inf-1',
      tituloSugerido: 'Campanha de Conscientização: Descarte Correto de Filtros e Óleo Usado',
      temaPrincipal: 'Sustentabilidade e Gestão de Resíduos Perigosos na Oficina',
      publicoAlvo: 'Mecânicos, Auxiliares de Garagem e Manobristas',
      canalDivulgacao: 'Mural Digital & WhatsApp',
      justificativaNecessidade:
        'Atender à auditoria ambiental da ISO 14001 e orientar o uso adequado das caixas separadoras de água e óleo.',
      conteudoPretendido:
        'Instruções sobre o correto armazenamento dos filtros de óleo diesel e uso de tambores homologados.',
      solicitanteNome: 'Marcos Vinícius Barbosa',
      solicitanteEmail: 'marcos.vinicius@saritur.com.br',
      solicitanteSetor: 'Manutenção',
      dataSolicitacao: '2026-03-01 14:20',
      status: 'Em Análise',
    },
  ]);

  // Toast notification feedback
  const [toastMessage, setToastMessage] = useState<{
    text: string;
    type: 'success' | 'info' | 'warning';
  } | null>(null);

  const showToast = (text: string, type: 'success' | 'info' | 'warning' = 'success') => {
    setToastMessage({ text, type });
    setTimeout(() => {
      setToastMessage(null);
    }, 4500);
  };

  // Email simulation modal state
  const [emailModalData, setEmailModalData] = useState<EmailData | null>(null);
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);

  // Notification Bell Drawer state
  const [isNotificationsDrawerOpen, setIsNotificationsDrawerOpen] = useState(false);

  // Date calculation
  const hoje = new Date().toISOString().split('T')[0];

  // Derived counts for the Notification Bell ("Sininho")
  const riscosVencidos = useMemo(() => {
    return riscos.filter(
      (r) => r.status === 'Vencido' || (r.dataLimite < hoje && r.status !== 'Controlado')
    );
  }, [riscos, hoje]);

  const calibracoesVencidas = useMemo(() => {
    return calibracoes.filter((c) => c.status === 'Vencido' || c.dataVencimento < hoje);
  }, [calibracoes, hoje]);

  const solicitacoesProcPendentes = useMemo(() => {
    return solicitacoesProcedimentos.filter(
      (s) => s.status === 'Pendente' || s.status === 'Pendente Validação'
    );
  }, [solicitacoesProcedimentos]);

  const solicitacoesFormPendentes = useMemo(() => {
    return solicitacoesFormularios.filter((s) => s.status === 'Pendente Validação');
  }, [solicitacoesFormularios]);

  const solicitacoesInfPendentes = useMemo(() => {
    return solicitacoesInformativos.filter((s) => s.status === 'Em Análise');
  }, [solicitacoesInformativos]);

  const treinamentosPendentesCount = useMemo(() => {
    return colaboradoresAudit.filter((c) => c.statusConformidade !== 'Conforme').length;
  }, [colaboradoresAudit]);

  const overallHealthPercentage = useMemo(() => {
    const totalProcedimentos = procedimentos.length;
    const vigentesProcedimentos = procedimentos.filter((p) => p.status === 'Vigente').length;
    const totalFormularios = formularios.length;
    const vigentesFormularios = formularios.filter((f) => f.status === 'Vigente').length;
    const totalRiscos = riscos.length;
    const conformesRiscos = riscos.filter(
      (r) => r.status === 'Controlado' || (r.status !== 'Vencido' && r.dataLimite >= hoje)
    ).length;
    const totalCalibracoes = calibracoes.length;
    const conformesCalibracoes = calibracoes.filter(
      (c) => c.status === 'Válido' && c.dataVencimento >= hoje
    ).length;
    const totalTreinamentos = colaboradoresAudit.length;
    const conformesTreinamentos = colaboradoresAudit.filter(
      (c) => c.statusConformidade === 'Conforme'
    ).length;

    const totalItems =
      totalProcedimentos + totalFormularios + totalRiscos + totalCalibracoes + totalTreinamentos;
    const totalConformes =
      vigentesProcedimentos +
      vigentesFormularios +
      conformesRiscos +
      conformesCalibracoes +
      conformesTreinamentos;

    return totalItems > 0 ? Math.round((totalConformes / totalItems) * 100) : 86;
  }, [procedimentos, formularios, riscos, calibracoes, colaboradoresAudit, hoje]);

  const saudeDocumentalPercentage = useMemo(() => {
    const totalDocs = procedimentos.length + formularios.length;
    const vigentesDocs =
      procedimentos.filter((p) => p.status === 'Vigente').length +
      formularios.filter((f) => f.status === 'Vigente').length;
    return totalDocs > 0 ? Math.round((vigentesDocs / totalDocs) * 100) : 88;
  }, [procedimentos, formularios]);

  const totalSininhoPendencias =
    solicitacoesProcPendentes.length +
    solicitacoesFormPendentes.length +
    solicitacoesInfPendentes.length +
    riscosVencidos.length +
    calibracoesVencidas.length;

  // List of notification items for the bell drawer
  const notificationList: NotificationItem[] = useMemo(() => {
    const list: NotificationItem[] = [];

    // Procedimentos
    solicitacoesProcPendentes.forEach((p) => {
      list.push({
        id: `notif-proc-${p.id}`,
        titulo: `Revisão Solicitada: ${p.codigoProcedimento}`,
        descricao: `${p.solicitanteNome} (${p.solicitanteSetor}) solicitou revisão por: ${p.motivo.replace('_', ' ')}.`,
        tipo: 'procedimento',
        data: p.dataSolicitacao,
        linkSection: 'procedimentos',
        urgencia: 'alta',
      });
    });

    // Formulários
    solicitacoesFormPendentes.forEach((f) => {
      list.push({
        id: `notif-form-${f.id}`,
        titulo: `Alteração de Formulário: ${f.codigoFormulario}`,
        descricao: `${f.solicitanteNome} solicitou ${f.tipoAcao === 'Alteracao' ? 'alteração de campos' : 'exclusão por digitalização'}.`,
        tipo: 'formulario',
        data: f.dataSolicitacao,
        linkSection: 'formularios',
        urgencia: 'media',
      });
    });

    // Riscos Vencidos
    riscosVencidos.forEach((r) => {
      list.push({
        id: `notif-rsk-${r.id}`,
        titulo: `Plano de Ação Vencido: ${r.codigo} (${r.unidade})`,
        descricao: `Responsável: ${r.responsavelAcao}. Ação Asana pendente desde ${r.dataLimite}.`,
        tipo: 'risco_vencido',
        data: r.dataLimite,
        linkSection: 'riscos',
        urgencia: 'alta',
      });
    });

    // Calibrações Vencidas
    calibracoesVencidas.forEach((c) => {
      list.push({
        id: `notif-cal-${c.id}`,
        titulo: `Calibração Vencida: ${c.tagEquipamento} (${c.unidade})`,
        descricao: `${c.nomeEquipamento} com certificado expirado em ${c.dataVencimento}.`,
        tipo: 'calibracao_vencida',
        data: c.dataVencimento,
        linkSection: 'calibracao',
        urgencia: 'alta',
      });
    });

    // Informativos
    solicitacoesInfPendentes.forEach((inf) => {
      list.push({
        id: `notif-inf-${inf.id}`,
        titulo: `Solicitação de Informativo: ${inf.tituloSugerido.slice(0, 30)}...`,
        descricao: `Solicitado por ${inf.solicitanteNome} para o público: ${inf.publicoAlvo}.`,
        tipo: 'informativo',
        data: inf.dataSolicitacao,
        linkSection: 'informativos',
        urgencia: 'media',
      });
    });

    return list;
  }, [
    solicitacoesProcPendentes,
    solicitacoesFormPendentes,
    riscosVencidos,
    calibracoesVencidas,
    solicitacoesInfPendentes,
  ]);

  // Procedimentos Handlers
  const handleAddSolicitacaoProcedimento = (sol: SolicitacaoRevisaoProcedimento) => {
    setSolicitacoesProcedimentos((prev) => [sol, ...prev]);
    showToast(`Solicitação de revisão para ${sol.codigoProcedimento} enviada para a Qualidade!`, 'success');
  };

  const handleUpdateSolicitacaoProcedimentoStatus = (
    solicitacaoId: string,
    status: SolicitacaoRevisaoProcedimento['status'],
    parecer?: string
  ) => {
    setSolicitacoesProcedimentos((prev) =>
      prev.map((s) =>
        s.id === solicitacaoId
          ? {
              ...s,
              status,
              parecerQualidade: parecer || s.parecerQualidade,
              dataAnalise: new Date().toLocaleDateString('pt-BR'),
              analisadoPor: currentUser.nome,
            }
          : s
      )
    );
    showToast(`Status da revisão atualizado para "${status}".`, 'info');
  };

  // Formulários Handlers
  const handleAddSolicitacaoFormulario = (sol: SolicitacaoFormulario) => {
    setSolicitacoesFormularios((prev) => [sol, ...prev]);
    showToast(`Solicitação para o formulário ${sol.codigoFormulario} enviada para a Qualidade!`, 'success');
  };

  const handleUpdateSolicitacaoFormularioStatus = (
    solicitacaoId: string,
    status: SolicitacaoFormulario['status'],
    parecer?: string
  ) => {
    setSolicitacoesFormularios((prev) =>
      prev.map((s) =>
        s.id === solicitacaoId
          ? {
              ...s,
              status,
              parecerQualidade: parecer || s.parecerQualidade,
              dataAnalise: new Date().toLocaleDateString('pt-BR'),
            }
          : s
      )
    );
    showToast(`Solicitação de formulário atualizada para "${status}".`, 'info');
  };

  // Informativos Handlers
  const handleAddSolicitacaoInformativo = (sol: SolicitacaoInformativo) => {
    setSolicitacoesInformativos((prev) => [sol, ...prev]);
    showToast('Proposta de informativo submetida com sucesso para validação do SGQ!', 'success');
  };

  const handleUpdateSolicitacaoInformativoStatus = (
    solicitacaoId: string,
    status: SolicitacaoInformativo['status'],
    parecer?: string
  ) => {
    setSolicitacoesInformativos((prev) =>
      prev.map((s) =>
        s.id === solicitacaoId
          ? {
              ...s,
              status,
              parecerQualidade: parecer || s.parecerQualidade,
              dataAnalise: new Date().toLocaleDateString('pt-BR'),
            }
          : s
      )
    );
    showToast(`Status do informativo atualizado para "${status}".`, 'info');
  };

  // Riscos Handlers
  const handleSendEmailAlertRisco = (risco: RiscoItem) => {
    setEmailModalData({
      destinatarioNome: risco.responsavelAcao,
      destinatarioEmail: risco.emailResponsavel,
      assunto: `[SGQ SARITUR - URGENTE] Plano de Ação Vencido: ${risco.codigo} - ${risco.processo}`,
      tipo: 'risco_vencido',
      corpoHtml: `
        <p>Prezado(a) <strong>${risco.responsavelAcao}</strong>,</p>
        <p>Identificamos no Portal SGQ que o plano de ação relativo ao risco <strong>${risco.codigo}</strong> (${risco.processo} - Unidade ${risco.unidade}) encontra-se com o prazo de execução <strong>VENCIDO desde ${risco.dataLimite}</strong>.</p>
        <p><strong>Descrição do Risco:</strong> ${risco.descricaoRisco}</p>
        <p><strong>Plano de Ação:</strong> ${risco.planoAcaoDescricao || 'Definido na tarefa Asana'}</p>
        <p>Solicitamos a imediata atualização do status na tarefa da Asana (<a href="${risco.linkAsana || '#'}" target="_blank">${risco.idAsana || 'Asana Link'}</a>) e envio de evidências para o setor de Gestão da Qualidade.</p>
        <p>Atenciosamente,<br><strong>Tatiane Vilanova</strong><br>Analista de Gestão da Qualidade - Grupo Saritur</p>
      `,
    });
    setIsEmailModalOpen(true);
  };

  const handleUpdateRiscoStatus = (riscoId: string, novoStatus: StatusRisco) => {
    setRiscos((prev) =>
      prev.map((r) => (r.id === riscoId ? { ...r, status: novoStatus } : r))
    );
    showToast(`Status do risco alterado para "${novoStatus}".`, 'info');
  };

  const handleAddRisco = (novoRisco: RiscoItem) => {
    setRiscos((prev) => [novoRisco, ...prev]);
    showToast(`Novo diagnóstico de risco [${novoRisco.codigo}] cadastrado com sucesso!`, 'success');
  };

  const handleUpdateFullRisco = (riscoAtualizado: RiscoItem) => {
    setRiscos((prev) =>
      prev.map((r) => (r.id === riscoAtualizado.id ? riscoAtualizado : r))
    );
    showToast(`Tratativa e Plano Asana de [${riscoAtualizado.codigo}] atualizados!`, 'success');
  };

  // Calibração Handlers
  const handleSendEmailAlertCalibracao = (item: CalibracaoItem) => {
    setEmailModalData({
      destinatarioNome: item.responsavel,
      destinatarioEmail: item.emailResponsavel,
      assunto: `[SGQ SARITUR - CALIBRAÇÃO] Alerta de Instrumento Vencido: ${item.tagEquipamento} (${item.nomeEquipamento})`,
      tipo: 'calibracao_vencida',
      corpoHtml: `
        <p>Prezado(a) <strong>${item.responsavel}</strong>,</p>
        <p>Informamos que o instrumento <strong>${item.nomeEquipamento}</strong> (TAG: <strong>${item.tagEquipamento}</strong> / Nº Série: ${item.numeroSerie}), alocado no setor <strong>${item.setor} - Unidade ${item.unidade}</strong>, encontra-se com o <strong>certificado de calibração RBC VENCIDO em ${item.dataVencimento}</strong>.</p>
        <p><strong>Último Certificado:</strong> ${item.numeroCertificado} (${item.laboratorioCalibrador})</p>
        <p><strong>O.S. de Envio:</strong> ${item.numeroOS}</p>
        <p>Favor segregar o instrumento para impedir o uso até a conclusão da nova calibração com emissão do laudo RBC homologado.</p>
        <p>Atenciosamente,<br><strong>Gestão da Qualidade & Metrologia</strong><br>Grupo Saritur</p>
      `,
    });
    setIsEmailModalOpen(true);
  };

  const handleAddCalibracao = (item: CalibracaoItem) => {
    setCalibracoes((prev) => [item, ...prev]);
    showToast(`Instrumento ${item.tagEquipamento} cadastrado com sucesso!`, 'success');
  };

  // Treinamentos Handlers
  const handleDispararCobrancaTreinamentos = (
    unidade: string,
    pendentes: ColaboradorTreinamentoAudit[]
  ) => {
    const listaHtml = pendentes
      .slice(0, 6)
      .map(
        (p) =>
          `<li><strong>${p.nome}</strong> (Matrícula: ${p.matricula} - ${p.cargo}): ${p.treinamentosObrigatorios
            .filter((t) => t.status === 'Pendente')
            .map((t) => t.nomeTreinamento)
            .join(', ')}</li>`
      )
      .join('');

    setEmailModalData({
      destinatarioNome: `Gestores da Unidade ${unidade}`,
      destinatarioEmail: `gestores.${unidade.toLowerCase().replace(/[^a-z0-9]/g, '')}@saritur.com.br`,
      assunto: `[SGQ SARITUR] Auditoria Semanal de Treinamentos - Pendências Unidade ${unidade}`,
      tipo: 'cobranca_treinamento',
      corpoHtml: `
        <p>Prezados Gestores da Unidade <strong>${unidade}</strong>,</p>
        <p>Na auditoria semanal de conformidade com a <strong>Matriz de Competências</strong> realizada pela Gestão da Qualidade, foram identificadas <strong>${pendentes.length} pendências</strong> de treinamentos obrigatórios de integração e NRs para novos colaboradores admitidos.</p>
        <p><strong>Exemplos de colaboradores pendentes:</strong></p>
        <ul>${listaHtml}</ul>
        ${pendentes.length > 6 ? `<p><em>E mais ${pendentes.length - 6} colaboradores. Consulte a lista completa no Portal SGQ.</em></p>` : ''}
        <p>Solicitamos a regularização dos cursos e entrega dos certificados para liberação das escalas.</p>
        <p>Atenciosamente,<br><strong>Tatiane Vilanova</strong><br>Analista de Gestão da Qualidade - Grupo Saritur</p>
      `,
    });
    setIsEmailModalOpen(true);
  };

  // Central de Validações Quick Approvals
  const handleApproveProcedimentoFromCentral = (id: string, parecer?: string) => {
    handleUpdateSolicitacaoProcedimentoStatus(id, 'Aprovado para Assinatura', parecer);
  };

  const handleRejectProcedimentoFromCentral = (id: string, parecer?: string) => {
    handleUpdateSolicitacaoProcedimentoStatus(id, 'Reprovado', parecer);
  };

  const handleApproveFormularioFromCentral = (id: string, parecer?: string) => {
    handleUpdateSolicitacaoFormularioStatus(id, 'Aprovado', parecer);
  };

  const handleRejectFormularioFromCentral = (id: string, parecer?: string) => {
    handleUpdateSolicitacaoFormularioStatus(id, 'Reprovado', parecer);
  };

  const handleApproveInformativoFromCentral = (id: string, parecer?: string) => {
    handleUpdateSolicitacaoInformativoStatus(id, 'Aprovado', parecer);
  };

  const handleRejectInformativoFromCentral = (id: string, parecer?: string) => {
    handleUpdateSolicitacaoInformativoStatus(id, 'Reprovado', parecer);
  };

  const handleConfirmSendEmail = () => {
    setIsEmailModalOpen(false);
    showToast(`E-mail enviado com sucesso para ${emailModalData?.destinatarioEmail}!`, 'success');
  };

  // Conclusão de Prova de Eficácia (ISO 9001 - Cláusula 7.2 & 7.3)
  const handleConcluirProvaTreinamento = (resultado: ResultadoProvaTreinamento) => {
    // 1. Armazena na lista de resultados
    setResultadosProvas((prev) => [resultado, ...prev]);

    // 2. Dá baixa na pendência do colaborador na matriz de auditoria
    setColaboradoresAudit((prev) => {
      return prev.map((c) => {
        const isMatch =
          c.matricula === resultado.colaboradorMatricula ||
          c.nome.toLowerCase() === resultado.colaboradorNome.toLowerCase();

        if (!isMatch) return c;

        const updatedTreinamentos = c.treinamentosObrigatorios.map((t) => {
          const isSame =
            t.nomeTreinamento.toLowerCase().includes(resultado.procedimentoCodigo.toLowerCase()) ||
            t.nomeTreinamento.toLowerCase().includes(resultado.treinamentoNome.toLowerCase()) ||
            resultado.treinamentoNome.toLowerCase().includes(t.nomeTreinamento.toLowerCase());

          if (isSame) {
            return {
              ...t,
              status: 'Realizado' as const,
              dataConclusao: new Date().toLocaleDateString('pt-BR'),
            };
          }
          return t;
        });

        const temPendente = updatedTreinamentos.some(
          (t) => t.status === 'Pendente' || t.status === 'Vencido'
        );

        return {
          ...c,
          treinamentosObrigatorios: updatedTreinamentos,
          statusConformidade: temPendente ? ('Pendente' as const) : ('Conforme' as const),
        };
      });
    });

    showToast(
      `Prova técnica aprovada (${resultado.notaPercentual}%)! Pendência baixada no SGQ e resultado encaminhado para ${resultado.gestorImediatoNome}.`,
      'success'
    );
  };

  // Visto / Confere da Liderança
  const handleDarConfereGestor = (resultadoId: string, observacao: string) => {
    setResultadosProvas((prev) =>
      prev.map((r) => {
        if (r.id === resultadoId) {
          return {
            ...r,
            vistoGestor: {
              gestorNome: currentUser.nome,
              dataVisto: `${new Date().toLocaleDateString('pt-BR')} ${new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}`,
              observacao,
              homologado: true,
            },
          };
        }
        return r;
      })
    );
    showToast('Confere da liderança registrado com sucesso na base de auditoria ISO 9001!', 'success');
  };

  return (
    <div className="min-h-screen bg-[#F8F8F7] flex flex-col font-sans text-[#1F1A14]">
      {/* Toast Feedback */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 animate-in slide-in-from-bottom duration-200">
          <div
            className={`px-4 py-3 rounded-2xl shadow-[0_12px_32px_-8px_rgba(78,50,5,0.28)] border text-xs font-medium flex items-center gap-2.5 text-white ${
              toastMessage.type === 'success'
                ? 'bg-[#4E3205] border-[#F37137]/40'
                : toastMessage.type === 'warning'
                ? 'bg-[#7A350F] border-[#F6D317]/50'
                : 'bg-[#2C241B] border-white/15'
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full shrink-0 ${
                toastMessage.type === 'success'
                  ? 'bg-[#F37137]'
                  : 'bg-[#F6D317]'
              }`}
            />
            {toastMessage.text}
          </div>
        </div>
      )}

      {/* Navbar Superior */}
      <Navbar
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        currentUser={currentUser}
        setCurrentUser={setCurrentUser}
        availableUsers={availableUsers}
        pendingCount={totalSininhoPendencias}
        onOpenNotifications={() => setIsNotificationsDrawerOpen(true)}
        searchTerm={globalSearchTerm}
        setSearchTerm={setGlobalSearchTerm}
        onOpenLoginModal={() => setIsLoginModalOpen(true)}
        onOpenAssistenteModal={() => setIsAssistenteModalOpen(true)}
        onOpenRegrasModal={() => setIsRegrasModalOpen(true)}
      />

      {/* Body com Sidebar + Conteúdo Principal (16:9 / 4K friendly) */}
      <div className="flex-1 flex flex-col md:flex-row max-w-[1680px] w-full mx-auto px-4 sm:px-8 lg:px-10 py-6 lg:py-8 gap-8">
        {/* Sidebar */}
        <Sidebar
          activeSection={activeSection}
          setActiveSection={setActiveSection}
          pendingCount={totalSininhoPendencias}
          expiredRisksCount={riscosVencidos.length}
          expiredCalibrationsCount={calibracoesVencidas.length}
          trainingPendingCount={treinamentosPendentesCount}
          healthPercentage={overallHealthPercentage}
          documentalHealthPercentage={saudeDocumentalPercentage}
        />

        {/* Main Content View */}
        <main className="flex-1 min-w-0">
          {activeSection === 'dashboard' && (
            <DashboardOverview
              onNavigate={setActiveSection}
              currentUser={currentUser}
              procedimentos={procedimentos}
              formularios={formularios}
              riscos={riscos}
              calibracoes={calibracoes}
              colaboradoresAudit={colaboradoresAudit}
              solicitacoesProcedimentos={solicitacoesProcedimentos}
              solicitacoesFormularios={solicitacoesFormularios}
              resultadosProvas={resultadosProvas}
              onConcluirProvaTreinamento={handleConcluirProvaTreinamento}
              onDarConfereGestor={handleDarConfereGestor}
            />
          )}

          {activeSection === 'procedimentos' && (
            <ProcedimentosSection
              procedimentos={procedimentos}
              solicitacoes={solicitacoesProcedimentos}
              onAddSolicitacao={handleAddSolicitacaoProcedimento}
              onUpdateSolicitacaoStatus={handleUpdateSolicitacaoProcedimentoStatus}
              currentUser={currentUser}
            />
          )}

          {activeSection === 'formularios' && (
            <FormulariosSection
              formularios={formularios}
              solicitacoes={solicitacoesFormularios}
              onAddSolicitacao={handleAddSolicitacaoFormulario}
              onUpdateSolicitacaoStatus={handleUpdateSolicitacaoFormularioStatus}
              currentUser={currentUser}
            />
          )}

          {activeSection === 'riscos' && (
            <RiscosSection
              riscos={riscos}
              unidades={sariturUnidades}
              onSendEmailAlert={handleSendEmailAlertRisco}
              onUpdateRiscoStatus={handleUpdateRiscoStatus}
              onAddRisco={handleAddRisco}
              onUpdateFullRisco={handleUpdateFullRisco}
              currentUser={currentUser}
            />
          )}

          {activeSection === 'calibracao' && (
            <CalibracaoSection
              calibracoes={calibracoes}
              unidades={sariturUnidades}
              onSendCalibracaoAlert={handleSendEmailAlertCalibracao}
              onAddCalibracao={handleAddCalibracao}
              currentUser={currentUser}
            />
          )}

          {activeSection === 'matriz-competencias' && (
            <MatrizCompetenciasSection
              onNavigateToTreinamentos={() => setActiveSection('treinamentos')}
            />
          )}

          {activeSection === 'treinamentos' && (
            <TreinamentosSection
              colaboradores={colaboradoresAudit}
              unidades={sariturUnidades}
              onDispararCobrancaGestores={handleDispararCobrancaTreinamentos}
              currentUser={currentUser}
            />
          )}

          {activeSection === 'informativos' && (
            <InformativosSection
              informativos={informativos}
              solicitacoes={solicitacoesInformativos}
              onAddSolicitacao={handleAddSolicitacaoInformativo}
              onUpdateSolicitacaoStatus={handleUpdateSolicitacaoInformativoStatus}
              currentUser={currentUser}
            />
          )}

          {activeSection === 'central-qualidade' && (
            <CentralValidacoesSection
              solicitacoesProcedimentos={solicitacoesProcedimentos}
              solicitacoesFormularios={solicitacoesFormularios}
              solicitacoesInformativos={solicitacoesInformativos}
              riscosVencidos={riscosVencidos}
              calibracoesVencidas={calibracoesVencidas}
              onApproveProcedimento={handleApproveProcedimentoFromCentral}
              onRejectProcedimento={handleRejectProcedimentoFromCentral}
              onApproveFormulario={handleApproveFormularioFromCentral}
              onRejectFormulario={handleRejectFormularioFromCentral}
              onApproveInformativo={handleApproveInformativoFromCentral}
              onRejectInformativo={handleRejectInformativoFromCentral}
              onDispararEmailRisco={handleSendEmailAlertRisco}
              onDispararEmailCalibracao={handleSendEmailAlertCalibracao}
              currentUser={currentUser}
            />
          )}
        </main>
      </div>

      {/* Modal Simulador de E-mail */}
      <EmailSimuladorModal
        isOpen={isEmailModalOpen}
        onClose={() => setIsEmailModalOpen(false)}
        emailData={emailModalData}
        onConfirmSend={handleConfirmSendEmail}
      />

      {/* Drawer de Notificações ("Sininho") */}
      <NotificationsDrawer
        isOpen={isNotificationsDrawerOpen}
        onClose={() => setIsNotificationsDrawerOpen(false)}
        notifications={notificationList}
        onNavigateSection={(sec) => setActiveSection(sec)}
        onClearAll={() => {
          showToast('Notificações marcadas como lidas.', 'info');
        }}
      />

      {/* Modal de Autenticação Exclusiva (CPF + Chapa via ERP / RH) */}
      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        currentUser={currentUser}
        onLoginSuccess={(user) => {
          setCurrentUser(user);
          showToast(`Autenticado com sucesso via CPF + Chapa: ${user.nome} (${user.cargo})`, 'success');
        }}
      />

      {/* Agente Assistente SGQ (Validação RBAC mental e ISO 9001 7.5.3) */}
      <AssistenteSgqModal
        isOpen={isAssistenteModalOpen}
        onClose={() => setIsAssistenteModalOpen(false)}
        currentUser={currentUser}
        procedimentos={procedimentos}
        riscos={riscos}
        onAbrirSolicitarProcesso={() => {
          setIsAssistenteModalOpen(false);
          setActiveSection('procedimentos');
        }}
      />

      {/* Modal de Especificação das Regras do Sistema (TI / Plataforma) */}
      <EspecificacaoRegrasModal
        isOpen={isRegrasModalOpen}
        onClose={() => setIsRegrasModalOpen(false)}
      />
    </div>
  );
}
