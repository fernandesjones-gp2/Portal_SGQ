import React, { useState } from 'react';
import {
  Megaphone,
  Download,
  PlusCircle,
  Search,
  CheckCircle2,
  XCircle,
  Clock,
  Send,
  Sparkles,
  Share2,
} from 'lucide-react';
import {
  InformativoItem,
  SolicitacaoInformativo,
  UserProfile,
} from '../types';

interface InformativosSectionProps {
  informativos: InformativoItem[];
  solicitacoes: SolicitacaoInformativo[];
  onAddSolicitacao: (solicitacao: SolicitacaoInformativo) => void;
  onUpdateSolicitacaoStatus: (
    solicitacaoId: string,
    status: SolicitacaoInformativo['status'],
    parecer?: string
  ) => void;
  currentUser: UserProfile;
}

export const InformativosSection: React.FC<InformativosSectionProps> = ({
  informativos,
  solicitacoes,
  onAddSolicitacao,
  onUpdateSolicitacaoStatus,
  currentUser,
}) => {
  const [selectedCategoria, setSelectedCategoria] = useState<string>('todas');
  const [busca, setBusca] = useState<string>('');
  const [feedbackNotice, setFeedbackNotice] = useState<string | null>(null);

  const [modalNovaSolicitacao, setModalNovaSolicitacao] = useState(false);
  const [titulo, setTitulo] = useState('');
  const [tema, setTema] = useState('');
  const [publicoAlvo, setPublicoAlvo] = useState('Motoristas e Fiscais');
  const [canalDivulgacao, setCanalDivulgacao] = useState('Mural Físico e WhatsApp Corporativo');
  const [justificativa, setJustificativa] = useState('');
  const [conteudoDesejado, setConteudoDesejado] = useState('');

  const [modalAnalise, setModalAnalise] = useState(false);
  const [solicitacaoAnalise, setSolicitacaoAnalise] = useState<SolicitacaoInformativo | null>(null);
  const [parecerTexto, setParecerTexto] = useState('');

  const triggerNotice = (msg: string) => {
    setFeedbackNotice(msg);
    setTimeout(() => {
      setFeedbackNotice(null);
    }, 4500);
  };

  const categorias = [
    'todas',
    'Segurança & Trânsito',
    'Operação & Tráfego',
    'Saúde & Bem-Estar',
    'Manutenção & 5S',
    'SGQ & Qualidade',
    'Geral',
  ];

  const informativosFiltrados = informativos.filter((inf) => {
    const matchCat = selectedCategoria === 'todas' || inf.categoria === selectedCategoria;
    const matchBusca =
      !busca ||
      inf.titulo.toLowerCase().includes(busca.toLowerCase()) ||
      inf.codigo.toLowerCase().includes(busca.toLowerCase()) ||
      (inf.publicoAlvo || '').toLowerCase().includes(busca.toLowerCase());
    return matchCat && matchBusca;
  });

  const handleEnviarSolicitacao = (e: React.FormEvent) => {
    e.preventDefault();
    if (!titulo.trim() || !justificativa.trim()) return;

    const nova: SolicitacaoInformativo = {
      id: `sol-inf-${Date.now()}`,
      tituloSugerido: titulo,
      temaPrincipal: tema,
      publicoAlvo: publicoAlvo,
      canalDivulgacao: canalDivulgacao,
      justificativaNecessidade: justificativa,
      conteudoPretendido: conteudoDesejado,
      solicitanteNome: currentUser.nome,
      solicitanteEmail: currentUser.email,
      solicitanteSetor: currentUser.setor,
      dataSolicitacao: new Date().toLocaleString('pt-BR'),
      status: 'Em Análise',
    };

    onAddSolicitacao(nova);
    setModalNovaSolicitacao(false);
    setTitulo('');
    setTema('');
    setJustificativa('');
    setConteudoDesejado('');
  };

  return (
    <div className="space-y-6">
      {/* Inline Feedback Notice */}
      {feedbackNotice && (
        <div className="px-4 py-3 rounded-2xl bg-[#4E3205] text-white text-xs font-medium flex items-center justify-between gap-3 shadow-md">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#F6D317] shrink-0" strokeWidth={1.75} />
            <span>{feedbackNotice}</span>
          </div>
          <button
            onClick={() => setFeedbackNotice(null)}
            className="text-white/70 hover:text-white text-xs font-semibold"
          >
            Fechar
          </button>
        </div>
      )}

      {/* Header */}
      <div className="saritur-card p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-start sm:items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-[#FFF5F0] text-[#F37137] border border-[#F37137]/20 flex items-center justify-center shrink-0">
            <Megaphone className="w-5 h-5" strokeWidth={1.75} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-[#4E3205] tracking-tight">
              Central de Informativos e Comunicados do SGQ
            </h1>
            <p className="text-xs text-[#6B655D] mt-1">
              Modelos padrão editáveis, solicitação de criação avaliada pela Qualidade e biblioteca de campanhas vigentes.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() =>
              triggerNotice(
                'Pacote padrão com Modelos Oficiais de Informativos Saritur (.docx / .pptx / Canva SGQ) preparado para download.'
              )
            }
            className="px-4 py-2.5 rounded-xl bg-[#F5F4F1] hover:bg-[#ECE9E3] text-[#4E3205] font-semibold text-xs flex items-center gap-1.5 transition border border-[#E7E5E0]"
          >
            <Download className="w-4 h-4" strokeWidth={1.75} />
            Baixar Modelos (.docx / .pptx)
          </button>

          <button
            onClick={() => setModalNovaSolicitacao(true)}
            className="px-4 py-2.5 bg-[#F37137] hover:bg-[#E05E25] text-white rounded-xl text-xs font-semibold shadow-sm flex items-center gap-1.5 transition"
          >
            <PlusCircle className="w-4 h-4" strokeWidth={1.75} />
            Solicitar Criação de Informativo
          </button>
        </div>
      </div>

      {/* Banner de Orientações */}
      <div className="p-5 bg-[#FFFDF5] rounded-2xl border border-[#F6D317]/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
        <div className="space-y-1">
          <p className="font-bold text-[#4E3205] flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#F37137]" strokeWidth={1.75} />
            Fluxo Oficial de Criação de Informativos Corporativos
          </p>
          <p className="text-[#6B5D4D] leading-relaxed">
            Antes de divulgar cartazes ou comunicados nas garagens e linhas, cadastre a solicitação para que a Qualidade valide os padrões visuais e normas do SGQ.
          </p>
        </div>
        <button
          onClick={() => setModalNovaSolicitacao(true)}
          className="px-3.5 py-2 bg-[#4E3205] hover:bg-[#3A2403] text-white rounded-xl font-semibold text-xs shrink-0 transition"
        >
          Cadastrar Solicitação
        </button>
      </div>

      {/* Galeria de Informativos */}
      <div className="space-y-4">
        <div className="saritur-card p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0">
            {categorias.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategoria(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold capitalize transition whitespace-nowrap ${
                  selectedCategoria === cat
                    ? 'bg-[#4E3205] text-white shadow-xs'
                    : 'bg-[#FAF8F5] text-[#6B655D] hover:text-[#4E3205] border border-[#E7E5E0]'
                }`}
              >
                {cat === 'todas' ? 'Todas as Categorias' : cat}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#8E887E]" strokeWidth={1.75} />
            <input
              type="text"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              placeholder="Buscar informativo..."
              className="w-full bg-[#FAF8F5] border border-[#E7E5E0] rounded-xl pl-9 pr-3 py-2 text-xs text-[#1F1A14] placeholder:text-[#8E887E] focus:ring-2 focus:ring-[#F37137]/30 focus:border-[#F37137] focus:outline-none"
            />
          </div>
        </div>

        {/* Grid de Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {informativosFiltrados.map((item) => (
            <div
              key={item.id}
              className="saritur-card saritur-card-interactive p-5 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-[#C2410C] bg-[#FFF5F0] px-2.5 py-0.5 rounded-full border border-[#F37137]/20">
                    {item.categoria}
                  </span>
                  <span className="font-mono font-medium text-[#7A746B] tabular-nums">
                    {item.codigo}
                  </span>
                </div>

                <h3 className="font-bold text-sm text-[#4E3205] leading-snug">{item.titulo}</h3>
                <p className="text-xs text-[#6B655D] line-clamp-3 leading-relaxed">
                  {item.descricao}
                </p>
              </div>

              <div className="pt-3 border-t border-[#E7E5E0]/70 space-y-3 text-[11px]">
                <div className="flex items-center justify-between text-[#7A746B] gap-2">
                  <span className="truncate">Público: {item.publicoAlvo || 'Geral'}</span>
                  <span className="tabular-nums shrink-0">{item.dataPublicacao}</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() =>
                      triggerNotice(
                        `Download iniciado: cartaz oficial em alta resolução "${item.titulo}".`
                      )
                    }
                    className="flex-1 py-2 bg-[#F5F4F1] hover:bg-[#ECE9E3] text-[#4E3205] font-semibold rounded-xl transition flex items-center justify-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" strokeWidth={1.75} />
                    Baixar PDF
                  </button>
                  <button
                    onClick={() => {
                      const url = `https://sgq.saritur.com.br/docs/${item.codigo}`;
                      if (navigator.clipboard) {
                        navigator.clipboard.writeText(url).catch(() => {});
                      }
                      triggerNotice(`Link de visualização copiado: ${url}`);
                    }}
                    className="p-2 rounded-xl bg-[#FFF5F0] hover:bg-[#FFE8DB] text-[#C2410C] border border-[#F37137]/20 transition"
                    title="Compartilhar Link"
                  >
                    <Share2 className="w-3.5 h-3.5" strokeWidth={1.75} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Painel de Solicitações */}
      <div className="saritur-card p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#F37137]" strokeWidth={1.75} />
            <h3 className="text-sm font-bold text-[#4E3205] tabular-nums">
              Solicitações para Avaliação da Qualidade ({solicitacoes.length})
            </h3>
          </div>
          <span className="text-xs text-[#7A746B]">
            A Qualidade analisa relevância, público e valida a diagramação oficial
          </span>
        </div>

        {solicitacoes.length === 0 ? (
          <p className="text-xs text-[#8E887E] py-6 text-center">
            Nenhuma solicitação de informativo em análise no momento.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAF8F5] text-[#6B655D] font-semibold uppercase tracking-wider border-b border-[#E7E5E0]">
                <tr>
                  <th className="py-3 px-3.5">Título Pretendido</th>
                  <th className="py-3 px-3.5">Tema & Justificativa</th>
                  <th className="py-3 px-3.5">Público / Canais</th>
                  <th className="py-3 px-3.5">Solicitante</th>
                  <th className="py-3 px-3.5">Status</th>
                  <th className="py-3 px-3.5 text-right">Ação</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E7E5E0]/70">
                {solicitacoes.map((sol) => (
                  <tr key={sol.id} className="hover:bg-[#FAF9F7] transition">
                    <td className="py-3.5 px-3.5">
                      <span className="font-semibold text-[#4E3205] block">
                        {sol.tituloSugerido}
                      </span>
                      <span className="text-[11px] text-[#8E887E] tabular-nums">
                        {sol.dataSolicitacao}
                      </span>
                    </td>
                    <td className="py-3.5 px-3.5 max-w-xs">
                      <span className="font-semibold text-[#1F1A14] block">{sol.temaPrincipal}</span>
                      <p className="text-[11px] text-[#6B655D] line-clamp-2">
                        {sol.justificativaNecessidade}
                      </p>
                    </td>
                    <td className="py-3.5 px-3.5">
                      <span className="font-medium text-[#1F1A14] block">{sol.publicoAlvo}</span>
                      <span className="text-[11px] text-[#7A746B]">{sol.canalDivulgacao}</span>
                    </td>
                    <td className="py-3.5 px-3.5">
                      <span className="font-medium text-[#1F1A14] block">{sol.solicitanteNome}</span>
                      <span className="text-[11px] text-[#7A746B]">{sol.solicitanteSetor}</span>
                    </td>
                    <td className="py-3.5 px-3.5">
                      <span
                        className={`inline-flex items-center text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${
                          sol.status === 'Em Análise'
                            ? 'bg-[#FFFDF5] text-[#4E3205] border border-[#F6D317]/60'
                            : sol.status === 'Aprovado' || sol.status === 'Publicado'
                            ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                            : 'bg-red-50 text-red-700 border border-red-200'
                        }`}
                      >
                        {sol.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-3.5 text-right">
                      {currentUser.role === 'qualidade' && sol.status === 'Em Análise' ? (
                        <button
                          onClick={() => {
                            setSolicitacaoAnalise(sol);
                            setParecerTexto('');
                            setModalAnalise(true);
                          }}
                          className="px-3 py-1.5 bg-[#F37137] hover:bg-[#E05E25] text-white rounded-xl text-xs font-semibold shadow-xs transition"
                        >
                          Avaliar
                        </button>
                      ) : (
                        <button
                          onClick={() => {
                            setSolicitacaoAnalise(sol);
                            setModalAnalise(true);
                          }}
                          className="px-3 py-1.5 bg-[#F5F4F1] hover:bg-[#ECE9E3] text-[#4E3205] rounded-xl text-xs font-semibold transition"
                        >
                          Ver Parecer
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* MODAL 1: Cadastro de Solicitação */}
      {modalNovaSolicitacao && (
        <div className="fixed inset-0 z-50 bg-[#1F1A14]/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full border border-[#E7E5E0] shadow-2xl overflow-hidden">
            <div className="bg-[#4E3205] px-6 py-4 text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Megaphone className="w-5 h-5 text-[#F6D317]" strokeWidth={1.75} />
                <div>
                  <h3 className="font-bold text-sm">Solicitar Criação de Informativo SGQ</h3>
                  <p className="text-[11px] text-white/75">
                    Submeta sua proposta para validação da Gestão da Qualidade
                  </p>
                </div>
              </div>
              <button
                onClick={() => setModalNovaSolicitacao(false)}
                className="text-white/70 hover:text-white text-lg font-bold p-1"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleEnviarSolicitacao} className="p-6 space-y-4 text-xs">
              <div>
                <label className="block text-[11px] font-semibold text-[#4E3205] mb-1.5">
                  Título Pretendido <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={titulo}
                  onChange={(e) => setTitulo(e.target.value)}
                  placeholder="Ex: Campanha de Condução Econômica e Cuidados com o Tacógrafo"
                  className="w-full bg-[#FAF8F5] border border-[#E7E5E0] rounded-xl p-2.5 text-xs text-[#1F1A14] focus:ring-2 focus:ring-[#F37137]/30 focus:border-[#F37137] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-[#4E3205] mb-1.5">
                    Tema / Assunto
                  </label>
                  <input
                    type="text"
                    value={tema}
                    onChange={(e) => setTema(e.target.value)}
                    placeholder="Ex: Operação / Segurança / 5S"
                    className="w-full bg-[#FAF8F5] border border-[#E7E5E0] rounded-xl p-2.5 text-xs text-[#1F1A14] focus:ring-2 focus:ring-[#F37137]/30 focus:border-[#F37137] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-[#4E3205] mb-1.5">
                    Público-Alvo
                  </label>
                  <input
                    type="text"
                    value={publicoAlvo}
                    onChange={(e) => setPublicoAlvo(e.target.value)}
                    placeholder="Ex: Motoristas, Mecânicos, Todas as Garagens"
                    className="w-full bg-[#FAF8F5] border border-[#E7E5E0] rounded-xl p-2.5 text-xs text-[#1F1A14] focus:ring-2 focus:ring-[#F37137]/30 focus:border-[#F37137] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#4E3205] mb-1.5">
                  Canal de Divulgação Pretendido
                </label>
                <input
                  type="text"
                  value={canalDivulgacao}
                  onChange={(e) => setCanalDivulgacao(e.target.value)}
                  placeholder="Ex: Murais físicos, WhatsApp Corporativo, Totem na Garagem"
                  className="w-full bg-[#FAF8F5] border border-[#E7E5E0] rounded-xl p-2.5 text-xs text-[#1F1A14] focus:ring-2 focus:ring-[#F37137]/30 focus:border-[#F37137] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#4E3205] mb-1.5">
                  Justificativa da Necessidade <span className="text-red-500">*</span>
                </label>
                <textarea
                  rows={2}
                  required
                  value={justificativa}
                  onChange={(e) => setJustificativa(e.target.value)}
                  placeholder="Por que este comunicado é necessário? Houve aumento de ocorrências ou nova diretriz?"
                  className="w-full bg-[#FAF8F5] border border-[#E7E5E0] rounded-xl p-2.5 text-xs text-[#1F1A14] focus:ring-2 focus:ring-[#F37137]/30 focus:border-[#F37137] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#4E3205] mb-1.5">
                  Resumo dos Tópicos / Conteúdo Desejado
                </label>
                <textarea
                  rows={2}
                  value={conteudoDesejado}
                  onChange={(e) => setConteudoDesejado(e.target.value)}
                  placeholder="Pontos chave que devem constar na arte/texto..."
                  className="w-full bg-[#FAF8F5] border border-[#E7E5E0] rounded-xl p-2.5 text-xs text-[#1F1A14] focus:ring-2 focus:ring-[#F37137]/30 focus:border-[#F37137] focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#E7E5E0]">
                <button
                  type="button"
                  onClick={() => setModalNovaSolicitacao(false)}
                  className="px-4 py-2 rounded-xl bg-[#F5F4F1] hover:bg-[#ECE9E3] text-[#4E3205] font-semibold text-xs transition"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#F37137] hover:bg-[#E05E25] text-white font-semibold text-xs shadow-sm flex items-center gap-1.5 transition"
                >
                  <Send className="w-3.5 h-3.5" strokeWidth={1.75} />
                  Enviar para Avaliação
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: Avaliação da Qualidade */}
      {modalAnalise && solicitacaoAnalise && (
        <div className="fixed inset-0 z-50 bg-[#1F1A14]/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full border border-[#E7E5E0] shadow-2xl overflow-hidden">
            <div className="bg-[#4E3205] px-6 py-4 text-white flex items-center justify-between">
              <div>
                <span className="text-[10px] text-[#F6D317] uppercase font-semibold tracking-wider">
                  Avaliação da Qualidade (SGQ)
                </span>
                <h3 className="font-bold text-sm text-white">
                  {solicitacaoAnalise.tituloSugerido}
                </h3>
              </div>
              <button
                onClick={() => setModalAnalise(false)}
                className="text-white/70 hover:text-white text-lg font-bold p-1"
              >
                ✕
              </button>
            </div>

            <div className="p-6 space-y-4 text-xs">
              <div className="p-4 bg-[#FAF8F5] rounded-2xl border border-[#E7E5E0] space-y-2">
                <div>
                  <span className="text-[#7A746B] block text-[11px] font-medium">
                    Justificativa do Solicitante:
                  </span>
                  <p className="font-semibold text-[#4E3205] mt-0.5">
                    {solicitacaoAnalise.justificativaNecessidade}
                  </p>
                </div>
                <div>
                  <span className="text-[#7A746B] block text-[11px] font-medium">
                    Público & Canal:
                  </span>
                  <span className="text-[#1F1A14]">
                    {solicitacaoAnalise.publicoAlvo} · {solicitacaoAnalise.canalDivulgacao}
                  </span>
                </div>
              </div>

              {currentUser.role === 'qualidade' && solicitacaoAnalise.status === 'Em Análise' ? (
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#4E3205] mb-1.5">
                      Parecer e Diretriz da Qualidade <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      rows={3}
                      value={parecerTexto}
                      onChange={(e) => setParecerTexto(e.target.value)}
                      placeholder="Aprovar criação da peça gráfica com padronização visual ou orientar ajuste..."
                      className="w-full bg-[#FAF8F5] border border-[#E7E5E0] rounded-xl p-3 text-xs text-[#1F1A14] focus:ring-2 focus:ring-[#F37137]/30 focus:border-[#F37137] focus:outline-none"
                    />
                  </div>

                  <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#E7E5E0]">
                    <button
                      type="button"
                      onClick={() => {
                        onUpdateSolicitacaoStatus(
                          solicitacaoAnalise.id,
                          'Reprovado',
                          parecerTexto ||
                            'Tema já contemplado em comunicado recente ou fora do escopo.'
                        );
                        setModalAnalise(false);
                      }}
                      className="px-3.5 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 font-semibold text-xs border border-red-200 transition flex items-center gap-1.5"
                    >
                      <XCircle className="w-3.5 h-3.5" strokeWidth={1.75} />
                      Reprovar
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        onUpdateSolicitacaoStatus(
                          solicitacaoAnalise.id,
                          'Aprovado',
                          parecerTexto ||
                            'Aprovado. A Qualidade emitirá a arte diagramada no padrão oficial do SGQ para publicação.'
                        );
                        setModalAnalise(false);
                      }}
                      className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs shadow-sm flex items-center gap-1.5 transition"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={1.75} />
                      Aprovar & Iniciar Criação
                    </button>
                  </div>
                </div>
              ) : (
                <div className="p-4 bg-[#FAF8F5] rounded-2xl border border-[#E7E5E0]">
                  <p className="font-bold text-[#4E3205] mb-1">Parecer da Qualidade:</p>
                  <p className="text-[#4A433A]">
                    {solicitacaoAnalise.parecerQualidade ||
                      'Em processo de avaliação pelo time de Gestão da Qualidade.'}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
