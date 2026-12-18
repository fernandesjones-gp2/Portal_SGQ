import React, { useState } from 'react';
import {
  Bell,
  CheckCircle2,
  XCircle,
  BookOpen,
  ClipboardList,
  Megaphone,
  ShieldAlert,
  SlidersHorizontal,
  Mail,
  AlertCircle,
} from 'lucide-react';
import {
  SolicitacaoRevisaoProcedimento,
  SolicitacaoFormulario,
  SolicitacaoInformativo,
  RiscoItem,
  CalibracaoItem,
  UserProfile,
} from '../types';

interface CentralValidacoesSectionProps {
  solicitacoesProcedimentos: SolicitacaoRevisaoProcedimento[];
  solicitacoesFormularios: SolicitacaoFormulario[];
  solicitacoesInformativos: SolicitacaoInformativo[];
  riscosVencidos: RiscoItem[];
  calibracoesVencidas: CalibracaoItem[];
  onApproveProcedimento: (id: string, parecer?: string) => void;
  onRejectProcedimento: (id: string, parecer?: string) => void;
  onApproveFormulario: (id: string, parecer?: string) => void;
  onRejectFormulario: (id: string, parecer?: string) => void;
  onApproveInformativo: (id: string, parecer?: string) => void;
  onRejectInformativo: (id: string, parecer?: string) => void;
  onDispararEmailRisco: (risco: RiscoItem) => void;
  onDispararEmailCalibracao: (calib: CalibracaoItem) => void;
  currentUser: UserProfile;
}

export const CentralValidacoesSection: React.FC<CentralValidacoesSectionProps> = ({
  solicitacoesProcedimentos,
  solicitacoesFormularios,
  solicitacoesInformativos,
  riscosVencidos,
  calibracoesVencidas,
  onApproveProcedimento,
  onRejectProcedimento,
  onApproveFormulario,
  onRejectFormulario,
  onApproveInformativo,
  onRejectInformativo,
  onDispararEmailRisco,
  onDispararEmailCalibracao,
  currentUser,
}) => {
  const [tabAtiva, setTabAtiva] = useState<'procedimentos' | 'formularios' | 'informativos' | 'alertas'>(
    'procedimentos'
  );

  const pendentesProc = solicitacoesProcedimentos.filter(
    (s) => s.status === 'Pendente' || s.status === 'Pendente Validação'
  );
  const pendentesForm = solicitacoesFormularios.filter((s) => s.status === 'Pendente Validação');
  const pendentesInf = solicitacoesInformativos.filter((s) => s.status === 'Em Análise');

  const totalPendenciasGerais =
    pendentesProc.length + pendentesForm.length + pendentesInf.length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="saritur-card p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-start sm:items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-[#FFF5F0] text-[#F37137] border border-[#F37137]/20 flex items-center justify-center shrink-0">
            <Bell className="w-5 h-5" strokeWidth={1.75} />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl font-bold text-[#4E3205] tracking-tight">
                Central de Validações e Alertas do SGQ
              </h1>
              {totalPendenciasGerais > 0 && (
                <span className="text-[11px] font-bold text-[#4E3205] bg-[#F6D317] px-2.5 py-0.5 rounded-full tabular-nums">
                  {totalPendenciasGerais} Pendências
                </span>
              )}
            </div>
            <p className="text-xs text-[#6B655D] mt-1">
              Painel centralizado para validação de normas, formulários, informativos e monitoramento de vencimentos.
            </p>
          </div>
        </div>

        <div className="text-xs text-[#6B655D] font-medium px-3.5 py-2 bg-[#FAF8F5] rounded-xl border border-[#E7E5E0] shrink-0">
          Operando como <span className="text-[#4E3205] font-semibold">{currentUser.nome}</span> · {currentUser.role}
        </div>
      </div>

      {/* Tabs de Navegação (Segmented Control) */}
      <div className="inline-flex flex-wrap items-center gap-1.5 bg-[#EFECE6] p-1.5 rounded-2xl border border-[#E7E5E0]">
        <button
          onClick={() => setTabAtiva('procedimentos')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition flex items-center gap-2 whitespace-nowrap ${
            tabAtiva === 'procedimentos'
              ? 'bg-white text-[#4E3205] shadow-sm'
              : 'text-[#6B655D] hover:text-[#4E3205]'
          }`}
        >
          <BookOpen className="w-3.5 h-3.5 text-[#F37137]" strokeWidth={1.75} />
          Revisões de Procedimentos
          {pendentesProc.length > 0 && (
            <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-[#FFF5F0] text-[#C2410C] tabular-nums">
              {pendentesProc.length}
            </span>
          )}
        </button>

        <button
          onClick={() => setTabAtiva('formularios')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition flex items-center gap-2 whitespace-nowrap ${
            tabAtiva === 'formularios'
              ? 'bg-white text-[#4E3205] shadow-sm'
              : 'text-[#6B655D] hover:text-[#4E3205]'
          }`}
        >
          <ClipboardList className="w-3.5 h-3.5 text-[#F37137]" strokeWidth={1.75} />
          Formulários (Alteração/Exclusão)
          {pendentesForm.length > 0 && (
            <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-[#FFF5F0] text-[#C2410C] tabular-nums">
              {pendentesForm.length}
            </span>
          )}
        </button>

        <button
          onClick={() => setTabAtiva('informativos')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition flex items-center gap-2 whitespace-nowrap ${
            tabAtiva === 'informativos'
              ? 'bg-white text-[#4E3205] shadow-sm'
              : 'text-[#6B655D] hover:text-[#4E3205]'
          }`}
        >
          <Megaphone className="w-3.5 h-3.5 text-[#F37137]" strokeWidth={1.75} />
          Informativos Solicitados
          {pendentesInf.length > 0 && (
            <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-[#FFF5F0] text-[#C2410C] tabular-nums">
              {pendentesInf.length}
            </span>
          )}
        </button>

        <button
          onClick={() => setTabAtiva('alertas')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition flex items-center gap-2 whitespace-nowrap ${
            tabAtiva === 'alertas'
              ? 'bg-white text-[#4E3205] shadow-sm'
              : 'text-[#6B655D] hover:text-[#4E3205]'
          }`}
        >
          <AlertCircle className="w-3.5 h-3.5 text-red-600" strokeWidth={1.75} />
          Alertas de Vencimentos
          {(riscosVencidos.length > 0 || calibracoesVencidas.length > 0) && (
            <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-red-50 text-red-700 border border-red-200 tabular-nums">
              {riscosVencidos.length + calibracoesVencidas.length}
            </span>
          )}
        </button>
      </div>

      {/* Tab 1: Procedimentos */}
      {tabAtiva === 'procedimentos' && (
        <div className="saritur-card p-6 space-y-4">
          <h3 className="text-sm font-bold text-[#4E3205] flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-[#F37137]" strokeWidth={1.75} />
            Solicitações de Revisão de Books, GRDs e Políticas
          </h3>

          {solicitacoesProcedimentos.length === 0 ? (
            <p className="text-xs text-[#8E887E] py-6 text-center">
              Nenhuma solicitação de revisão de procedimentos registrada.
            </p>
          ) : (
            <div className="space-y-3">
              {solicitacoesProcedimentos.map((sol) => {
                const isPending =
                  sol.status === 'Pendente' || sol.status === 'Pendente Validação';
                const isApproved =
                  sol.status === 'Aprovado' ||
                  sol.status === 'Aprovado para Assinatura' ||
                  sol.status === 'Concluído';
                return (
                  <div
                    key={sol.id}
                    className="p-4 rounded-2xl border border-[#E7E5E0] bg-[#FAF9F7] hover:bg-white transition flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div className="space-y-1.5 text-xs">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono font-bold text-[#F37137]">
                          {sol.codigoProcedimento}
                        </span>
                        <span className="font-semibold text-[#4E3205]">
                          {sol.tituloProcedimento}
                        </span>
                        <span
                          className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${
                            isPending
                              ? 'bg-[#FFFDF5] text-[#4E3205] border border-[#F6D317]/60'
                              : isApproved
                              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                              : 'bg-red-50 text-red-700 border border-red-200'
                          }`}
                        >
                          {sol.status}
                        </span>
                      </div>

                      <p className="text-[#6B655D]">
                        <span className="font-semibold text-[#4E3205]">Motivo:</span> {sol.motivo} ·{' '}
                        <span className="font-semibold text-[#4E3205]">Solicitante:</span>{' '}
                        {sol.solicitanteNome} ({sol.solicitanteSetor}) ·{' '}
                        <span className="tabular-nums">{sol.dataSolicitacao}</span>
                      </p>

                      <p className="text-[#1F1A14] bg-white p-2.5 rounded-xl border border-[#E7E5E0] text-xs">
                        <span className="font-semibold text-[#4E3205]">O que revisar:</span>{' '}
                        {sol.oQueRevisar || sol.oQueDeveSerRevisado}
                      </p>

                      {sol.parecerQualidade && (
                        <p className="text-[#6B655D] text-xs">
                          <span className="font-semibold text-[#4E3205]">Parecer:</span>{' '}
                          {sol.parecerQualidade}
                        </p>
                      )}
                    </div>

                    {currentUser.role === 'qualidade' && isPending && (
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          onClick={() =>
                            onRejectProcedimento(sol.id, 'Reprovado após análise técnica.')
                          }
                          className="px-3 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-xs font-semibold flex items-center gap-1.5 transition"
                        >
                          <XCircle className="w-3.5 h-3.5" strokeWidth={1.75} />
                          Reprovar
                        </button>

                        <button
                          onClick={() =>
                            onApproveProcedimento(
                              sol.id,
                              'Revisão homologada pelo time SGQ. Nova versão disponibilizada no portal.'
                            )
                          }
                          className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-xs flex items-center gap-1.5 transition"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={1.75} />
                          Aprovar Revisão
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Tab 2: Formulários */}
      {tabAtiva === 'formularios' && (
        <div className="saritur-card p-6 space-y-4">
          <h3 className="text-sm font-bold text-[#4E3205] flex items-center gap-2">
            <ClipboardList className="w-4 h-4 text-[#F37137]" strokeWidth={1.75} />
            Solicitações de Alteração ou Exclusão de Formulários
          </h3>

          {solicitacoesFormularios.length === 0 ? (
            <p className="text-xs text-[#8E887E] py-6 text-center">
              Nenhuma solicitação de formulário registrada.
            </p>
          ) : (
            <div className="space-y-3">
              {solicitacoesFormularios.map((sol) => (
                <div
                  key={sol.id}
                  className="p-4 rounded-2xl border border-[#E7E5E0] bg-[#FAF9F7] hover:bg-white transition flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5 text-xs">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono font-bold text-[#F37137]">
                        {sol.codigoFormulario}
                      </span>
                      <span className="font-semibold text-[#4E3205]">
                        {sol.tituloFormulario}
                      </span>
                      <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white text-[#4E3205] border border-[#E7E5E0]">
                        {sol.tipoAcao === 'Alteracao' ? 'Alteração / Campos' : 'Exclusão Definitiva'}
                      </span>
                      <span
                        className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${
                          sol.status === 'Pendente Validação'
                            ? 'bg-[#FFFDF5] text-[#4E3205] border border-[#F6D317]/60'
                            : sol.status === 'Aprovado'
                            ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                            : 'bg-red-50 text-red-700 border border-red-200'
                        }`}
                      >
                        {sol.status}
                      </span>
                    </div>

                    <p className="text-[#6B655D]">
                      <span className="font-semibold text-[#4E3205]">Motivo:</span> {sol.motivo}
                      {sol.sistemaDestino && (
                        <span className="text-emerald-700 font-semibold">
                          {' '}
                          (Sistema: {sol.sistemaDestino})
                        </span>
                      )}{' '}
                      · <span className="font-semibold text-[#4E3205]">Solicitante:</span>{' '}
                      {sol.solicitanteNome} ({sol.solicitanteSetor})
                    </p>

                    <p className="text-[#1F1A14] bg-white p-2.5 rounded-xl border border-[#E7E5E0] text-xs">
                      <span className="font-semibold text-[#4E3205]">Detalhamento:</span>{' '}
                      {sol.oQueRevisarOuExcluir}
                    </p>
                  </div>

                  {currentUser.role === 'qualidade' && sol.status === 'Pendente Validação' && (
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() =>
                          onRejectFormulario(sol.id, 'Reprovado após análise técnica.')
                        }
                        className="px-3 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-xs font-semibold flex items-center gap-1.5 transition"
                      >
                        <XCircle className="w-3.5 h-3.5" strokeWidth={1.75} />
                        Reprovar
                      </button>

                      <button
                        onClick={() =>
                          onApproveFormulario(
                            sol.id,
                            sol.tipoAcao === 'Alteracao'
                              ? 'Formulário revisado e publicado.'
                              : 'Exclusão homologada.'
                          )
                        }
                        className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-xs flex items-center gap-1.5 transition"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={1.75} />
                        Aprovar
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 3: Informativos */}
      {tabAtiva === 'informativos' && (
        <div className="saritur-card p-6 space-y-4">
          <h3 className="text-sm font-bold text-[#4E3205] flex items-center gap-2">
            <Megaphone className="w-4 h-4 text-[#F37137]" strokeWidth={1.75} />
            Solicitações de Criação de Informativos Corporativos
          </h3>

          {solicitacoesInformativos.length === 0 ? (
            <p className="text-xs text-[#8E887E] py-6 text-center">
              Nenhuma solicitação de criação de informativo registrada.
            </p>
          ) : (
            <div className="space-y-3">
              {solicitacoesInformativos.map((sol) => (
                <div
                  key={sol.id}
                  className="p-4 rounded-2xl border border-[#E7E5E0] bg-[#FAF9F7] hover:bg-white transition flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5 text-xs">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold text-[#4E3205]">{sol.tituloSugerido}</span>
                      <span className="text-[11px] font-semibold text-[#C2410C] bg-[#FFF5F0] px-2.5 py-0.5 rounded-full border border-[#F37137]/20">
                        {sol.temaPrincipal}
                      </span>
                      <span
                        className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${
                          sol.status === 'Em Análise'
                            ? 'bg-[#FFFDF5] text-[#4E3205] border border-[#F6D317]/60'
                            : sol.status === 'Aprovado'
                            ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                            : 'bg-red-50 text-red-700 border border-red-200'
                        }`}
                      >
                        {sol.status}
                      </span>
                    </div>

                    <p className="text-[#6B655D]">
                      <span className="font-semibold text-[#4E3205]">Público:</span>{' '}
                      {sol.publicoAlvo} · <span className="font-semibold text-[#4E3205]">Canal:</span>{' '}
                      {sol.canalDivulgacao} ·{' '}
                      <span className="font-semibold text-[#4E3205]">Solicitante:</span>{' '}
                      {sol.solicitanteNome} ({sol.solicitanteSetor})
                    </p>

                    <p className="text-[#1F1A14] bg-white p-2.5 rounded-xl border border-[#E7E5E0] text-xs">
                      <span className="font-semibold text-[#4E3205]">Justificativa:</span>{' '}
                      {sol.justificativaNecessidade}
                    </p>
                  </div>

                  {currentUser.role === 'qualidade' && sol.status === 'Em Análise' && (
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => onRejectInformativo(sol.id, 'Reprovado.')}
                        className="px-3 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-xs font-semibold flex items-center gap-1.5 transition"
                      >
                        <XCircle className="w-3.5 h-3.5" strokeWidth={1.75} />
                        Reprovar
                      </button>

                      <button
                        onClick={() =>
                          onApproveInformativo(
                            sol.id,
                            'Informativo aprovado. Qualidade emitirá o layout oficial.'
                          )
                        }
                        className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-xs flex items-center gap-1.5 transition"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={1.75} />
                        Aprovar Criação
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 4: Alertas de Vencimento */}
      {tabAtiva === 'alertas' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="saritur-card p-6 space-y-4">
            <h3 className="text-xs font-bold text-red-700 flex items-center gap-2 uppercase tracking-wider">
              <ShieldAlert className="w-4 h-4 text-red-600" strokeWidth={1.75} />
              Ações de Riscos Vencidas ({riscosVencidos.length})
            </h3>

            {riscosVencidos.length === 0 ? (
              <p className="text-xs text-[#8E887E] py-6 text-center">
                Nenhuma ação de risco vencida no momento.
              </p>
            ) : (
              <div className="space-y-3">
                {riscosVencidos.map((r) => (
                  <div
                    key={r.id}
                    className="p-3.5 bg-[#FAF9F7] rounded-2xl border border-red-200/80 text-xs space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-[#4E3205]">
                        {r.codigo} · {r.processo}
                      </span>
                      <span className="font-semibold text-red-600 tabular-nums shrink-0">
                        Venc: {r.dataLimite}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#6B655D]">{r.planoAcaoDescricao}</p>
                    <div className="flex items-center justify-between pt-2 border-t border-[#E7E5E0]/70 text-[11px]">
                      <span className="text-[#7A746B]">Resp: {r.responsavelAcao}</span>
                      <button
                        onClick={() => onDispararEmailRisco(r)}
                        className="px-2.5 py-1.5 bg-[#4E3205] hover:bg-[#3A2403] text-white font-semibold rounded-lg flex items-center gap-1.5 transition"
                      >
                        <Mail className="w-3 h-3 text-[#F6D317]" strokeWidth={1.75} />
                        Disparar Alerta
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="saritur-card p-6 space-y-4">
            <h3 className="text-xs font-bold text-[#4E3205] flex items-center gap-2 uppercase tracking-wider">
              <SlidersHorizontal className="w-4 h-4 text-[#F37137]" strokeWidth={1.75} />
              Calibrações Vencidas ({calibracoesVencidas.length})
            </h3>

            {calibracoesVencidas.length === 0 ? (
              <p className="text-xs text-[#8E887E] py-6 text-center">
                Nenhum instrumento com calibração vencida.
              </p>
            ) : (
              <div className="space-y-3">
                {calibracoesVencidas.map((c) => (
                  <div
                    key={c.id}
                    className="p-3.5 bg-[#FAF9F7] rounded-2xl border border-[#F6D317]/60 text-xs space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-[#4E3205]">
                        {c.tagEquipamento} · {c.nomeEquipamento}
                      </span>
                      <span className="font-semibold text-red-600 tabular-nums shrink-0">
                        Venc: {c.dataVencimento}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#6B655D]">
                      Unidade: {c.unidade} · OS: {c.numeroOS} · Cert: {c.numeroCertificado}
                    </p>
                    <div className="flex items-center justify-between pt-2 border-t border-[#E7E5E0]/70 text-[11px]">
                      <span className="text-[#7A746B]">Resp: {c.responsavel}</span>
                      <button
                        onClick={() => onDispararEmailCalibracao(c)}
                        className="px-2.5 py-1.5 bg-[#4E3205] hover:bg-[#3A2403] text-white font-semibold rounded-lg flex items-center gap-1.5 transition"
                      >
                        <Mail className="w-3 h-3 text-[#F6D317]" strokeWidth={1.75} />
                        Disparar Alerta
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
