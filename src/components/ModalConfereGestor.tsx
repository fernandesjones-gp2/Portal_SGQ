import React, { useState } from 'react';
import {
  CheckCircle2,
  UserCheck,
  BookOpen,
} from 'lucide-react';
import { ResultadoProvaTreinamento, UserProfile, ProvaTreinamento } from '../types';

interface ModalConfereGestorProps {
  isOpen: boolean;
  onClose: () => void;
  resultado?: ResultadoProvaTreinamento | null;
  provaPreview?: ProvaTreinamento | null;
  onSalvarVisto?: (resultadoId: string, observacao: string) => void;
  onAprovarProvaProcedimento?: (provaId: string) => void;
  currentUser: UserProfile;
}

export const ModalConfereGestor: React.FC<ModalConfereGestorProps> = ({
  isOpen,
  onClose,
  resultado,
  provaPreview,
  onSalvarVisto,
  onAprovarProvaProcedimento,
}) => {
  const [observacaoVisto, setObservacaoVisto] = useState('');
  const [sucesso, setSucesso] = useState(false);

  if (!isOpen) return null;

  if (resultado) {
    const handleConfirmarVisto = (e: React.FormEvent) => {
      e.preventDefault();
      if (onSalvarVisto) {
        onSalvarVisto(
          resultado.id,
          observacaoVisto || 'Eficácia do treinamento verificada e aprovada pelo gestor imediato.'
        );
      }
      setSucesso(true);
      setTimeout(() => {
        setSucesso(false);
        onClose();
      }, 2000);
    };

    return (
      <div className="fixed inset-0 z-50 bg-[#1F1A14]/50 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
        <div className="bg-white rounded-3xl max-w-2xl w-full border border-[#E7E5E0] shadow-2xl overflow-hidden my-auto">
          <div className="bg-[#4E3205] px-6 py-4 text-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-xl bg-white/10 text-[#F6D317] flex items-center justify-center">
                <UserCheck className="w-5 h-5" strokeWidth={1.75} />
              </span>
              <div>
                <span className="text-[10px] font-bold text-[#F6D317] uppercase tracking-wider">
                  ISO 9001:2015 · Cláusula 7.2 (Homologação do Gestor)
                </span>
                <h3 className="font-bold text-base text-white">
                  Confere do Gestor · Homologação de Eficácia
                </h3>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-white/70 hover:text-white text-lg font-bold p-1"
            >
              ✕
            </button>
          </div>

          <div className="p-6 space-y-5 text-xs">
            <div className="bg-[#FAF8F5] p-4 rounded-2xl border border-[#E7E5E0] space-y-3">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] font-semibold text-[#8E887E] uppercase">
                    Colaborador
                  </span>
                  <h4 className="font-bold text-[#4E3205] text-sm">{resultado.colaboradorNome}</h4>
                  <p className="text-[11px] text-[#6B655D]">
                    {resultado.colaboradorCargo} · {resultado.colaboradorSetor} (
                    {resultado.colaboradorUnidade})
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-semibold text-[#8E887E] uppercase">
                    Nota na Prova
                  </span>
                  <div className="flex items-center justify-end gap-1.5 mt-0.5">
                    <span className="text-2xl font-bold text-emerald-700 tabular-nums">
                      {resultado.notaPercentual}%
                    </span>
                    <span className="bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-semibold px-2 py-0.5 rounded-full">
                      {resultado.status}
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-[#E7E5E0] text-[11px]">
                <div>
                  <span className="text-[#7A746B]">Treinamento / Procedimento:</span>
                  <p className="font-semibold text-[#4E3205] mt-0.5">
                    {resultado.procedimentoCodigo} ({resultado.revisao})
                  </p>
                </div>
                <div>
                  <span className="text-[#7A746B]">Data / Hora de Realização:</span>
                  <p className="font-semibold text-[#4E3205] mt-0.5 tabular-nums">
                    {resultado.dataRealizacao}
                  </p>
                </div>
              </div>
            </div>

            {resultado.vistoGestor?.homologado ? (
              <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-2xl space-y-1.5 text-emerald-950">
                <div className="flex items-center gap-2 font-bold text-emerald-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" strokeWidth={1.75} />
                  <span>Visto Registrado por {resultado.vistoGestor.gestorNome}</span>
                </div>
                <p className="text-[11px] text-emerald-700 tabular-nums">
                  Data do Confere: {resultado.vistoGestor.dataVisto}
                </p>
                {resultado.vistoGestor.observacao && (
                  <p className="text-[11px] bg-white p-3 rounded-xl border border-emerald-200 text-[#4A433A] mt-1">
                    "{resultado.vistoGestor.observacao}"
                  </p>
                )}
              </div>
            ) : sucesso ? (
              <div className="p-5 bg-emerald-50 border border-emerald-200 rounded-2xl text-center space-y-1.5 text-emerald-950">
                <CheckCircle2 className="w-7 h-7 text-emerald-600 mx-auto" strokeWidth={1.75} />
                <h5 className="font-bold text-sm text-emerald-900">
                  Confere Registrado com Sucesso!
                </h5>
                <p className="text-[11px] text-emerald-700">
                  Evidência de eficácia homologada na base de auditoria ISO 9001.
                </p>
              </div>
            ) : (
              <form onSubmit={handleConfirmarVisto} className="space-y-4">
                <div>
                  <label className="block font-semibold text-[#4E3205] mb-1.5">
                    Parecer / Visto do Gestor Imediato:
                  </label>
                  <textarea
                    rows={3}
                    value={observacaoVisto}
                    onChange={(e) => setObservacaoVisto(e.target.value)}
                    placeholder="Ex: Confirmo que o colaborador realizou a avaliação de eficácia e aplica corretamente as rotinas operacionais."
                    className="w-full bg-[#FAF8F5] border border-[#E7E5E0] rounded-xl p-3 text-xs focus:ring-2 focus:ring-[#F37137]/30 focus:border-[#F37137] focus:bg-white focus:outline-none"
                  />
                  <span className="text-[11px] text-[#7A746B] mt-1 block">
                    Ao dar o confere, você atesta a eficácia prática do treinamento para a auditoria.
                  </span>
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 bg-[#F5F4F1] hover:bg-[#ECE9E3] text-[#4E3205] font-semibold rounded-xl text-xs transition"
                  >
                    Fechar
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl text-xs flex items-center gap-1.5 shadow-sm transition"
                  >
                    <CheckCircle2 className="w-4 h-4" strokeWidth={1.75} />
                    <span>Dar Confere da Liderança</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (provaPreview) {
    const handleAprovarProva = () => {
      if (onAprovarProvaProcedimento) {
        onAprovarProvaProcedimento(provaPreview.id);
      }
      setSucesso(true);
      setTimeout(() => {
        setSucesso(false);
        onClose();
      }, 1800);
    };

    return (
      <div className="fixed inset-0 z-50 bg-[#1F1A14]/50 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
        <div className="bg-white rounded-3xl max-w-3xl w-full border border-[#E7E5E0] shadow-2xl overflow-hidden my-auto max-h-[90vh] flex flex-col">
          <div className="bg-[#4E3205] px-6 py-4 text-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-xl bg-white/10 text-[#F6D317] flex items-center justify-center">
                <BookOpen className="w-5 h-5" strokeWidth={1.75} />
              </span>
              <div>
                <span className="text-[10px] font-bold text-[#F6D317] uppercase tracking-wider">
                  Geração Automática de Prova pelo Portal SGQ
                </span>
                <h3 className="font-bold text-base text-white">
                  Confere de Perguntas · {provaPreview.procedimentoCodigo}
                </h3>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-white/70 hover:text-white text-lg font-bold p-1"
            >
              ✕
            </button>
          </div>

          <div className="p-5 sm:p-6 overflow-y-auto space-y-4 text-xs">
            <div className="bg-[#FFF5F0] p-4 rounded-2xl border border-[#F37137]/20">
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-sm text-[#4E3205]">
                  {provaPreview.procedimentoTitulo}
                </span>
                <span className="bg-white px-2.5 py-0.5 rounded-full font-semibold text-[#C2410C] border border-[#F37137]/25 tabular-nums">
                  {provaPreview.revisao}
                </span>
              </div>
              <p className="text-[11px] text-[#6B655D] mt-1 leading-relaxed">
                {provaPreview.descricaoProcessoBase}
              </p>
            </div>

            <div className="space-y-3">
              <h5 className="font-bold text-[#4E3205] text-xs tabular-nums">
                Questões Geradas Automaticamente ({provaPreview.questoes.length})
              </h5>
              {provaPreview.questoes.map((q, idx) => (
                <div
                  key={q.id}
                  className="p-3.5 bg-[#FAF8F5] rounded-2xl border border-[#E7E5E0] space-y-2"
                >
                  <div className="flex items-center justify-between gap-2 font-semibold text-xs text-[#4E3205]">
                    <span>
                      Questão {idx + 1}: {q.pergunta}
                    </span>
                    <span className="text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full font-semibold border border-emerald-200 text-[10px] shrink-0">
                      Gabarito: {['A', 'B', 'C', 'D'][q.respostaCorreta]}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px] text-[#6B655D]">
                    {q.alternativas.map((alt, i) => (
                      <div
                        key={i}
                        className={`p-2 rounded-xl ${
                          i === q.respostaCorreta
                            ? 'bg-emerald-50 border border-emerald-200 font-semibold text-emerald-900'
                            : 'bg-white border border-[#E7E5E0]'
                        }`}
                      >
                        {['A', 'B', 'C', 'D'][i]}) {alt}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {sucesso ? (
              <div className="p-3.5 bg-emerald-50 text-emerald-800 font-semibold rounded-2xl text-center border border-emerald-200">
                Prova Homologada pelo Gestor com Sucesso!
              </div>
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#E7E5E0]">
                <span className="text-[#7A746B] text-[11px]">
                  O gestor confere o conteúdo e os colaboradores realizam a prova.
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={onClose}
                    className="px-4 py-2 bg-[#F5F4F1] hover:bg-[#ECE9E3] text-[#4E3205] font-semibold rounded-xl transition"
                  >
                    Fechar
                  </button>
                  <button
                    onClick={handleAprovarProva}
                    className="px-5 py-2 bg-[#F37137] hover:bg-[#E05E25] text-white font-semibold rounded-xl shadow-xs transition flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-4 h-4" strokeWidth={1.75} />
                    <span>Validar Prova</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return null;
};
