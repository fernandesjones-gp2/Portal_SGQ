import React, { useState, useMemo } from 'react';
import {
  X,
  ShieldPlus,
  Layers,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { RiscoItem, NivelRisco, TratativaRisco } from '../../types';

interface NovoRiscoModalProps {
  unidades: string[];
  onClose: () => void;
  onSave: (novoRisco: RiscoItem) => void;
}

const SETORES_SARITUR = [
  'Almoxarifado',
  'Departamento Pessoal',
  'Gerência',
  'Manutenção',
  'Recursos Humanos',
  'SOMMA',
  'Tráfego',
  'Qualidade',
  'Monitoramento',
  'Tecnologia da Informação',
];

export const NovoRiscoModal: React.FC<NovoRiscoModalProps> = ({
  unidades,
  onClose,
  onSave,
}) => {
  const [unidade, setUnidade] = useState<string>(
    unidades.find((u) => u !== 'Todas as Unidades') || 'Duval de Barros'
  );
  const [setor, setSetor] = useState<string>('Manutenção');
  const [processoCritico, setProcessoCritico] = useState<string>('');
  const [riscoRelacionado, setRiscoRelacionado] = useState<string>('');
  const [consequencia, setConsequencia] = useState<string>('');
  const [prevencao, setPrevencao] = useState<string>('');
  const [mitigacao, setMitigacao] = useState<string>('');

  const [gravidade, setGravidade] = useState<number>(3);
  const [urgencia, setUrgencia] = useState<number>(3);
  const [tendencia, setTendencia] = useState<number>(3);

  const [deteccao, setDeteccao] = useState<number>(2);
  const [classificacao, setClassificacao] = useState<number>(2);
  const [frequencia, setFrequencia] = useState<number>(2);

  const [abrirAsana, setAbrirAsana] = useState<boolean>(false);
  const [planoAcaoDescricao, setPlanoAcaoDescricao] = useState<string>('');
  const [responsavelAcao, setResponsavelAcao] = useState<string>('');
  const [emailResponsavel] = useState<string>('');
  const [dataLimite, setDataLimite] = useState<string>(
    new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
  );

  const gutTotal = gravidade * urgencia * tendencia;
  const npr = deteccao * classificacao * frequencia;

  const nivelRisco: NivelRisco = useMemo(() => {
    if (npr >= 12 || gutTotal >= 60) return 'Crítico';
    if (npr >= 8 || gutTotal >= 40) return 'Alto';
    if (npr >= 4 || gutTotal >= 20) return 'Médio';
    return 'Baixo';
  }, [npr, gutTotal]);

  const tratativaSugerida: TratativaRisco = useMemo(() => {
    if (npr >= 8 || gutTotal >= 48) return 'ABRIR PLANO DE AÇÃO';
    return 'ACOMPANHAR';
  }, [npr, gutTotal]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const idRandom = Math.floor(1000 + Math.random() * 9000);
    const prefixoSetor = setor.substring(0, 3).toUpperCase();
    const codigo = `RSK-${prefixoSetor}-${idRandom}`;

    const novoRisco: RiscoItem = {
      id: `rsk-${Date.now()}`,
      codigo,
      unidade,
      setor,
      processo: processoCritico.trim(),
      processoCritico: processoCritico.trim(),
      riscoRelacionado: riscoRelacionado.trim(),
      descricaoRisco: riscoRelacionado.trim(),
      consequencia: consequencia.trim(),
      prevencao: prevencao.trim(),
      mitigacao: mitigacao.trim(),
      gravidade,
      urgencia,
      tendencia,
      gutTotal,
      deteccao,
      classificacao,
      frequencia,
      npr,
      nivelRisco,
      tratativa:
        abrirAsana || tratativaSugerida === 'ABRIR PLANO DE AÇÃO'
          ? 'ABRIR PLANO DE AÇÃO'
          : tratativaSugerida,
      temPlanoAcao: abrirAsana || tratativaSugerida === 'ABRIR PLANO DE AÇÃO',
      planoAcaoDescricao: planoAcaoDescricao.trim() || undefined,
      responsavelAcao: responsavelAcao.trim() || 'Gestão da Qualidade',
      emailResponsavel: emailResponsavel.trim() || 'tatiane.vilanova@saritur.com.br',
      dataLimite,
      status: 'Identificado',
      idAsana: abrirAsana ? `ASN-${Math.floor(100000 + Math.random() * 900000)}` : undefined,
      linkAsana: abrirAsana ? `https://app.asana.com/0/saritur-sgq` : undefined,
    };

    onSave(novoRisco);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1F1A14]/50 backdrop-blur-xs">
      <div className="bg-white rounded-3xl shadow-2xl border border-[#E7E5E0] max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 flex items-center justify-between bg-[#4E3205] text-white">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-white/10 text-[#F6D317] flex items-center justify-center">
              <ShieldPlus className="w-5 h-5" strokeWidth={1.75} />
            </span>
            <div>
              <h2 className="text-base font-bold">
                Novo Levantamento de Risco & Diagnóstico (SGI 676/17)
              </h2>
              <p className="text-xs text-white/75">
                Preencha os dados do processo e avalie os índices GUT e NPR
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-xl transition"
          >
            <X className="w-5 h-5" strokeWidth={1.75} />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-[#4E3205] mb-1.5">
                Unidade Operacional *
              </label>
              <select
                value={unidade}
                onChange={(e) => setUnidade(e.target.value)}
                className="w-full bg-[#FAF8F5] border border-[#E7E5E0] rounded-xl px-3 py-2 text-xs text-[#4E3205] font-semibold focus:ring-2 focus:ring-[#F37137]/30 focus:border-[#F37137] focus:outline-none"
              >
                {unidades
                  .filter((u) => u !== 'Todas as Unidades')
                  .map((u) => (
                    <option key={u} value={u}>
                      {u}
                    </option>
                  ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-[#4E3205] mb-1.5">
                Setor / Departamento *
              </label>
              <select
                value={setor}
                onChange={(e) => setSetor(e.target.value)}
                className="w-full bg-[#FAF8F5] border border-[#E7E5E0] rounded-xl px-3 py-2 text-xs text-[#4E3205] font-semibold focus:ring-2 focus:ring-[#F37137]/30 focus:border-[#F37137] focus:outline-none"
              >
                {SETORES_SARITUR.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-[#4E3205] mb-1.5">
              Processo Crítico *
            </label>
            <input
              type="text"
              required
              value={processoCritico}
              onChange={(e) => setProcessoCritico(e.target.value)}
              placeholder="Ex: Manutenção Preventiva do Sistema Pneumático"
              className="w-full bg-[#FAF8F5] border border-[#E7E5E0] rounded-xl px-3 py-2 text-xs text-[#1F1A14] focus:ring-2 focus:ring-[#F37137]/30 focus:border-[#F37137] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-[#4E3205] mb-1.5">
              Risco Relacionado ao Processo *
            </label>
            <textarea
              required
              rows={2}
              value={riscoRelacionado}
              onChange={(e) => setRiscoRelacionado(e.target.value)}
              placeholder="Ex: Falha de válvula moduladora por contaminação de óleo no circuito de ar..."
              className="w-full bg-[#FAF8F5] border border-[#E7E5E0] rounded-xl px-3 py-2 text-xs text-[#1F1A14] focus:ring-2 focus:ring-[#F37137]/30 focus:border-[#F37137] focus:outline-none resize-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-[#4E3205] mb-1.5">
                Consequência
              </label>
              <input
                type="text"
                value={consequencia}
                onChange={(e) => setConsequencia(e.target.value)}
                placeholder="Parada em via, atraso..."
                className="w-full bg-[#FAF8F5] border border-[#E7E5E0] rounded-xl px-3 py-2 text-xs text-[#1F1A14] focus:ring-2 focus:ring-[#F37137]/30 focus:border-[#F37137] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-[#4E3205] mb-1.5">
                Prevenção
              </label>
              <input
                type="text"
                value={prevencao}
                onChange={(e) => setPrevencao(e.target.value)}
                placeholder="Checklist diário, GRD..."
                className="w-full bg-[#FAF8F5] border border-[#E7E5E0] rounded-xl px-3 py-2 text-xs text-[#1F1A14] focus:ring-2 focus:ring-[#F37137]/30 focus:border-[#F37137] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-[#4E3205] mb-1.5">
                Mitigação
              </label>
              <input
                type="text"
                value={mitigacao}
                onChange={(e) => setMitigacao(e.target.value)}
                placeholder="Substituição rápida..."
                className="w-full bg-[#FAF8F5] border border-[#E7E5E0] rounded-xl px-3 py-2 text-xs text-[#1F1A14] focus:ring-2 focus:ring-[#F37137]/30 focus:border-[#F37137] focus:outline-none"
              />
            </div>
          </div>

          {/* Matriz GUT & NPR */}
          <div className="p-4 rounded-2xl bg-[#4E3205] text-white space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-white/85 flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-[#F6D317]" strokeWidth={1.75} />
                Matriz Metodológica (Cálculo Automático)
              </span>
              <span className="text-[11px] font-bold text-[#F6D317] tabular-nums">
                GUT: {gutTotal} · NPR: {npr} ({nivelRisco})
              </span>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-[10px] text-white/80 mb-1 tabular-nums">
                  Gravidade (1-5): <strong className="text-white">{gravidade}</strong>
                </label>
                <input
                  type="range"
                  min="1"
                  max="5"
                  value={gravidade}
                  onChange={(e) => setGravidade(Number(e.target.value))}
                  className="w-full accent-[#F6D317] cursor-pointer"
                />
              </div>

              <div>
                <label className="block text-[10px] text-white/80 mb-1 tabular-nums">
                  Urgência (1-5): <strong className="text-white">{urgencia}</strong>
                </label>
                <input
                  type="range"
                  min="1"
                  max="5"
                  value={urgencia}
                  onChange={(e) => setUrgencia(Number(e.target.value))}
                  className="w-full accent-[#F6D317] cursor-pointer"
                />
              </div>

              <div>
                <label className="block text-[10px] text-white/80 mb-1 tabular-nums">
                  Tendência (1-5): <strong className="text-white">{tendencia}</strong>
                </label>
                <input
                  type="range"
                  min="1"
                  max="5"
                  value={tendencia}
                  onChange={(e) => setTendencia(Number(e.target.value))}
                  className="w-full accent-[#F6D317] cursor-pointer"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-2 border-t border-white/15">
              <div>
                <label className="block text-[10px] text-white/80 mb-1 tabular-nums">
                  Detecção (1-3): <strong className="text-white">{deteccao}</strong>
                </label>
                <input
                  type="range"
                  min="1"
                  max="3"
                  value={deteccao}
                  onChange={(e) => setDeteccao(Number(e.target.value))}
                  className="w-full accent-[#F37137] cursor-pointer"
                />
              </div>

              <div>
                <label className="block text-[10px] text-white/80 mb-1 tabular-nums">
                  Classificação (1-3): <strong className="text-white">{classificacao}</strong>
                </label>
                <input
                  type="range"
                  min="1"
                  max="3"
                  value={classificacao}
                  onChange={(e) => setClassificacao(Number(e.target.value))}
                  className="w-full accent-[#F37137] cursor-pointer"
                />
              </div>

              <div>
                <label className="block text-[10px] text-white/80 mb-1 tabular-nums">
                  Frequência (1-3): <strong className="text-white">{frequencia}</strong>
                </label>
                <input
                  type="range"
                  min="1"
                  max="3"
                  value={frequencia}
                  onChange={(e) => setFrequencia(Number(e.target.value))}
                  className="w-full accent-[#F37137] cursor-pointer"
                />
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between text-[11px] bg-white/10 p-2.5 rounded-xl border border-white/10">
              <span className="text-white/85">Tratativa Sugerida:</span>
              <span
                className={`font-bold uppercase px-2.5 py-0.5 rounded-full ${
                  tratativaSugerida === 'ABRIR PLANO DE AÇÃO'
                    ? 'bg-[#F37137] text-white'
                    : 'bg-emerald-600 text-white'
                }`}
              >
                {tratativaSugerida}
              </span>
            </div>
          </div>

          {/* Asana */}
          <div className="p-4 bg-[#FFF5F0] rounded-2xl border border-[#F37137]/20 space-y-2.5">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={abrirAsana || tratativaSugerida === 'ABRIR PLANO DE AÇÃO'}
                onChange={(e) => setAbrirAsana(e.target.checked)}
                className="w-4 h-4 rounded accent-[#F37137]"
              />
              <span className="font-semibold text-[#4E3205] text-xs flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#F37137]" strokeWidth={1.75} />
                Vincular e Acompanhar Tarefa no Asana
              </span>
            </label>

            {(abrirAsana || tratativaSugerida === 'ABRIR PLANO DE AÇÃO') && (
              <div className="space-y-2 pt-2 border-t border-[#F37137]/15">
                <input
                  type="text"
                  value={planoAcaoDescricao}
                  onChange={(e) => setPlanoAcaoDescricao(e.target.value)}
                  placeholder="Descrição da ação de mitigação no Asana..."
                  className="w-full bg-white border border-[#E7E5E0] rounded-xl px-3 py-2 text-xs text-[#1F1A14] focus:ring-2 focus:ring-[#F37137]/30 focus:border-[#F37137] focus:outline-none"
                />

                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={responsavelAcao}
                    onChange={(e) => setResponsavelAcao(e.target.value)}
                    placeholder="Responsável da Ação"
                    className="w-full bg-white border border-[#E7E5E0] rounded-xl px-3 py-2 text-xs text-[#1F1A14] focus:ring-2 focus:ring-[#F37137]/30 focus:border-[#F37137] focus:outline-none"
                  />
                  <input
                    type="date"
                    value={dataLimite}
                    onChange={(e) => setDataLimite(e.target.value)}
                    className="w-full bg-white border border-[#E7E5E0] rounded-xl px-3 py-2 text-xs text-[#1F1A14] focus:ring-2 focus:ring-[#F37137]/30 focus:border-[#F37137] focus:outline-none tabular-nums"
                  />
                </div>
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-[#E7E5E0] flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-[#F5F4F1] hover:bg-[#ECE9E3] text-[#4E3205] font-semibold text-xs transition"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-[#F37137] hover:bg-[#E05E25] text-white font-semibold text-xs shadow-sm transition flex items-center gap-1.5"
            >
              <CheckCircle2 className="w-4 h-4" strokeWidth={1.75} />
              Salvar Diagnóstico
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
