import React from 'react';
import {
  LayoutDashboard,
  FileText,
  ClipboardList,
  ShieldAlert,
  SlidersHorizontal,
  TableProperties,
  GraduationCap,
  Newspaper,
  CheckCircle2,
  ExternalLink,
  Activity,
} from 'lucide-react';
import { NavSection } from '../types';

interface SidebarProps {
  activeSection: NavSection;
  setActiveSection: (section: NavSection) => void;
  pendingCount: number;
  expiredRisksCount: number;
  expiredCalibrationsCount: number;
  trainingPendingCount: number;
  healthPercentage?: number;
  documentalHealthPercentage?: number;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeSection,
  setActiveSection,
  pendingCount,
  expiredRisksCount,
  expiredCalibrationsCount,
  trainingPendingCount,
  healthPercentage = 86,
  documentalHealthPercentage = 88,
}) => {
  const menuItems: {
    id: NavSection;
    label: string;
    description: string;
    icon: React.ElementType;
    badge?: number;
    badgeTone?: 'alert' | 'warn' | 'accent';
  }[] = [
    {
      id: 'dashboard',
      label: 'Visão Geral',
      description: 'Painel executivo do SGQ',
      icon: LayoutDashboard,
    },
    {
      id: 'procedimentos',
      label: 'Procedimentos Padrões',
      description: "Book's, GRD's e Políticas",
      icon: FileText,
    },
    {
      id: 'formularios',
      label: 'Formulários do SGQ',
      description: 'Modelos, alterações e exclusões',
      icon: ClipboardList,
    },
    {
      id: 'riscos',
      label: 'Gestão de Riscos',
      description: 'Matriz Asana e planos de ação',
      icon: ShieldAlert,
      badge: expiredRisksCount > 0 ? expiredRisksCount : undefined,
      badgeTone: 'alert',
    },
    {
      id: 'calibracao',
      label: 'Calibração RBC',
      description: 'Certificados, OS e vencimentos',
      icon: SlidersHorizontal,
      badge: expiredCalibrationsCount > 0 ? expiredCalibrationsCount : undefined,
      badgeTone: 'warn',
    },
    {
      id: 'matriz-competencias',
      label: 'Matriz de Competências',
      description: 'Power BI oficial e requisitos',
      icon: TableProperties,
    },
    {
      id: 'treinamentos',
      label: 'Treinamentos',
      description: 'Auditoria semanal de admissões',
      icon: GraduationCap,
      badge: trainingPendingCount > 0 ? trainingPendingCount : undefined,
      badgeTone: 'accent',
    },
    {
      id: 'informativos',
      label: 'Informativos SGQ',
      description: 'Divulgações e modelos editáveis',
      icon: Newspaper,
    },
    {
      id: 'central-qualidade',
      label: 'Central de Validações',
      description: 'Aprovações e pareceres técnicos',
      icon: CheckCircle2,
      badge: pendingCount > 0 ? pendingCount : undefined,
      badgeTone: 'alert',
    },
  ];

  return (
    <aside className="w-full md:w-[276px] bg-white rounded-2xl border border-[#E7E5E0] shadow-[0_1px_3px_rgba(78,50,5,0.03),0_8px_24px_-12px_rgba(78,50,5,0.06)] flex flex-col shrink-0 self-start md:sticky md:top-24 overflow-hidden">
      <div className="px-5 pt-5 pb-4 border-b border-[#EFECE7]">
        <p className="text-[11px] font-medium text-[#8C857B]">Navegação</p>
        <h2 className="text-sm font-semibold text-[#4E3205] mt-0.5">Módulos do Portal</h2>
      </div>

      <nav className="p-3 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;

          return (
            <button
              key={item.id}
              type="button"
              id={`nav-${item.id}`}
              onClick={() => setActiveSection(item.id)}
              className={`w-full text-left px-3 py-2.5 rounded-xl transition-all duration-200 flex items-center justify-between group cursor-pointer ${
                isActive
                  ? 'bg-[#FFF5F0] text-[#4E3205] font-semibold ring-1 ring-[#F37137]/25'
                  : 'text-[#5C554C] hover:bg-[#FAF9F7] hover:text-[#1F1A14]'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className={`p-2 rounded-lg transition-colors duration-200 shrink-0 ${
                    isActive
                      ? 'bg-[#F37137] text-white shadow-[0_2px_8px_-2px_rgba(243,113,55,0.45)]'
                      : 'bg-[#F5F4F1] text-[#6E665C] group-hover:bg-[#EFECE7] group-hover:text-[#4E3205]'
                  }`}
                >
                  <Icon strokeWidth={1.75} className="w-4 h-4 shrink-0" />
                </div>
                <div className="min-w-0">
                  <p className="text-[13px] truncate leading-tight">{item.label}</p>
                  <p className="text-[11px] text-[#8C857B] font-normal truncate leading-tight mt-0.5">
                    {item.description}
                  </p>
                </div>
              </div>

              {item.badge !== undefined && (
                <span
                  className={`text-[11px] px-2 py-0.5 rounded-full text-center min-w-5 font-semibold tabular-nums ml-2 shrink-0 ${
                    item.badgeTone === 'alert'
                      ? 'bg-[#FEF2F2] text-[#B91C1C]'
                      : item.badgeTone === 'warn'
                      ? 'bg-[#FFFBEB] text-[#92400E]'
                      : 'bg-[#FFF5F0] text-[#C2410C]'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Widget Saúde Integrada - Minimalista Claro */}
      <div className="mx-3 my-2 p-4 rounded-2xl bg-[#FAF8F5] border border-[#E7E5E0] space-y-3">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-[#4E3205]">Saúde Integrada</span>
          <span className="text-[11px] font-medium text-[#16A34A]">Auditado</span>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <div className="bg-white p-3 rounded-xl border border-[#EFECE7] space-y-1.5">
            <div className="flex items-center justify-between text-[11px] text-[#8C857B]">
              <span>Documental</span>
              <FileText strokeWidth={1.75} className="w-3.5 h-3.5 text-[#F37137]" />
            </div>
            <div className="text-xl font-bold text-[#4E3205] tabular-nums leading-none">
              {documentalHealthPercentage}%
            </div>
            <div className="w-full bg-[#EFECE7] rounded-full h-1.5 overflow-hidden">
              <div
                className="h-full bg-[#F37137] rounded-full transition-all duration-500"
                style={{ width: `${Math.min(100, Math.max(5, documentalHealthPercentage))}%` }}
              />
            </div>
          </div>

          <div className="bg-white p-3 rounded-xl border border-[#EFECE7] space-y-1.5">
            <div className="flex items-center justify-between text-[11px] text-[#8C857B]">
              <span>Global SGQ</span>
              <Activity strokeWidth={1.75} className="w-3.5 h-3.5 text-[#4E3205]" />
            </div>
            <div className="text-xl font-bold text-[#4E3205] tabular-nums leading-none">
              {healthPercentage}%
            </div>
            <div className="w-full bg-[#EFECE7] rounded-full h-1.5 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#F37137] to-[#F6D317] rounded-full transition-all duration-500"
                style={{ width: `${Math.min(100, Math.max(5, healthPercentage))}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Footer link */}
      <div className="p-4 border-t border-[#EFECE7] bg-[#FAF9F7] space-y-2.5">
        <div className="flex items-center justify-between text-[11px] text-[#5C554C]">
          <span>Sincronização</span>
          <span className="font-medium text-[#16A34A]">Em dia · Drive</span>
        </div>
        <a
          href="https://app.powerbi.com/view?r=eyJrIjoiMWZjMDg4OTYtYWNiOC00N2Y3LTg0Y2EtM2JlMGY0ZWU3MGU3IiwidCI6ImQ5YTAyYzIxLTM3MDAtNGMxMC1hODYzLWVlODZiNTU2MDI4NCJ9"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 w-full py-2 px-3 bg-white hover:bg-[#F5F4F1] rounded-xl border border-[#E7E5E0] text-[#4E3205] text-xs font-medium transition-colors"
        >
          <span>Abrir Power BI Externo</span>
          <ExternalLink strokeWidth={1.75} className="w-3.5 h-3.5 text-[#8C857B]" />
        </a>
      </div>
    </aside>
  );
};
