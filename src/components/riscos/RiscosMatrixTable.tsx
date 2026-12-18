import React, { useState } from 'react';
import {
  ExternalLink,
  Mail,
  Eye,
  Clock,
  Sparkles,
  ArrowUpDown,
  Building2,
  FileSpreadsheet,
} from 'lucide-react';
import { RiscoItem, StatusRisco } from '../../types';

interface RiscosMatrixTableProps {
  riscos: RiscoItem[];
  onOpenDetail: (risco: RiscoItem) => void;
  onOpenAsanaModal: (risco: RiscoItem) => void;
  onSendEmailAlert: (risco: RiscoItem) => void;
  onUpdateRiscoStatus: (riscoId: string, status: StatusRisco) => void;
}

export const RiscosMatrixTable: React.FC<RiscosMatrixTableProps> = ({
  riscos,
  onOpenDetail,
  onOpenAsanaModal,
  onSendEmailAlert,
}) => {
  const [sortField, setSortField] = useState<keyof RiscoItem>('npr');
  const [sortAsc, setSortAsc] = useState<boolean>(false);

  const hoje = new Date().toISOString().split('T')[0];

  const handleSort = (field: keyof RiscoItem) => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(false);
    }
  };

  const sortedRiscos = [...riscos].sort((a, b) => {
    const valA = a[sortField] ?? '';
    const valB = b[sortField] ?? '';
    if (valA < valB) return sortAsc ? -1 : 1;
    if (valA > valB) return sortAsc ? 1 : -1;
    return 0;
  });

  return (
    <div className="saritur-card overflow-hidden">
      {/* Header */}
      <div className="p-5 border-b border-[#E7E5E0] flex flex-col lg:flex-row lg:items-center justify-between gap-3 bg-[#FAF8F5]">
        <div>
          <h3 className="text-sm font-bold text-[#4E3205] flex items-center gap-2">
            <FileSpreadsheet className="w-4 h-4 text-[#F37137]" strokeWidth={1.75} />
            Matriz de Levantamento & Gerenciamento de Riscos (SGI 676/17 · Rev03)
          </h3>
          <p className="text-xs text-[#6B655D] mt-0.5 tabular-nums">
            Exibindo {riscos.length} registros com metodologia integrada GUT, NPR e Tratativas Asana
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-[11px] font-medium text-[#6B655D]">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-[#E7E5E0]">
            <span className="w-2 h-2 rounded-full bg-red-500" /> Plano de Ação
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-[#E7E5E0]">
            <span className="w-2 h-2 rounded-full bg-emerald-500" /> Acompanhar
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-[#E7E5E0]">
            <span className="w-2 h-2 rounded-full bg-[#F6D317]" /> Folha de Ocorrência
          </span>
        </div>
      </div>

      {/* Tabela */}
      <div className="overflow-x-auto max-h-[640px]">
        <table className="w-full text-left border-collapse text-xs">
          <thead className="bg-[#FAF8F5] sticky top-0 z-10 text-[11px] font-semibold text-[#6B655D] uppercase tracking-wider select-none border-b border-[#E7E5E0]">
            <tr>
              <th
                onClick={() => handleSort('unidade')}
                className="py-3.5 px-4 cursor-pointer hover:text-[#4E3205] transition"
              >
                <div className="flex items-center gap-1">
                  Unidade / Setor
                  <ArrowUpDown className="w-3 h-3 text-[#8E887E]" strokeWidth={1.75} />
                </div>
              </th>
              <th
                onClick={() => handleSort('processo')}
                className="py-3.5 px-4 cursor-pointer hover:text-[#4E3205] transition"
              >
                <div className="flex items-center gap-1">
                  Processo Crítico & Risco
                  <ArrowUpDown className="w-3 h-3 text-[#8E887E]" strokeWidth={1.75} />
                </div>
              </th>
              <th
                className="py-3.5 px-3 text-center cursor-pointer hover:text-[#4E3205]"
                onClick={() => handleSort('gutTotal')}
              >
                <div
                  className="flex items-center justify-center gap-0.5"
                  title="Gravidade x Urgência x Tendência"
                >
                  GUT
                  <ArrowUpDown className="w-2.5 h-2.5 text-[#8E887E]" strokeWidth={1.75} />
                </div>
              </th>
              <th
                className="py-3.5 px-3 text-center cursor-pointer hover:text-[#4E3205]"
                onClick={() => handleSort('npr')}
              >
                <div
                  className="flex items-center justify-center gap-0.5"
                  title="Detecção x Classificação x Frequência"
                >
                  NPR
                  <ArrowUpDown className="w-2.5 h-2.5 text-[#8E887E]" strokeWidth={1.75} />
                </div>
              </th>
              <th
                className="py-3.5 px-4 text-center cursor-pointer hover:text-[#4E3205]"
                onClick={() => handleSort('tratativa')}
              >
                <div className="flex items-center justify-center gap-1">
                  Tratativa
                  <ArrowUpDown className="w-3 h-3 text-[#8E887E]" strokeWidth={1.75} />
                </div>
              </th>
              <th className="py-3.5 px-4">Plano / Tarefa Asana</th>
              <th className="py-3.5 px-4">Responsável & Prazo</th>
              <th className="py-3.5 px-4 text-center">Status</th>
              <th className="py-3.5 px-4 text-right">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E7E5E0]/70">
            {sortedRiscos.map((risco) => {
              const isVencida =
                risco.status === 'Vencido' ||
                (risco.dataLimite < hoje && risco.status !== 'Controlado');

              const isPlanoAcao = risco.tratativa === 'ABRIR PLANO DE AÇÃO';
              const isOcorrencia = risco.tratativa === 'ABRIR FOLHA DE OCORRÊNCIA';

              return (
                <tr
                  key={risco.id}
                  className={`hover:bg-[#FAF9F7] transition ${
                    isVencida ? 'bg-red-50/30' : ''
                  }`}
                >
                  <td className="py-3.5 px-4">
                    <div className="font-semibold text-[#4E3205] flex items-center gap-1.5">
                      <Building2 className="w-3.5 h-3.5 text-[#8E887E] shrink-0" strokeWidth={1.75} />
                      <span>{risco.unidade}</span>
                    </div>
                    <div className="text-[11px] font-medium text-[#6B655D] mt-0.5">
                      {risco.setor} · <span className="font-mono text-[#8E887E]">{risco.codigo}</span>
                    </div>
                  </td>

                  <td className="py-3.5 px-4 max-w-xs">
                    <div className="font-semibold text-[#4E3205] leading-snug">
                      {risco.processoCritico || risco.processo}
                    </div>
                    <div
                      className="text-[11px] text-[#6B655D] mt-0.5 line-clamp-2"
                      title={risco.descricaoRisco}
                    >
                      {risco.riscoRelacionado || risco.descricaoRisco}
                    </div>
                    {risco.consequencia && (
                      <div className="text-[10px] text-[#8E887E] mt-1 line-clamp-1">
                        <span className="font-semibold text-[#6B655D]">Conseq:</span>{' '}
                        {risco.consequencia}
                      </div>
                    )}
                  </td>

                  <td className="py-3.5 px-3 text-center">
                    <div className="inline-flex flex-col items-center tabular-nums">
                      <span
                        className={`font-bold text-xs px-2 py-0.5 rounded-lg border ${
                          risco.gutTotal >= 60
                            ? 'bg-red-50 text-red-700 border-red-200'
                            : risco.gutTotal >= 30
                            ? 'bg-[#FFF5F0] text-[#C2410C] border-[#F37137]/25'
                            : 'bg-[#FAF8F5] text-[#4E3205] border-[#E7E5E0]'
                        }`}
                        title={`G: ${risco.gravidade} | U: ${risco.urgencia} | T: ${risco.tendencia}`}
                      >
                        {risco.gutTotal}
                      </span>
                      <span className="text-[10px] text-[#8E887E] font-mono mt-0.5">
                        {risco.gravidade}×{risco.urgencia}×{risco.tendencia}
                      </span>
                    </div>
                  </td>

                  <td className="py-3.5 px-3 text-center">
                    <div className="inline-flex flex-col items-center tabular-nums">
                      <span
                        className={`font-bold text-xs px-2 py-0.5 rounded-lg border ${
                          risco.npr >= 12
                            ? 'bg-red-50 text-red-700 border-red-200'
                            : risco.npr >= 8
                            ? 'bg-[#FFF5F0] text-[#C2410C] border-[#F37137]/25'
                            : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        }`}
                        title={`Detecção: ${risco.deteccao} | Classif: ${risco.classificacao} | Freq: ${risco.frequencia}`}
                      >
                        {risco.npr}
                      </span>
                      <span className="text-[10px] text-[#8E887E] font-mono mt-0.5">
                        {risco.deteccao}×{risco.classificacao}×{risco.frequencia}
                      </span>
                    </div>
                  </td>

                  <td className="py-3.5 px-4 text-center">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase border ${
                        isPlanoAcao
                          ? 'bg-red-50 text-red-700 border-red-200'
                          : isOcorrencia
                          ? 'bg-[#FFFDF5] text-[#4E3205] border-[#F6D317]/60'
                          : 'bg-emerald-50 text-emerald-800 border-emerald-200'
                      }`}
                    >
                      {risco.tratativa}
                    </span>
                    {risco.referencia && (
                      <div className="text-[10px] text-[#8E887E] mt-1 truncate max-w-[140px] mx-auto">
                        {risco.referencia}
                      </div>
                    )}
                  </td>

                  <td className="py-3.5 px-4">
                    {risco.idAsana ? (
                      <div className="space-y-1">
                        <a
                          href={risco.linkAsana || '#'}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#C2410C] bg-[#FFF5F0] hover:bg-[#FFE8DB] px-2 py-0.5 rounded-lg border border-[#F37137]/20 transition"
                        >
                          <ExternalLink className="w-3 h-3 text-[#F37137]" strokeWidth={1.75} />
                          <span className="font-mono">{risco.idAsana}</span>
                        </a>
                        {risco.planoAcaoDescricao && (
                          <div
                            className="text-[11px] text-[#6B655D] line-clamp-1"
                            title={risco.planoAcaoDescricao}
                          >
                            {risco.planoAcaoDescricao}
                          </div>
                        )}
                      </div>
                    ) : isPlanoAcao || isOcorrencia ? (
                      <button
                        onClick={() => onOpenAsanaModal(risco)}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#F37137] hover:text-[#C2410C] bg-[#FFF5F0] hover:bg-[#FFE8DB] px-2.5 py-1 rounded-xl border border-[#F37137]/25 transition"
                      >
                        <Sparkles className="w-3 h-3" strokeWidth={1.75} />
                        Abrir Ação Asana
                      </button>
                    ) : (
                      <span className="text-[11px] text-[#8E887E]">Monitoramento Rotineiro</span>
                    )}
                  </td>

                  <td className="py-3.5 px-4">
                    <div className="font-semibold text-[#4E3205] text-[11px]">
                      {risco.responsavelAcao}
                    </div>
                    <div className="text-[11px] flex items-center gap-1 mt-0.5 tabular-nums">
                      <Clock className="w-3 h-3 text-[#8E887E]" strokeWidth={1.75} />
                      <span
                        className={`font-semibold ${
                          isVencida ? 'text-red-600' : 'text-[#6B655D]'
                        }`}
                      >
                        {risco.dataLimite}
                      </span>
                    </div>
                  </td>

                  <td className="py-3.5 px-4 text-center">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${
                        risco.status === 'Vencido' || isVencida
                          ? 'bg-red-600 text-white'
                          : risco.status === 'Em Tratamento'
                          ? 'bg-[#FFF5F0] text-[#C2410C] border border-[#F37137]/25'
                          : risco.status === 'Controlado'
                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                          : 'bg-[#FAF8F5] text-[#6B655D] border border-[#E7E5E0]'
                      }`}
                    >
                      {isVencida && risco.status !== 'Controlado' ? 'Vencido' : risco.status}
                    </span>
                  </td>

                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => onOpenDetail(risco)}
                        className="p-1.5 rounded-lg text-[#6B655D] hover:text-[#4E3205] hover:bg-[#FAF8F5] transition"
                        title="Ver Diagnóstico Completo SGI"
                      >
                        <Eye className="w-3.5 h-3.5" strokeWidth={1.75} />
                      </button>

                      <button
                        onClick={() => onOpenAsanaModal(risco)}
                        className="p-1.5 rounded-lg text-[#F37137] hover:text-[#C2410C] hover:bg-[#FFF5F0] transition"
                        title="Gerenciar Plano no Asana"
                      >
                        <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.75} />
                      </button>

                      {isVencida && (
                        <button
                          onClick={() => onSendEmailAlert(risco)}
                          className="p-1.5 rounded-lg text-red-600 hover:text-red-800 hover:bg-red-50 transition"
                          title="Cobrar Responsável por E-mail"
                        >
                          <Mail className="w-3.5 h-3.5" strokeWidth={1.75} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
