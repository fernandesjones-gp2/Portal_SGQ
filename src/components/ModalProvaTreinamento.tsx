import React, { useState, useEffect } from 'react';
import {
  GraduationCap,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Send,
  RotateCcw,
  BookOpen,
  Award,
  Info,
} from 'lucide-react';
import {
  ProvaTreinamento,
  ResultadoProvaTreinamento,
  ProcedimentoItem,
  UserProfile,
} from '../types';
import {
  gerarOuObterProvaParaTreinamento,
  obterGestorImediatoParaColaborador,
} from '../data/provasDataset';

interface ModalProvaTreinamentoProps {
  isOpen: boolean;
  onClose: () => void;
  treinamentoNome: string;
  colaboradorNome: string;
  colaboradorMatricula: string;
  colaboradorCargo: string;
  colaboradorSetor: string;
  colaboradorUnidade: string;
  procedimento?: ProcedimentoItem | null;
  descricaoProcesso?: string;
  onConcluirProva: (resultado: ResultadoProvaTreinamento) => void;
  currentUser?: UserProfile;
}

export const ModalProvaTreinamento: React.FC<ModalProvaTreinamentoProps> = ({
  isOpen,
  onClose,
  treinamentoNome,
  colaboradorNome,
  colaboradorMatricula,
  colaboradorCargo,
  colaboradorSetor,
  colaboradorUnidade,
  procedimento,
  descricaoProcesso,
  onConcluirProva,
}) => {
  const [prova, setProva] = useState<ProvaTreinamento | null>(null);
  const [respostas, setRespostas] = useState<Record<string, number>>({});
  const [declaracaoAceita, setDeclaracaoAceita] = useState(false);
  const [etapa, setEtapa] = useState<'questoes' | 'resultado'>('questoes');
  const [resultadoFinal, setResultadoFinal] = useState<ResultadoProvaTreinamento | null>(null);
  const [mostrarResumoProcesso, setMostrarResumoProcesso] = useState(false);
  const [erroValidacao, setErroValidacao] = useState<string | null>(null);

  const gestorImediato = obterGestorImediatoParaColaborador(
    colaboradorSetor,
    colaboradorCargo,
    colaboradorUnidade
  );

  useEffect(() => {
    if (isOpen && treinamentoNome) {
      const p = gerarOuObterProvaParaTreinamento(treinamentoNome, procedimento, descricaoProcesso);
      setProva(p);
      setRespostas({});
      setDeclaracaoAceita(false);
      setEtapa('questoes');
      setResultadoFinal(null);
      setErroValidacao(null);
    }
  }, [isOpen, treinamentoNome, procedimento, descricaoProcesso]);

  if (!isOpen || !prova) return null;

  const handleSelectAlternativa = (questaoId: string, alternativaIndex: number) => {
    setRespostas((prev) => ({
      ...prev,
      [questaoId]: alternativaIndex,
    }));
    setErroValidacao(null);
  };

  const handleFinalizarProva = (e: React.FormEvent) => {
    e.preventDefault();

    const totalQuestoes = prova.questoes.length;
    const respondidas = Object.keys(respostas).length;

    if (respondidas < totalQuestoes) {
      setErroValidacao(
        `Atenção: Você respondeu ${respondidas} de ${totalQuestoes} questões. Responda todas para finalizar.`
      );
      return;
    }

    if (!declaracaoAceita) {
      setErroValidacao(
        'Você precisa marcar a declaração de ciência e conscientização antes de enviar.'
      );
      return;
    }

    let acertos = 0;
    prova.questoes.forEach((q) => {
      if (respostas[q.id] === q.respostaCorreta) {
        acertos += 1;
      }
    });

    const notaPercentual = Math.round((acertos / totalQuestoes) * 100);
    const aprovado = notaPercentual >= prova.notaMinimaAprovacao;

    const novoResultado: ResultadoProvaTreinamento = {
      id: `res-prova-${Date.now()}`,
      colaboradorId: `colab-${colaboradorMatricula || 'user'}`,
      colaboradorNome,
      colaboradorMatricula,
      colaboradorCargo,
      colaboradorSetor,
      colaboradorUnidade,
      gestorImediatoNome: gestorImediato.nome,
      gestorImediatoEmail: gestorImediato.email,
      treinamentoNome: prova.treinamentoNome,
      procedimentoCodigo: prova.procedimentoCodigo,
      revisao: prova.revisao,
      dataRealizacao: new Date().toLocaleString('pt-BR'),
      totalQuestoes,
      acertos,
      notaPercentual,
      status: aprovado ? 'Aprovado' : 'Reprovado',
      respostasColaborador: respostas,
      declaracaoCienciaAceita: true,
      origem: 'Portal Web - Visão Geral',
    };

    setResultadoFinal(novoResultado);
    setEtapa('resultado');

    if (aprovado) {
      onConcluirProva(novoResultado);
    }
  };

  const handleRefazer = () => {
    setRespostas({});
    setDeclaracaoAceita(false);
    setEtapa('questoes');
    setResultadoFinal(null);
    setErroValidacao(null);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#1F1A14]/50 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-3xl w-full border border-[#E7E5E0] shadow-2xl overflow-hidden my-auto max-h-[95vh] flex flex-col">
        {/* Header */}
        <div className="bg-[#4E3205] px-6 py-4 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-white/10 text-[#F6D317] flex items-center justify-center">
              <GraduationCap className="w-5 h-5" strokeWidth={1.75} />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-bold text-[#F6D317] uppercase tracking-wider">
                  ISO 9001:2015 · Cláusula 7.2 & 7.3
                </span>
                <span className="bg-[#F37137] text-white text-[10px] px-2 py-0.5 rounded-full font-semibold tabular-nums">
                  Nota de Corte: {prova.notaMinimaAprovacao}%
                </span>
              </div>
              <h3 className="font-bold text-base text-white">
                Avaliação de Eficácia do Treinamento Operacional
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-white/70 hover:text-white text-lg font-bold p-1 transition"
          >
            ✕
          </button>
        </div>

        {/* Contexto */}
        <div className="bg-[#FAF8F5] border-b border-[#E7E5E0] p-4 sm:p-5 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="bg-white p-3.5 rounded-2xl border border-[#E7E5E0]">
              <span className="text-[10px] font-semibold text-[#8E887E] uppercase block mb-0.5">
                Colaborador em Avaliação
              </span>
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-[#4E3205] text-sm">{colaboradorNome}</span>
                <span className="text-[10px] font-semibold bg-[#FAF8F5] border border-[#E7E5E0] px-2 py-0.5 rounded-full text-[#6B655D] tabular-nums">
                  Mat: {colaboradorMatricula || 'N/I'}
                </span>
              </div>
              <p className="text-[11px] text-[#6B655D] mt-0.5">
                {colaboradorCargo} · {colaboradorSetor} ({colaboradorUnidade})
              </p>
            </div>

            <div className="bg-[#FFF5F0] p-3.5 rounded-2xl border border-[#F37137]/20">
              <span className="text-[10px] font-semibold text-[#C2410C] uppercase block mb-0.5">
                Gestor Imediato (Homologação)
              </span>
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-[#4E3205] text-sm">{gestorImediato.nome}</span>
                <span className="text-[10px] font-semibold bg-white border border-[#F37137]/25 text-[#C2410C] px-2 py-0.5 rounded-full">
                  ISO 7.2
                </span>
              </div>
              <p className="text-[11px] text-[#6B5D4D] mt-0.5">
                {gestorImediato.cargo} · {gestorImediato.email}
              </p>
            </div>
          </div>

          <div className="mt-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pt-3 border-t border-[#E7E5E0]">
            <div>
              <span className="text-[#7A746B] font-medium">Procedimento Associado:</span>{' '}
              <strong className="text-[#4E3205] font-bold">{prova.procedimentoCodigo}</strong> ·{' '}
              <span className="text-[#4A433A]">{prova.procedimentoTitulo}</span>{' '}
              <span className="inline-block bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-semibold px-2 py-0.5 rounded-full ml-1 tabular-nums">
                {prova.revisao}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setMostrarResumoProcesso(!mostrarResumoProcesso)}
              className="text-[#F37137] hover:text-[#C2410C] font-semibold flex items-center gap-1.5 transition"
            >
              <BookOpen className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>{mostrarResumoProcesso ? 'Ocultar Descrição' : 'Ver Descrição do Processo'}</span>
            </button>
          </div>

          {mostrarResumoProcesso && (
            <div className="mt-3 p-3.5 bg-[#FFFDF5] border border-[#F6D317]/60 rounded-2xl text-[#4E3205]">
              <span className="font-bold text-[11px] block mb-1">
                Resumo Normativo & Diretrizes Operacionais
              </span>
              <p className="text-[11px] leading-relaxed text-[#6B5D4D]">
                {prova.descricaoProcessoBase}
              </p>
            </div>
          )}
        </div>

        {/* Corpo */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          {etapa === 'questoes' ? (
            <form onSubmit={handleFinalizarProva} className="space-y-6">
              <div className="bg-[#FAF8F5] border border-[#E7E5E0] rounded-2xl p-4 flex items-start gap-3 text-xs text-[#4A433A]">
                <Info className="w-4 h-4 text-[#F37137] shrink-0 mt-0.5" strokeWidth={1.75} />
                <div>
                  <strong className="text-[#4E3205]">Regra de Conformidade:</strong> Para baixar a
                  pendência de treinamento no seu cadastro, obtenha no mínimo{' '}
                  <strong className="tabular-nums">{prova.notaMinimaAprovacao}% de acertos</strong>.
                  O resultado será enviado para homologação de{' '}
                  <strong className="text-[#4E3205]">{gestorImediato.nome}</strong>.
                </div>
              </div>

              {erroValidacao && (
                <div className="bg-red-50 border border-red-200 text-red-800 p-3.5 rounded-2xl text-xs font-semibold flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-red-600 shrink-0" strokeWidth={1.75} />
                  <span>{erroValidacao}</span>
                </div>
              )}

              <div className="space-y-5">
                {prova.questoes.map((q, qIndex) => {
                  const respondida = respostas[q.id] !== undefined;

                  return (
                    <div
                      key={q.id}
                      className={`p-5 rounded-2xl border transition ${
                        respondida
                          ? 'border-[#E7E5E0] bg-white'
                          : 'border-[#F37137]/30 bg-[#FFF5F0]/35'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <span className="text-[11px] font-semibold text-[#F37137] uppercase tracking-wide tabular-nums">
                          Questão {qIndex + 1} de {prova.questoes.length} · {q.topicoProcesso}
                        </span>
                        {respondida && (
                          <span className="text-[10px] font-semibold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200 flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3" strokeWidth={1.75} /> Respondida
                          </span>
                        )}
                      </div>

                      <h4 className="font-bold text-[#4E3205] text-xs sm:text-sm leading-snug mb-3">
                        {q.pergunta}
                      </h4>

                      <div className="space-y-2">
                        {q.alternativas.map((alt, altIndex) => {
                          const isSelected = respostas[q.id] === altIndex;
                          const letras = ['A', 'B', 'C', 'D'];

                          return (
                            <label
                              key={altIndex}
                              onClick={() => handleSelectAlternativa(q.id, altIndex)}
                              className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition text-xs ${
                                isSelected
                                  ? 'border-[#F37137] bg-[#FFF5F0] text-[#4E3205] font-semibold'
                                  : 'border-[#E7E5E0] hover:border-[#D6D3CD] hover:bg-[#FAF9F7] text-[#4A433A]'
                              }`}
                            >
                              <span
                                className={`w-5 h-5 rounded-full flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5 ${
                                  isSelected
                                    ? 'bg-[#F37137] text-white'
                                    : 'bg-[#FAF8F5] text-[#6B655D] border border-[#E7E5E0]'
                                }`}
                              >
                                {letras[altIndex]}
                              </span>
                              <span className="leading-relaxed">{alt}</span>
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="p-4 bg-[#FAF8F5] rounded-2xl border border-[#E7E5E0]">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={declaracaoAceita}
                    onChange={(e) => {
                      setDeclaracaoAceita(e.target.checked);
                      setErroValidacao(null);
                    }}
                    className="mt-1 w-4 h-4 accent-[#F37137] rounded border-[#D6D3CD]"
                  />
                  <span className="text-xs text-[#4A433A] leading-relaxed">
                    <strong className="text-[#4E3205]">
                      DECLARAÇÃO DE CIÊNCIA E CONSCIENTIZAÇÃO (ISO 9001:2015):
                    </strong>{' '}
                    Declaro que li, compreendi e estou ciente das diretrizes estabelecidas na{' '}
                    <strong>{prova.revisao}</strong> do <strong>{prova.procedimentoCodigo}</strong>,
                    comprometendo-me a aplicá-las na rotina da Saritur. Autorizo o envio desta
                    avaliação ao gestor <strong>{gestorImediato.nome}</strong>.
                  </span>
                </label>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full sm:w-auto px-5 py-2.5 bg-[#F5F4F1] hover:bg-[#ECE9E3] text-[#4E3205] font-semibold rounded-xl text-xs transition"
                >
                  Cancelar e Deixar Pendente
                </button>

                <button
                  type="submit"
                  className="w-full sm:w-auto px-6 py-2.5 bg-[#F37137] hover:bg-[#E05E25] text-white font-semibold rounded-xl shadow-sm text-xs flex items-center justify-center gap-2 transition"
                >
                  <Send className="w-4 h-4" strokeWidth={1.75} />
                  <span>Entregar Prova & Registrar Aceite</span>
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-6 py-2">
              {resultadoFinal && resultadoFinal.status === 'Aprovado' ? (
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 bg-emerald-50 text-emerald-600 border border-emerald-200 rounded-full mx-auto flex items-center justify-center">
                    <Award className="w-8 h-8" strokeWidth={1.75} />
                  </div>

                  <div>
                    <span className="bg-emerald-50 text-emerald-800 text-[11px] font-bold uppercase px-3 py-1 rounded-full border border-emerald-200">
                      Aprovado com Eficácia Comprovada
                    </span>
                    <h2 className="text-2xl font-bold text-[#4E3205] mt-2 tabular-nums">
                      Nota Obtida: {resultadoFinal.notaPercentual}%
                    </h2>
                    <p className="text-xs text-[#6B655D] mt-1 max-w-md mx-auto tabular-nums">
                      Você acertou <strong>{resultadoFinal.acertos}</strong> de{' '}
                      <strong>{resultadoFinal.totalQuestoes}</strong> questões (mínimo:{' '}
                      {prova.notaMinimaAprovacao}%).
                    </p>
                  </div>

                  <div className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-4 text-xs text-emerald-950 max-w-xl mx-auto text-left space-y-1.5">
                    <div className="flex items-center gap-2 font-bold text-emerald-900 text-sm">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" strokeWidth={1.75} />
                      <span>Pendência de treinamento baixada no SGQ!</span>
                    </div>
                    <p className="text-[11px] text-emerald-800 leading-relaxed">
                      Status atualizado para <strong>"Realizado / Conforme"</strong> e transmitido
                      para homologação de{' '}
                      <strong>
                        {gestorImediato.nome} ({gestorImediato.email})
                      </strong>
                      .
                    </p>
                  </div>

                  <div className="bg-[#FAF8F5] p-4 rounded-2xl border border-[#E7E5E0] text-left space-y-3">
                    <h5 className="font-bold text-xs text-[#4E3205]">
                      Gabarito e Justificativa Técnica do SGQ Saritur
                    </h5>
                    <div className="space-y-2">
                      {prova.questoes.map((q, idx) => (
                        <div
                          key={q.id}
                          className="bg-white p-3.5 rounded-xl border border-[#E7E5E0] text-xs"
                        >
                          <div className="flex items-center justify-between text-[11px] font-semibold text-[#7A746B] mb-1">
                            <span>Questão {idx + 1}</span>
                            <span className="text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full font-semibold">
                              Correta: {['A', 'B', 'C', 'D'][q.respostaCorreta]}
                            </span>
                          </div>
                          <p className="font-semibold text-[#4E3205] mb-1">{q.pergunta}</p>
                          <p className="text-[11px] text-[#6B655D] bg-[#FAF8F5] p-2.5 rounded-lg border border-[#E7E5E0]">
                            <strong className="text-[#4E3205]">Diretriz:</strong> {q.explicacao}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={onClose}
                    className="w-full sm:w-auto px-8 py-3 bg-[#4E3205] hover:bg-[#3A2403] text-white font-semibold rounded-xl shadow-sm text-xs transition"
                  >
                    Concluir e Voltar ao Painel
                  </button>
                </div>
              ) : (
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 bg-red-50 text-red-600 border border-red-200 rounded-full mx-auto flex items-center justify-center">
                    <XCircle className="w-8 h-8" strokeWidth={1.75} />
                  </div>

                  <div>
                    <span className="bg-red-50 text-red-800 text-[11px] font-bold uppercase px-3 py-1 rounded-full border border-red-200">
                      Nota Insuficiente para Aprovação
                    </span>
                    <h2 className="text-2xl font-bold text-[#4E3205] mt-2 tabular-nums">
                      Nota Obtida: {resultadoFinal?.notaPercentual}%
                    </h2>
                    <p className="text-xs text-[#6B655D] mt-1 max-w-md mx-auto tabular-nums">
                      Você acertou <strong>{resultadoFinal?.acertos}</strong> de{' '}
                      <strong>{resultadoFinal?.totalQuestoes}</strong> questões. Nota mínima:{' '}
                      <strong>{prova.notaMinimaAprovacao}%</strong>.
                    </p>
                  </div>

                  <div className="bg-red-50/70 border border-red-200 rounded-2xl p-4 text-xs text-red-950 max-w-xl mx-auto text-left space-y-1.5">
                    <div className="flex items-center gap-2 font-bold text-red-900 text-sm">
                      <AlertTriangle className="w-5 h-5 text-red-600 shrink-0" strokeWidth={1.75} />
                      <span>A pendência continua ativa no seu cadastro</span>
                    </div>
                    <p className="text-[11px] text-red-800 leading-relaxed">
                      Conforme requisitos da ISO 9001:2015, releia as diretrizes do procedimento
                      antes de realizar uma nova tentativa.
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={onClose}
                      className="w-full sm:w-auto px-5 py-2.5 bg-[#F5F4F1] hover:bg-[#ECE9E3] text-[#4E3205] font-semibold rounded-xl text-xs transition"
                    >
                      Fechar e Estudar Procedimento
                    </button>
                    <button
                      type="button"
                      onClick={handleRefazer}
                      className="w-full sm:w-auto px-6 py-2.5 bg-[#F37137] hover:bg-[#E05E25] text-white font-semibold rounded-xl shadow-sm text-xs flex items-center justify-center gap-2 transition"
                    >
                      <RotateCcw className="w-4 h-4" strokeWidth={1.75} />
                      <span>Tentar Novamente</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
