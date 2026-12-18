import React, { useState } from 'react';
import {
  TableProperties,
  ExternalLink,
  Maximize2,
  Minimize2,
  GraduationCap,
  CheckCircle2,
  BookOpen,
  Search,
  ArrowRight,
} from 'lucide-react';

interface MatrizCompetenciasSectionProps {
  onNavigateToTreinamentos: () => void;
}

export const MatrizCompetenciasSection: React.FC<MatrizCompetenciasSectionProps> = ({
  onNavigateToTreinamentos,
}) => {
  const powerBiUrl =
    'https://app.powerbi.com/view?r=eyJrIjoiMWZjMDg4OTYtYWNiOC00N2Y3LTg0Y2EtM2JlMGY0ZWU3MGU3IiwidCI6ImQ5YTAyYzIxLTM3MDAtNGMxMC1hODYzLWVlODZiNTU2MDI4NCJ9';

  const [isFullScreen, setIsFullScreen] = useState(false);
  const [cargoFilter, setCargoFilter] = useState('');

  const matrizCargosRequisitos = [
    {
      cargo: 'MOTORISTA URBANO / RODOVIÁRIO',
      setor: 'Tráfego / Operação',
      treinamentosObrigatorios: [
        "270-NR'S Segurança do trabalho e meio ambiente",
        'Treinamento básico de qualidade',
        'Curso Transporte Coletivo de passageiros (RES. 789/2020) - Capacitação ou Reciclagem',
        'GRD 02 - Achados e Perdidos',
        'GRD 28 - Motorista e cobrador (Urbano / Rodoviário)',
        'TBI - Treinamento Básico de Integração',
      ],
      reciclagem: 'Bienal / Anual para Res. 789 e NRs',
    },
    {
      cargo: 'MANOBRISTA',
      setor: 'Tráfego / Pátio',
      treinamentosObrigatorios: [
        "270-NR'S Segurança do trabalho e meio ambiente",
        'GRD 75 - Abastecimento da frota',
        'NR 20 Curso Básico para trabalho com inflamáveis e combustíveis',
        'NR 35 Trabalho em altura',
        'Treinamento básico de qualidade',
        'TBI - Treinamento Básico de Integração',
      ],
      reciclagem: 'Anual (NR 20 e NR 35)',
    },
    {
      cargo: 'SERVIÇOS GERAIS (LIMPEZA & HIGIENIZAÇÃO)',
      setor: 'Manutenção / Apoio',
      treinamentosObrigatorios: [
        'GRD 16 - Limpeza de ônibus',
        "270-NR'S Segurança do trabalho e meio ambiente",
        'Treinamento básico de qualidade',
        'TBI - Treinamento Básico de Integração',
      ],
      reciclagem: 'Anual',
    },
    {
      cargo: 'ALMOXARIFE / AUXILIAR DE ALMOXARIFADO',
      setor: 'Suprimentos / Logística',
      treinamentosObrigatorios: [
        '08 - Book de Processos - Almoxarifado',
        "270-NR'S Segurança do trabalho e meio ambiente",
        'GRD 47 - Processo de compras e cotações',
        'TBI - Treinamento Básico de Integração',
        'Treinamento básico de qualidade',
      ],
      reciclagem: 'Bienal',
    },
    {
      cargo: 'MECÂNICO / AUXILIAR MECÂNICO',
      setor: 'Manutenção / Oficina',
      treinamentosObrigatorios: [
        '14 - Book de processos - Manutenção',
        'GRD 16 - Limpeza e proteção de peças',
        'GRD 96 - Rotina de manutenção e diagnóstico',
        "270-NR'S Segurança do trabalho e meio ambiente",
        'Treinamento básico de qualidade',
        'TBI - Treinamento Básico de Integração',
      ],
      reciclagem: 'Anual',
    },
    {
      cargo: 'ELETRICISTA / AUXILIAR DE ELÉTRICA',
      setor: 'Manutenção Elétrica',
      treinamentosObrigatorios: [
        "270-NR'S Segurança do trabalho e meio ambiente",
        'GRD 96 - Rotina de manutenção',
        'GRD 97 - Recarga e manutenção de Baterias',
        'NR 10 Segurança em Instalações e Serviços em Eletricidade',
        'NR 35 Trabalho em altura',
        'TBI - Treinamento Básico de Integração',
        'Treinamento básico de qualidade',
      ],
      reciclagem: 'Bienal (NR 10) e Anual (NR 35)',
    },
    {
      cargo: 'AUXILIAR DE TRÁFEGO / FISCAL',
      setor: 'Tráfego',
      treinamentosObrigatorios: [
        '19 - Book de Processos - Tráfego - Unidades',
        'GRD 02 - Achados e perdidos',
        'GRD 28 - Motorista e cobrador',
        "270-NR'S Segurança do trabalho e meio ambiente",
        'Treinamento básico de qualidade',
        'TBI - Treinamento Básico de Integração',
      ],
      reciclagem: 'Bienal',
    },
    {
      cargo: 'AUXILIAR / TÉCNICO DE SEGURANÇA DO TRABALHO (TST)',
      setor: 'SESMT / Qualidade',
      treinamentosObrigatorios: [
        "270-NR'S Segurança do trabalho e meio ambiente",
        'GRD 49 - Procedimento para tarefa crítica (maçarico e corte)',
        'GRD 58 - Aprovação de produtos críticos',
        'GRD 59 - Monitoramento ambiental',
        'GRD 60 - Sinalização de segurança do trabalho',
        'GRD 67 - Movimentação de carga manual e mecânica',
        'GRD 68 - Controle de treinamentos - Sistema Globus',
        'GRD 73 - Auditoria comportamental',
        'Multiplicador do SGI',
        'Treinamento básico de qualidade',
        'TBI - Treinamento Básico de Integração',
      ],
      reciclagem: 'Anual / Contínua',
    },
  ];

  const cargosFiltrados = matrizCargosRequisitos.filter(
    (c) =>
      !cargoFilter ||
      c.cargo.toLowerCase().includes(cargoFilter.toLowerCase()) ||
      c.setor.toLowerCase().includes(cargoFilter.toLowerCase()) ||
      c.treinamentosObrigatorios.some((t) => t.toLowerCase().includes(cargoFilter.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="saritur-card p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-start sm:items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-[#FFF5F0] text-[#F37137] border border-[#F37137]/20 flex items-center justify-center shrink-0">
            <TableProperties className="w-5 h-5" strokeWidth={1.75} />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl font-bold text-[#4E3205] tracking-tight">
                Matriz de Cargos e Competências
              </h1>
              <span className="text-[11px] font-semibold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200/80">
                Power BI Oficial Integrado
              </span>
            </div>
            <p className="text-xs text-[#6B655D] mt-1">
              Dashboard de competências, requisitos de integração e conformidade por função.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={onNavigateToTreinamentos}
            className="px-4 py-2.5 rounded-xl bg-[#FFF5F0] hover:bg-[#FFE8DB] text-[#C2410C] border border-[#F37137]/25 font-semibold text-xs flex items-center gap-1.5 transition"
          >
            <GraduationCap className="w-4 h-4 text-[#F37137]" strokeWidth={1.75} />
            Auditoria Semanal de Treinamentos
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
          </button>

          <a
            href={powerBiUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2.5 rounded-xl bg-[#4E3205] hover:bg-[#3A2403] text-white font-semibold text-xs flex items-center gap-1.5 transition shadow-sm"
          >
            <span>Abrir no Power BI</span>
            <ExternalLink className="w-3.5 h-3.5 text-[#F6D317]" strokeWidth={1.75} />
          </a>
        </div>
      </div>

      {/* Embed do Power BI Oficial */}
      <div
        className={`saritur-card overflow-hidden flex flex-col transition-all ${
          isFullScreen ? 'fixed inset-4 z-50 shadow-2xl' : 'h-[620px]'
        }`}
      >
        <div className="bg-[#FAF8F5] border-b border-[#E7E5E0] px-5 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2.5 text-xs">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="font-semibold text-[#4E3205]">
              Visualização Direta do Relatório Power BI Oficial
            </span>
          </div>

          <button
            onClick={() => setIsFullScreen(!isFullScreen)}
            className="px-3 py-1.5 rounded-xl bg-white hover:bg-[#F5F4F1] text-[#4E3205] border border-[#E7E5E0] transition flex items-center gap-1.5 text-xs font-semibold"
            title={isFullScreen ? 'Sair da tela cheia' : 'Expandir relatório'}
          >
            {isFullScreen ? (
              <>
                <Minimize2 className="w-3.5 h-3.5" strokeWidth={1.75} />
                <span>Restaurar</span>
              </>
            ) : (
              <>
                <Maximize2 className="w-3.5 h-3.5" strokeWidth={1.75} />
                <span>Tela Cheia</span>
              </>
            )}
          </button>
        </div>

        <div className="flex-1 w-full bg-[#F5F4F1] relative">
          <iframe
            title="Matriz de Cargos e Competências - Grupo Saritur"
            src={powerBiUrl}
            className="w-full h-full border-0"
            allowFullScreen={true}
          />
        </div>
      </div>

      {/* Guia Rápido de Treinamentos Obrigatórios por Cargo */}
      <div className="saritur-card p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-[#4E3205] flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#F37137]" strokeWidth={1.75} />
              Treinamentos Obrigatórios Mapeados por Cargo
            </h3>
            <p className="text-xs text-[#6B655D] mt-0.5">
              Estes requisitos alimentam automaticamente a auditoria semanal de novas admissões do SGQ.
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#8E887E]" strokeWidth={1.75} />
            <input
              type="text"
              value={cargoFilter}
              onChange={(e) => setCargoFilter(e.target.value)}
              placeholder="Filtrar por cargo ou treinamento..."
              className="w-full bg-[#FAF8F5] border border-[#E7E5E0] rounded-xl pl-9 pr-3 py-2 text-xs text-[#1F1A14] placeholder:text-[#8E887E] focus:ring-2 focus:ring-[#F37137]/30 focus:border-[#F37137] focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {cargosFiltrados.map((item, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl border border-[#E7E5E0] bg-[#FAF9F7] hover:bg-white hover:border-[#F37137]/35 transition space-y-3"
            >
              <div className="flex items-start justify-between gap-2 pb-2.5 border-b border-[#E7E5E0]/70">
                <div>
                  <h4 className="text-xs font-bold text-[#4E3205]">{item.cargo}</h4>
                  <span className="text-[11px] text-[#7A746B] font-medium">{item.setor}</span>
                </div>
                <span className="text-[11px] font-semibold text-[#4E3205] bg-[#FFFDF5] px-2.5 py-0.5 rounded-full border border-[#F6D317]/60 shrink-0">
                  {item.reciclagem}
                </span>
              </div>

              <div>
                <span className="text-[10px] uppercase tracking-wider font-semibold text-[#8E887E] block mb-2">
                  Grade de Cursos & GRDs Obrigatórios
                </span>
                <ul className="space-y-1.5">
                  {item.treinamentosObrigatorios.map((t, i) => (
                    <li
                      key={i}
                      className="text-xs text-[#4A433A] flex items-start gap-2 leading-snug"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#F37137] shrink-0 mt-0.5" strokeWidth={1.75} />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
