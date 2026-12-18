import React, { useState, useMemo } from 'react';
import {
  GraduationCap,
  Search,
  Filter,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Mail,
  Users,
  Clock,
  ChevronDown,
  ChevronUp,
  CheckCheck,
} from 'lucide-react';
import { ColaboradorTreinamentoAudit, UserProfile } from '../types';

interface TreinamentosSectionProps {
  colaboradores: ColaboradorTreinamentoAudit[];
  unidades: string[];
  onDispararCobrancaGestores: (unidade: string, pendentes: ColaboradorTreinamentoAudit[]) => void;
  currentUser: UserProfile;
}

export const TreinamentosSection: React.FC<TreinamentosSectionProps> = ({
  colaboradores,
  unidades,
  onDispararCobrancaGestores,
}) => {
  const [selectedUnidade, setSelectedUnidade] = useState<string>('Todas as Unidades');
  const [selectedStatus, setSelectedStatus] = useState<string>('todos');
  const [selectedSemana, setSelectedSemana] = useState<string>('todas');
  const [busca, setBusca] = useState<string>('');
  const [expandedColabId, setExpandedColabId] = useState<string | null>(null);

  const semanasDisponiveis = useMemo(
    () => Array.from(new Set(colaboradores.map((c) => c.semanaAuditoria))).sort().reverse(),
    [colaboradores]
  );

  const colaboradoresFiltrados = useMemo(() => {
    return colaboradores.filter((c) => {
      const matchUnidade =
        selectedUnidade === 'Todas as Unidades' ||
        c.unidade.toLowerCase() === selectedUnidade.toLowerCase();

      const matchStatus = selectedStatus === 'todos' || c.statusConformidade === selectedStatus;
      const matchSemana = selectedSemana === 'todas' || c.semanaAuditoria === selectedSemana;

      const matchBusca =
        !busca ||
        c.nome.toLowerCase().includes(busca.toLowerCase()) ||
        c.matricula.toLowerCase().includes(busca.toLowerCase()) ||
        c.cargo.toLowerCase().includes(busca.toLowerCase()) ||
        c.setor.toLowerCase().includes(busca.toLowerCase());

      return matchUnidade && matchStatus && matchSemana && matchBusca;
    });
  }, [colaboradores, selectedUnidade, selectedStatus, selectedSemana, busca]);

  const totalAuditados = colaboradoresFiltrados.length;
  const conformes = colaboradoresFiltrados.filter((c) => c.statusConformidade === 'Conforme').length;
  const pendentes = colaboradoresFiltrados.filter((c) => c.statusConformidade === 'Pendente').length;
  const criticos = colaboradoresFiltrados.filter((c) => c.statusConformidade === 'Crítico').length;
  const taxaConformidade = totalAuditados > 0 ? Math.round((conformes / totalAuditados) * 100) : 0;

  const toggleExpand = (id: string) => {
    setExpandedColabId(expandedColabId === id ? null : id);
  };

  const pendentesGerais = colaboradoresFiltrados.filter(
    (c) => c.statusConformidade === 'Pendente' || c.statusConformidade === 'Crítico'
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="saritur-card p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <span className="p-3 bg-[#FFF5F0] text-[#F37137] rounded-2xl shrink-0">
            <GraduationCap strokeWidth={1.75} className="w-5 h-5" />
          </span>
          <div>
            <h1 className="text-xl font-bold text-[#4E3205]">
              Controle e Auditoria Semanal de Treinamentos
            </h1>
            <p className="text-xs text-[#5C554C] mt-0.5">
              Admissões, cumprimento de GRDs, TBI, NRs e cobrança aos gestores
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onDispararCobrancaGestores(selectedUnidade, pendentesGerais)}
          disabled={pendentesGerais.length === 0}
          className="px-4 py-2.5 bg-[#F37137] hover:bg-[#E05E24] disabled:opacity-50 text-white rounded-xl text-xs font-semibold flex items-center gap-2 transition cursor-pointer whitespace-nowrap self-start md:self-auto"
        >
          <Mail strokeWidth={1.75} className="w-4 h-4" />
          <span className="tabular-nums">
            Disparar Cobrança ({pendentesGerais.length} Pendentes)
          </span>
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="saritur-card p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-[#8C857B]">Auditados no Período</p>
            <p className="text-3xl font-bold text-[#4E3205] mt-1 tabular-nums">{totalAuditados}</p>
            <p className="text-[11px] text-[#8C857B] mt-1">Colaboradores verificados</p>
          </div>
          <div className="p-2.5 rounded-xl bg-[#FAF9F7] text-[#4E3205]">
            <Users strokeWidth={1.75} className="w-5 h-5" />
          </div>
        </div>

        <div className="saritur-card p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-[#16A34A]">100% Conformes</p>
            <p className="text-3xl font-bold text-[#16A34A] mt-1 tabular-nums">{conformes}</p>
            <p className="text-[11px] text-[#8C857B] mt-1">Treinamentos em dia</p>
          </div>
          <div className="p-2.5 rounded-xl bg-[#ECFDF5] text-[#16A34A]">
            <CheckCircle2 strokeWidth={1.75} className="w-5 h-5" />
          </div>
        </div>

        <div className="saritur-card p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-[#B45309]">Treinamento Pendente</p>
            <p className="text-3xl font-bold text-[#B45309] mt-1 tabular-nums">{pendentes}</p>
            <p className="text-[11px] text-[#8C857B] mt-1">Dentro do prazo regulamentar</p>
          </div>
          <div className="p-2.5 rounded-xl bg-[#FFFBEB] text-[#B45309]">
            <Clock strokeWidth={1.75} className="w-5 h-5" />
          </div>
        </div>

        <div className="saritur-card p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-[#DC2626]">Auditoria Crítica</p>
            <p className="text-3xl font-bold text-[#DC2626] mt-1 tabular-nums">{criticos}</p>
            <p className="text-[11px] text-[#8C857B] mt-1">Admitidos há +30d sem TBI/NR</p>
          </div>
          <div className="p-2.5 rounded-xl bg-[#FEF2F2] text-[#DC2626]">
            <AlertTriangle strokeWidth={1.75} className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Filtros */}
      <div className="saritur-card p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#4E3205]">
            <Filter strokeWidth={1.75} className="w-4 h-4 text-[#F37137]" />
            <span>Filtros da Auditoria Semanal</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs text-[#5C554C] tabular-nums">
              Taxa de Conformidade:{' '}
              <strong className="text-[#4E3205]">{taxaConformidade}%</strong>
            </span>
            <div className="w-24 bg-[#EFECE7] rounded-full h-1.5 overflow-hidden">
              <div
                className={`h-full rounded-full ${
                  taxaConformidade > 80
                    ? 'bg-[#16A34A]'
                    : taxaConformidade > 50
                    ? 'bg-[#F37137]'
                    : 'bg-[#DC2626]'
                }`}
                style={{ width: `${taxaConformidade}%` }}
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-[11px] font-medium text-[#5C554C] mb-1.5">
              Semana da Auditoria
            </label>
            <select
              value={selectedSemana}
              onChange={(e) => setSelectedSemana(e.target.value)}
              className="w-full bg-[#FAF9F7] border border-[#E7E5E0] rounded-xl px-3 py-2 text-xs text-[#1F1A14] focus:border-[#F37137] focus:outline-none"
            >
              <option value="todas">Todas as Semanas</option>
              {semanasDisponiveis.map((sem) => (
                <option key={sem} value={sem}>
                  {sem}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-medium text-[#5C554C] mb-1.5">
              Unidade / Garagem
            </label>
            <select
              value={selectedUnidade}
              onChange={(e) => setSelectedUnidade(e.target.value)}
              className="w-full bg-[#FAF9F7] border border-[#E7E5E0] rounded-xl px-3 py-2 text-xs text-[#1F1A14] focus:border-[#F37137] focus:outline-none"
            >
              {unidades.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-medium text-[#5C554C] mb-1.5">
              Conformidade
            </label>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full bg-[#FAF9F7] border border-[#E7E5E0] rounded-xl px-3 py-2 text-xs text-[#1F1A14] focus:border-[#F37137] focus:outline-none"
            >
              <option value="todos">Todos os Status</option>
              <option value="Conforme">100% Conforme</option>
              <option value="Pendente">Com Pendências Regulares</option>
              <option value="Crítico">Crítico (Atraso Significativo)</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-medium text-[#5C554C] mb-1.5">
              Buscar Colaborador / Cargo
            </label>
            <div className="relative">
              <Search
                strokeWidth={1.75}
                className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#8C857B]"
              />
              <input
                type="text"
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                placeholder="Nome, matrícula ou cargo..."
                className="w-full bg-[#FAF9F7] border border-[#E7E5E0] rounded-xl pl-9 pr-4 py-2 text-xs text-[#1F1A14] focus:bg-white focus:border-[#F37137] focus:outline-none"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Tabela com Drilldown */}
      <div className="saritur-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAF9F7] text-[#8C857B] font-semibold border-b border-[#E7E5E0]">
              <tr>
                <th className="py-3.5 px-4">Colaborador & Matrícula</th>
                <th className="py-3.5 px-4">Cargo & Setor</th>
                <th className="py-3.5 px-4">Unidade</th>
                <th className="py-3.5 px-4">Admissão</th>
                <th className="py-3.5 px-4">Aderência Matriz</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Detalhes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFECE7] bg-white">
              {colaboradoresFiltrados.map((colab) => {
                const isExpanded = expandedColabId === colab.id;
                const totalReq = colab.treinamentosObrigatorios.length;
                const totalRealiz = colab.treinamentosObrigatorios.filter(
                  (t) => t.status === 'Realizado'
                ).length;
                const percent = totalReq > 0 ? Math.round((totalRealiz / totalReq) * 100) : 0;

                return (
                  <React.Fragment key={colab.id}>
                    <tr
                      onClick={() => toggleExpand(colab.id)}
                      className="hover:bg-[#FAF9F7] cursor-pointer transition-colors"
                    >
                      <td className="py-3.5 px-4">
                        <span className="font-semibold text-[#1F1A14] block">{colab.nome}</span>
                        <span className="text-[11px] text-[#8C857B] font-mono tabular-nums">
                          Mat. {colab.matricula}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="font-medium text-[#4E3205] block">{colab.cargo}</span>
                        <span className="text-[11px] text-[#8C857B]">{colab.setor}</span>
                      </td>
                      <td className="py-3.5 px-4 text-[#5C554C]">{colab.unidade}</td>
                      <td className="py-3.5 px-4 font-mono text-[#5C554C] tabular-nums">
                        {colab.dataAdmissao}
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="font-semibold text-xs text-[#4E3205] tabular-nums">
                          {totalRealiz}/{totalReq} ({percent}%)
                        </span>
                        <div className="w-24 bg-[#EFECE7] rounded-full h-1.5 mt-1 overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              percent === 100
                                ? 'bg-[#16A34A]'
                                : percent >= 50
                                ? 'bg-[#F37137]'
                                : 'bg-[#DC2626]'
                            }`}
                            style={{ width: `${percent}%` }}
                          />
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`text-[11px] font-semibold ${
                            colab.statusConformidade === 'Conforme'
                              ? 'text-[#16A34A]'
                              : colab.statusConformidade === 'Pendente'
                              ? 'text-[#B45309]'
                              : 'text-[#DC2626]'
                          }`}
                        >
                          {colab.statusConformidade}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleExpand(colab.id);
                          }}
                          className="p-1.5 rounded-lg bg-[#F5F4F1] hover:bg-[#EFECE7] text-[#4E3205] transition cursor-pointer"
                        >
                          {isExpanded ? (
                            <ChevronUp strokeWidth={1.75} className="w-4 h-4" />
                          ) : (
                            <ChevronDown strokeWidth={1.75} className="w-4 h-4" />
                          )}
                        </button>
                      </td>
                    </tr>

                    {isExpanded && (
                      <tr className="bg-[#FAF9F7]">
                        <td colSpan={7} className="p-5">
                          <div className="bg-white rounded-2xl p-5 border border-[#E7E5E0] space-y-4">
                            <div className="flex items-center justify-between">
                              <span className="font-semibold text-xs text-[#4E3205] flex items-center gap-2">
                                <CheckCheck strokeWidth={1.75} className="w-4 h-4 text-[#F37137]" />
                                Grade de Treinamentos Obrigatórios
                              </span>
                              <span className="text-[11px] text-[#8C857B] font-mono tabular-nums">
                                Auditoria: {colab.semanaAuditoria}
                              </span>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                              {colab.treinamentosObrigatorios.map((treino, idx) => (
                                <div
                                  key={idx}
                                  className="p-3 rounded-xl border border-[#EFECE7] bg-[#FAF9F7] text-xs flex items-center justify-between gap-3"
                                >
                                  <div className="flex items-center gap-2.5 min-w-0">
                                    {treino.status === 'Realizado' ? (
                                      <CheckCircle2
                                        strokeWidth={1.75}
                                        className="w-4 h-4 text-[#16A34A] shrink-0"
                                      />
                                    ) : (
                                      <XCircle
                                        strokeWidth={1.75}
                                        className="w-4 h-4 text-[#DC2626] shrink-0"
                                      />
                                    )}
                                    <div className="min-w-0">
                                      <span className="font-medium text-[#1F1A14] block leading-tight">
                                        {treino.nomeTreinamento}
                                      </span>
                                      <span className="text-[11px] text-[#8C857B]">
                                        Carga: {treino.cargaHoraria || '4h'} · Reciclagem:{' '}
                                        {treino.frequencia}
                                      </span>
                                    </div>
                                  </div>

                                  <div className="text-right shrink-0">
                                    <span
                                      className={`text-[11px] font-semibold ${
                                        treino.status === 'Realizado'
                                          ? 'text-[#16A34A]'
                                          : 'text-[#DC2626]'
                                      }`}
                                    >
                                      {treino.status}
                                    </span>
                                    {treino.dataConclusao && (
                                      <span className="block text-[10px] text-[#8C857B] tabular-nums">
                                        {treino.dataConclusao}
                                      </span>
                                    )}
                                  </div>
                                </div>
                              ))}
                            </div>

                            {colab.observacaoAuditoria && (
                              <div className="p-3 bg-[#FFFDF5] rounded-xl border border-[#F6D317]/60 text-[11px] text-[#4E3205]">
                                <strong>Nota da Auditoria SGQ:</strong> {colab.observacaoAuditoria}
                              </div>
                            )}
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
