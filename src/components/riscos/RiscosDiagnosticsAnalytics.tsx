import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import {
  ShieldAlert,
  Building2,
  PieChart as PieIcon,
  BarChart3,
} from 'lucide-react';
import { RiscoItem } from '../../types';

interface RiscosDiagnosticsAnalyticsProps {
  riscos: RiscoItem[];
  unidades: string[];
}

export const RiscosDiagnosticsAnalytics: React.FC<RiscosDiagnosticsAnalyticsProps> = ({
  riscos,
  unidades,
}) => {
  const hoje = new Date().toISOString().split('T')[0];

  const unitData = unidades
    .filter((u) => u !== 'Todas as Unidades')
    .map((u) => {
      const unitRiscos = riscos.filter((r) => r.unidade.toLowerCase() === u.toLowerCase());
      const total = unitRiscos.length;
      const acoes = unitRiscos.filter(
        (r) =>
          r.tratativa === 'ABRIR PLANO DE AÇÃO' || r.tratativa === 'ABRIR FOLHA DE OCORRÊNCIA'
      ).length;
      const vencidas = unitRiscos.filter(
        (r) => r.status === 'Vencido' || (r.dataLimite < hoje && r.status !== 'Controlado')
      ).length;

      return {
        unidade: u
          .replace('Matriz - Belo Horizonte', 'Matriz BH')
          .replace('Timóteo/Cel Fabriciano', 'Timóteo/Fab'),
        total,
        acoes,
        vencidas,
      };
    })
    .filter((d) => d.total > 0)
    .sort((a, b) => b.total - a.total);

  const setorMap: Record<string, { total: number; acoes: number }> = {};
  riscos.forEach((r) => {
    const s = r.setor || 'Geral';
    if (!setorMap[s]) {
      setorMap[s] = { total: 0, acoes: 0 };
    }
    setorMap[s].total += 1;
    if (r.tratativa === 'ABRIR PLANO DE AÇÃO' || r.tratativa === 'ABRIR FOLHA DE OCORRÊNCIA') {
      setorMap[s].acoes += 1;
    }
  });

  const setorData = Object.entries(setorMap)
    .map(([setor, data]) => ({
      setor,
      total: data.total,
      acoes: data.acoes,
    }))
    .sort((a, b) => b.total - a.total);

  const tratativaData = [
    {
      name: 'ABRIR PLANO DE AÇÃO',
      value: riscos.filter((r) => r.tratativa === 'ABRIR PLANO DE AÇÃO').length,
      color: '#F37137',
    },
    {
      name: 'ACOMPANHAR',
      value: riscos.filter((r) => r.tratativa === 'ACOMPANHAR').length,
      color: '#10B981',
    },
    {
      name: 'ABRIR FOLHA DE OCORRÊNCIA',
      value: riscos.filter((r) => r.tratativa === 'ABRIR FOLHA DE OCORRÊNCIA').length,
      color: '#F6D317',
    },
  ].filter((d) => d.value > 0);

  const nivelData = [
    {
      name: 'Crítico (NPR ≥ 12)',
      value: riscos.filter((r) => r.nivelRisco === 'Crítico' || r.npr >= 12).length,
      color: '#DC2626',
    },
    {
      name: 'Alto (NPR 8-11)',
      value: riscos.filter(
        (r) =>
          (r.nivelRisco === 'Alto' || (r.npr >= 8 && r.npr < 12)) && r.nivelRisco !== 'Crítico'
      ).length,
      color: '#F37137',
    },
    {
      name: 'Médio (NPR 4-7)',
      value: riscos.filter((r) => r.nivelRisco === 'Médio' || (r.npr >= 4 && r.npr < 8)).length,
      color: '#F6D317',
    },
    {
      name: 'Baixo (NPR 1-3)',
      value: riscos.filter((r) => r.nivelRisco === 'Baixo' || r.npr < 4).length,
      color: '#10B981',
    },
  ].filter((d) => d.value > 0);

  const tooltipStyle = {
    backgroundColor: '#4E3205',
    borderRadius: '12px',
    border: '1px solid #3A2403',
    color: '#FFFFFF',
    fontSize: '11px',
    fontFamily: 'Sora, sans-serif',
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Chart 1: Quantitativo por Unidade */}
        <div className="saritur-card p-6">
          <div className="mb-4">
            <h3 className="text-sm font-bold text-[#4E3205] flex items-center gap-2">
              <Building2 className="w-4 h-4 text-[#F37137]" strokeWidth={1.75} />
              Quantitativo de Riscos & Planos por Unidade
            </h3>
            <p className="text-xs text-[#6B655D] mt-0.5">
              Volume de riscos mapeados vs. ações que exigem tratativa no Asana
            </p>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={unitData} margin={{ top: 10, right: 10, left: -20, bottom: 25 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E7E5E0" />
                <XAxis
                  dataKey="unidade"
                  tick={{ fontSize: 10, fill: '#6B655D' }}
                  interval={0}
                  angle={-25}
                  textAnchor="end"
                />
                <YAxis tick={{ fontSize: 10, fill: '#6B655D' }} allowDecimals={false} />
                <Tooltip contentStyle={tooltipStyle} />
                <Legend
                  wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }}
                  formatter={(val) =>
                    val === 'total'
                      ? 'Total de Riscos'
                      : val === 'acoes'
                      ? 'Planos de Ação'
                      : 'Ações Vencidas'
                  }
                />
                <Bar dataKey="total" fill="#4E3205" radius={[6, 6, 0, 0]} />
                <Bar dataKey="acoes" fill="#F37137" radius={[6, 6, 0, 0]} />
                <Bar dataKey="vencidas" fill="#DC2626" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Distribuição por Setor */}
        <div className="saritur-card p-6">
          <div className="mb-4">
            <h3 className="text-sm font-bold text-[#4E3205] flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-[#F37137]" strokeWidth={1.75} />
              Diagnóstico por Setor / Departamento
            </h3>
            <p className="text-xs text-[#6B655D] mt-0.5">
              Concentração de processos críticos mapeados por setor da Saritur
            </p>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={setorData} margin={{ top: 10, right: 10, left: -20, bottom: 25 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E7E5E0" />
                <XAxis
                  dataKey="setor"
                  tick={{ fontSize: 10, fill: '#6B655D' }}
                  interval={0}
                  angle={-25}
                  textAnchor="end"
                />
                <YAxis tick={{ fontSize: 10, fill: '#6B655D' }} allowDecimals={false} />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar dataKey="total" fill="#4E3205" radius={[6, 6, 0, 0]} name="Total de Riscos" />
                <Bar dataKey="acoes" fill="#F37137" radius={[6, 6, 0, 0]} name="Planos de Ação" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 3: Tratativa */}
        <div className="saritur-card p-6">
          <div className="mb-4">
            <h3 className="text-sm font-bold text-[#4E3205] flex items-center gap-2">
              <PieIcon className="w-4 h-4 text-[#F37137]" strokeWidth={1.75} />
              Proporção por Tratativa SGQ
            </h3>
            <p className="text-xs text-[#6B655D] mt-0.5">
              Abertura de Plano de Ação vs. Acompanhamento Contínuo
            </p>
          </div>

          <div className="h-64 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={tratativaData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={82}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {tratativaData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 4: Severidade NPR */}
        <div className="saritur-card p-6">
          <div className="mb-4">
            <h3 className="text-sm font-bold text-[#4E3205] flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-[#F37137]" strokeWidth={1.75} />
              Matriz de Severidade NPR (D × C × F)
            </h3>
            <p className="text-xs text-[#6B655D] mt-0.5">
              Classificação conforme Nível de Prioridade de Risco
            </p>
          </div>

          <div className="h-64 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={nivelData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={82}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {nivelData.map((entry, index) => (
                    <Cell key={`cell-npr-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
