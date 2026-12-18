import React from 'react';
import {
  Bell,
  X,
  CheckCircle2,
  Clock,
  ArrowRight,
  BookOpen,
  ClipboardList,
  ShieldAlert,
  SlidersHorizontal,
  Megaphone,
  GraduationCap,
} from 'lucide-react';
import { NavSection } from '../types';

export interface NotificationItem {
  id: string;
  titulo: string;
  descricao: string;
  tipo:
    | 'procedimento'
    | 'formulario'
    | 'risco_vencido'
    | 'calibracao_vencida'
    | 'informativo'
    | 'treinamento';
  data: string;
  linkSection: NavSection;
  urgencia: 'alta' | 'media' | 'baixa';
}

interface NotificationsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: NotificationItem[];
  onNavigateSection: (section: NavSection) => void;
  onClearAll: () => void;
}

export const NotificationsDrawer: React.FC<NotificationsDrawerProps> = ({
  isOpen,
  onClose,
  notifications,
  onNavigateSection,
  onClearAll,
}) => {
  if (!isOpen) return null;

  const iconByType = {
    procedimento: BookOpen,
    formulario: ClipboardList,
    risco_vencido: ShieldAlert,
    calibracao_vencida: SlidersHorizontal,
    informativo: Megaphone,
    treinamento: GraduationCap,
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#1F1A14]/45 backdrop-blur-xs flex justify-end">
      <div className="bg-white w-full max-w-md h-full shadow-2xl flex flex-col border-l border-[#E7E5E0]">
        {/* Header */}
        <div className="px-5 py-4 bg-[#4E3205] text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-white/10 text-[#F6D317] flex items-center justify-center">
              <Bell className="w-4 h-4" strokeWidth={1.75} />
            </span>
            <div>
              <h3 className="font-bold text-sm">Central de Notificações SGQ</h3>
              <p className="text-[11px] text-white/75 tabular-nums">
                {notifications.length} alertas e solicitações pendentes
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-white/70 hover:text-white hover:bg-white/10 transition"
          >
            <X className="w-5 h-5" strokeWidth={1.75} />
          </button>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#F8F8F7]">
          {notifications.length === 0 ? (
            <div className="text-center py-14 text-[#7A746B] text-xs">
              <CheckCircle2 className="w-9 h-9 text-emerald-600 mx-auto mb-2.5 opacity-80" strokeWidth={1.75} />
              <p className="font-semibold text-[#4E3205]">Tudo em dia!</p>
              <p className="text-[11px] mt-1">
                Nenhuma notificação ou pendência urgente no momento.
              </p>
            </div>
          ) : (
            notifications.map((n) => {
              const Icon = iconByType[n.tipo] || Bell;
              const isHigh = n.urgencia === 'alta';

              return (
                <div
                  key={n.id}
                  onClick={() => {
                    onNavigateSection(n.linkSection);
                    onClose();
                  }}
                  className={`p-4 rounded-2xl border text-xs cursor-pointer transition hover:shadow-sm flex flex-col gap-2 ${
                    isHigh
                      ? 'bg-white border-red-200/90 hover:border-red-300'
                      : 'bg-white border-[#E7E5E0] hover:border-[#F37137]/40'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-bold text-[#4E3205] flex items-center gap-2 leading-snug">
                      <Icon
                        className={`w-4 h-4 shrink-0 ${
                          isHigh ? 'text-red-600' : 'text-[#F37137]'
                        }`}
                        strokeWidth={1.75}
                      />
                      {n.titulo}
                    </span>

                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded-full shrink-0 ${
                        isHigh
                          ? 'bg-red-50 text-red-700 border border-red-200'
                          : 'bg-[#FAF8F5] text-[#6B655D] border border-[#E7E5E0]'
                      }`}
                    >
                      {isHigh ? 'Urgente' : 'Informativo'}
                    </span>
                  </div>

                  <p className="text-[#6B655D] text-xs leading-relaxed">{n.descricao}</p>

                  <div className="flex items-center justify-between text-[11px] text-[#8E887E] pt-2 border-t border-[#E7E5E0]/70">
                    <span className="flex items-center gap-1 tabular-nums">
                      <Clock className="w-3 h-3" strokeWidth={1.75} />
                      {n.data}
                    </span>
                    <span className="font-semibold text-[#F37137] flex items-center gap-1">
                      Abrir Módulo
                      <ArrowRight className="w-3 h-3" strokeWidth={1.75} />
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-[#E7E5E0] bg-white flex items-center justify-between">
          <button
            onClick={() => {
              onNavigateSection('central-qualidade');
              onClose();
            }}
            className="text-xs font-semibold text-[#F37137] hover:text-[#C2410C] transition"
          >
            Abrir Central Completa
          </button>

          <button
            onClick={onClearAll}
            className="text-xs font-medium text-[#7A746B] hover:text-[#4E3205] transition"
          >
            Marcar lidas
          </button>
        </div>
      </div>
    </div>
  );
};
