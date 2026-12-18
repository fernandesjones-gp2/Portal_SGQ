import React, { useState, useEffect } from 'react';
import QRCode from 'qrcode';
import {
  QrCode,
  Printer,
  Smartphone,
  Copy,
  Check,
  ShieldCheck,
  Wrench,
  Bus,
  Fuel,
  Package,
  Layers,
  CheckCircle2,
  AlertTriangle,
  FileCheck2,
} from 'lucide-react';
import {
  PostoGaragem,
  ProcedimentoItem,
  FormularioItem,
  TermoCienciaRegistro,
  UserProfile,
} from '../types';

interface QRCodeGaragensModalProps {
  isOpen: boolean;
  onClose: () => void;
  procedimentos?: ProcedimentoItem[];
  formularios?: FormularioItem[];
  currentUser?: UserProfile;
  onRegistrarCiencia?: (registro: TermoCienciaRegistro) => void;
}

export const QRCodeGaragensModal: React.FC<QRCodeGaragensModalProps> = ({
  isOpen,
  onClose,
  procedimentos = [],
  currentUser,
  onRegistrarCiencia,
}) => {
  const [postoSelecionado, setPostoSelecionado] = useState<PostoGaragem>('oficina');
  const [unidadeSelecionada, setUnidadeSelecionada] = useState<string>('Garagem Duval de Barros');
  const [qrCodeDataUrl, setQrCodeDataUrl] = useState<string>('');
  const [copiedLink, setCopiedLink] = useState(false);
  const [activeTab, setActiveTab] = useState<'cartaz' | 'simulador_mobile'>('cartaz');

  const [mobileDocSelecionado, setMobileDocSelecionado] = useState<ProcedimentoItem | null>(null);
  const [mobileNomeColaborador] = useState(currentUser?.nome || 'Colaborador Saritur');
  const [mobileMatricula] = useState(currentUser?.matricula || 'SAR-3920');
  const [mobileCienciaSucesso, setMobileCienciaSucesso] = useState(false);

  const unidadesGaragens = [
    'Garagem Duval de Barros',
    'Garagem Lagoa Santa',
    'Garagem Timóteo',
    'Garagem São Marcos',
    'Garagem Lavras',
    'Garagem Itabira',
    'Garagem Coronel Fabriciano',
    'Garagem Montes Claros',
    'Matriz Belo Horizonte (ADM)',
  ];

  const configPostos: Record<
    PostoGaragem,
    {
      titulo: string;
      subtitulo: string;
      icone: React.ReactNode;
      destaquesProcedimentos: string[];
      destaquesFormularios: string[];
      publicoAlvo: string;
    }
  > = {
    oficina: {
      titulo: 'Oficina Mecânica, Elétrica e Borracharia',
      subtitulo: 'Manutenção de Frota Rodoviária e Urbana',
      icone: <Wrench className="w-5 h-5 text-[#F37137]" strokeWidth={1.75} />,
      destaquesProcedimentos: ['14 - Book Manutenção', 'GRD 96', 'GRD 97', 'GRD 16'],
      destaquesFormularios: ['FOR-MAN-002 (OS)', 'FOR-MAN-005 (Preventivo)', 'FOR-MAN-009 (Avaria)'],
      publicoAlvo: 'Mecânicos Diesel, Eletricistas, Alinhadores, Borracheiros e Manobristas',
    },
    trafego: {
      titulo: 'Tráfego & Sala de Descanso dos Motoristas',
      subtitulo: 'Operação, Escalas e Condução Segura',
      icone: <Bus className="w-5 h-5 text-[#F37137]" strokeWidth={1.75} />,
      destaquesProcedimentos: ['19 - Book Tráfego', 'GRD 28', 'GRD 02', 'POL-QUAL-001'],
      destaquesFormularios: ['FOR-QUAL-001 (Pré-Viagem)', 'FOR-TRAF-004 (Ocorrência)', 'FOR-TRAF-007'],
      publicoAlvo: 'Motoristas Rodoviários, Motoristas Urbanos, Fiscais e Despachantes',
    },
    abastecimento: {
      titulo: 'Pista de Abastecimento, Lubrificação e Lavagem',
      subtitulo: 'Controle de Diesel, Arla 32 e Meio Ambiente',
      icone: <Fuel className="w-5 h-5 text-[#F37137]" strokeWidth={1.75} />,
      destaquesProcedimentos: ['GRD 75', 'GRD 16', 'POL-SST-002'],
      destaquesFormularios: ['FOR-ABAST-001 (Tanques)', 'FOR-ABAST-003 (Arla)', 'Checklist Vazamentos'],
      publicoAlvo: 'Frentistas, Lubrificadores, Lavadores e Manobristas de Pátio',
    },
    almoxarifado: {
      titulo: 'Almoxarifado & Recepção de Autopeças',
      subtitulo: 'Controle de Insumos, Laudos e Garantia',
      icone: <Package className="w-5 h-5 text-[#F37137]" strokeWidth={1.75} />,
      destaquesProcedimentos: ['08 - Book Almoxarifado', 'GRD 47', 'POL-QUAL-001'],
      destaquesFormularios: ['FOR-ALM-002 (Entrada Peças)', 'FOR-ALM-006 (Garantia)'],
      publicoAlvo: 'Almoxarifes, Compradores Técnicos e Conferentes',
    },
    todos: {
      titulo: 'Portal Geral da Qualidade - Garagem',
      subtitulo: 'Acesso Completo a Todos os Documentos Vigentes',
      icone: <Layers className="w-5 h-5 text-[#F37137]" strokeWidth={1.75} />,
      destaquesProcedimentos: ['Todos os Books', 'Todas as GRDs', 'Políticas Corporativas'],
      destaquesFormularios: ['Catálogo Geral de Formulários'],
      publicoAlvo: 'Todos os Colaboradores e Lideranças da Unidade',
    },
  };

  const currentUrl =
    typeof window !== 'undefined'
      ? window.location.href.split('?')[0]
      : 'https://portal-qualidade.saritur.com.br';
  const qrTargetUrl = `${currentUrl}?posto=${postoSelecionado}&unidade=${encodeURIComponent(
    unidadeSelecionada
  )}&origem=qrcode_garagem#mobile`;

  useEffect(() => {
    QRCode.toDataURL(qrTargetUrl, {
      width: 320,
      margin: 2,
      color: {
        dark: '#4E3205',
        light: '#ffffff',
      },
      errorCorrectionLevel: 'H',
    })
      .then((url) => {
        setQrCodeDataUrl(url);
      })
      .catch((err) => {
        console.error('Erro ao gerar QR Code:', err);
      });
  }, [qrTargetUrl]);

  const handleCopyLink = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(qrTargetUrl).catch(() => {});
    }
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 3000);
  };

  const handlePrintCartaz = () => {
    window.print();
  };

  const handleConfirmarCienciaMobile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mobileDocSelecionado || !mobileNomeColaborador.trim()) return;

    const novoRegistro: TermoCienciaRegistro = {
      id: `ciencia-mob-${Date.now()}`,
      documentoId: mobileDocSelecionado.id,
      codigoDocumento: mobileDocSelecionado.codigo,
      tituloDocumento: mobileDocSelecionado.titulo,
      revisao: mobileDocSelecionado.revisaoAtual,
      tipoDocumento: 'Procedimento',
      colaboradorNome: mobileNomeColaborador,
      colaboradorMatricula: mobileMatricula || 'SAR-OP',
      colaboradorCargo:
        postoSelecionado === 'oficina'
          ? 'Mecânico Diesel'
          : postoSelecionado === 'trafego'
          ? 'Motorista'
          : postoSelecionado === 'abastecimento'
          ? 'Frentista'
          : 'Operador',
      colaboradorSetor:
        postoSelecionado === 'oficina'
          ? 'Manutenção'
          : postoSelecionado === 'trafego'
          ? 'Tráfego'
          : 'Operações',
      colaboradorUnidade: unidadeSelecionada,
      dataHora: new Date().toLocaleString('pt-BR'),
      declaracao: `Declaro que acessei via QR Code no meu celular na unidade ${unidadeSelecionada}, li e compreendi a ${mobileDocSelecionado.revisaoAtual} deste documento e me comprometo a seguir suas diretrizes na Saritur.`,
      origemAcesso: 'QR Code Mobile Garagem',
    };

    if (onRegistrarCiencia) {
      onRegistrarCiencia(novoRegistro);
    }
    setMobileCienciaSucesso(true);
    setTimeout(() => {
      setMobileCienciaSucesso(false);
      setMobileDocSelecionado(null);
    }, 2800);
  };

  const procedimentosDoPosto = procedimentos.filter((p) => {
    if (postoSelecionado === 'todos') return true;
    if (postoSelecionado === 'oficina')
      return (
        p.setor.toLowerCase().includes('manuten') ||
        p.setor.toLowerCase().includes('mecân') ||
        p.area.toLowerCase().includes('manuten')
      );
    if (postoSelecionado === 'trafego')
      return (
        p.setor.toLowerCase().includes('tráf') ||
        p.area.toLowerCase().includes('opera') ||
        p.tags.includes('Motoristas')
      );
    if (postoSelecionado === 'abastecimento')
      return (
        p.tags.includes('Combustível') ||
        p.tags.includes('Abastecimento') ||
        p.setor.includes('Limpeza')
      );
    if (postoSelecionado === 'almoxarifado')
      return p.setor.toLowerCase().includes('almox') || p.area.toLowerCase().includes('supriment');
    return true;
  });

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#1F1A14]/50 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-4xl w-full border border-[#E7E5E0] shadow-2xl overflow-hidden my-auto max-h-[95vh] flex flex-col">
        {/* Header */}
        <div className="bg-[#4E3205] px-6 py-4 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-white/10 text-[#F6D317] flex items-center justify-center">
              <QrCode className="w-5 h-5" strokeWidth={1.75} />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-bold text-[#F6D317] uppercase tracking-wider">
                  ISO 9001:2015 · Cláusula 7.5.3 (Acesso & Disponibilidade)
                </span>
                <span className="bg-white/15 text-white text-[10px] px-2 py-0.5 rounded-full font-semibold">
                  Sem Papel Obsoleto
                </span>
              </div>
              <h3 className="font-bold text-base text-white">
                Cartazes de QR Code para Garagens & Acesso Mobile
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

        {/* Barra de Filtros e Abas */}
        <div className="p-4 bg-[#FAF8F5] border-b border-[#E7E5E0] flex flex-wrap items-end justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-end gap-3">
            <div>
              <label className="block text-[10px] font-semibold text-[#7A746B] uppercase mb-1">
                Garagem / Unidade
              </label>
              <select
                value={unidadeSelecionada}
                onChange={(e) => setUnidadeSelecionada(e.target.value)}
                className="bg-white border border-[#E7E5E0] rounded-xl px-3 py-2 font-semibold text-[#4E3205] focus:ring-2 focus:ring-[#F37137]/30 focus:border-[#F37137] focus:outline-none text-xs"
              >
                {unidadesGaragens.map((u) => (
                  <option key={u} value={u}>
                    {u}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-semibold text-[#7A746B] uppercase mb-1">
                Posto de Trabalho
              </label>
              <div className="flex flex-wrap items-center gap-1 bg-[#EFECE6] p-1 rounded-xl border border-[#E7E5E0]">
                <button
                  type="button"
                  onClick={() => setPostoSelecionado('oficina')}
                  className={`px-3 py-1.5 rounded-lg font-semibold transition flex items-center gap-1.5 ${
                    postoSelecionado === 'oficina'
                      ? 'bg-white text-[#4E3205] shadow-xs'
                      : 'text-[#6B655D] hover:text-[#4E3205]'
                  }`}
                >
                  <Wrench className="w-3.5 h-3.5 text-[#F37137]" strokeWidth={1.75} />
                  Oficina
                </button>
                <button
                  type="button"
                  onClick={() => setPostoSelecionado('trafego')}
                  className={`px-3 py-1.5 rounded-lg font-semibold transition flex items-center gap-1.5 ${
                    postoSelecionado === 'trafego'
                      ? 'bg-white text-[#4E3205] shadow-xs'
                      : 'text-[#6B655D] hover:text-[#4E3205]'
                  }`}
                >
                  <Bus className="w-3.5 h-3.5 text-[#F37137]" strokeWidth={1.75} />
                  Tráfego
                </button>
                <button
                  type="button"
                  onClick={() => setPostoSelecionado('abastecimento')}
                  className={`px-3 py-1.5 rounded-lg font-semibold transition flex items-center gap-1.5 ${
                    postoSelecionado === 'abastecimento'
                      ? 'bg-white text-[#4E3205] shadow-xs'
                      : 'text-[#6B655D] hover:text-[#4E3205]'
                  }`}
                >
                  <Fuel className="w-3.5 h-3.5 text-[#F37137]" strokeWidth={1.75} />
                  Abastecimento
                </button>
                <button
                  type="button"
                  onClick={() => setPostoSelecionado('almoxarifado')}
                  className={`px-3 py-1.5 rounded-lg font-semibold transition flex items-center gap-1.5 ${
                    postoSelecionado === 'almoxarifado'
                      ? 'bg-white text-[#4E3205] shadow-xs'
                      : 'text-[#6B655D] hover:text-[#4E3205]'
                  }`}
                >
                  <Package className="w-3.5 h-3.5 text-[#F37137]" strokeWidth={1.75} />
                  Almoxarifado
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1 bg-[#EFECE6] p-1 rounded-xl border border-[#E7E5E0]">
            <button
              onClick={() => setActiveTab('cartaz')}
              className={`px-3 py-1.5 rounded-lg font-semibold text-xs flex items-center gap-1.5 transition ${
                activeTab === 'cartaz'
                  ? 'bg-[#4E3205] text-white shadow-xs'
                  : 'text-[#6B655D] hover:text-[#4E3205]'
              }`}
            >
              <Printer className="w-3.5 h-3.5" strokeWidth={1.75} />
              Cartaz A4
            </button>
            <button
              onClick={() => setActiveTab('simulador_mobile')}
              className={`px-3 py-1.5 rounded-lg font-semibold text-xs flex items-center gap-1.5 transition ${
                activeTab === 'simulador_mobile'
                  ? 'bg-[#F37137] text-white shadow-xs'
                  : 'text-[#6B655D] hover:text-[#4E3205]'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" strokeWidth={1.75} />
              Visão Mobile
            </button>
          </div>
        </div>

        {/* Corpo */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-[#F8F8F7]">
          {activeTab === 'cartaz' ? (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3 bg-[#FFF5F0] p-4 rounded-2xl border border-[#F37137]/20">
                <div className="flex items-center gap-2.5 text-xs text-[#4E3205]">
                  <ShieldCheck className="w-4 h-4 text-[#F37137] shrink-0" strokeWidth={1.75} />
                  <span>
                    Fixe este cartaz no mural da{' '}
                    <strong>{configPostos[postoSelecionado].titulo}</strong> ({unidadeSelecionada}).
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleCopyLink}
                    className="px-3.5 py-2 bg-white border border-[#E7E5E0] hover:bg-[#FAF8F5] text-[#4E3205] font-semibold text-xs rounded-xl flex items-center gap-1.5 transition"
                  >
                    {copiedLink ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" strokeWidth={1.75} />
                        <span className="text-emerald-700">Link Copiado!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#7A746B]" strokeWidth={1.75} />
                        <span>Copiar Link do QR</span>
                      </>
                    )}
                  </button>
                  <button
                    onClick={handlePrintCartaz}
                    className="px-4 py-2 bg-[#4E3205] hover:bg-[#3A2403] text-white font-semibold text-xs rounded-xl flex items-center gap-1.5 transition shadow-sm"
                  >
                    <Printer className="w-3.5 h-3.5 text-[#F6D317]" strokeWidth={1.75} />
                    <span>Imprimir Cartaz A4</span>
                  </button>
                </div>
              </div>

              {/* Preview do Cartaz */}
              <div
                id="cartaz-print-area"
                className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E7E5E0] shadow-md max-w-2xl mx-auto flex flex-col justify-between text-[#1F1A14] relative overflow-hidden"
              >
                <div className="h-2 bg-gradient-to-r from-[#F37137] via-[#F6D317] to-[#4E3205] absolute top-0 left-0 right-0" />

                <div className="flex items-center justify-between border-b border-[#E7E5E0] pb-4 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#4E3205] rounded-xl flex items-center justify-center text-white font-bold text-lg">
                      S
                    </div>
                    <div>
                      <h4 className="font-bold text-base text-[#4E3205] leading-none">
                        GRUPO SARITUR
                      </h4>
                      <span className="text-[10px] text-[#7A746B] font-semibold uppercase tracking-wider">
                        Sistema de Gestão da Qualidade · SGQ
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="inline-block bg-[#FAF8F5] text-[#4E3205] text-[10px] font-semibold px-2.5 py-1 rounded-lg border border-[#E7E5E0]">
                      ISO 9001:2015 CERTIFICADO
                    </span>
                    <span className="block text-[9px] text-[#8E887E] mt-1 tabular-nums">
                      Doc. Controlado: CAR-SGQ-01 / Rev. 02
                    </span>
                  </div>
                </div>

                <div className="text-center my-2">
                  <span className="text-xs font-bold uppercase text-[#F37137] tracking-wider">
                    {unidadeSelecionada}
                  </span>
                  <h2 className="text-2xl font-bold text-[#4E3205] uppercase tracking-tight mt-0.5">
                    PORTAL DA QUALIDADE NA PALMA DA MÃO
                  </h2>
                  <p className="text-xs font-semibold text-[#6B655D] mt-1 max-w-md mx-auto">
                    {configPostos[postoSelecionado].titulo}
                  </p>
                </div>

                <div className="my-4 flex flex-col items-center justify-center p-5 bg-[#FAF8F5] rounded-2xl border border-[#E7E5E0]">
                  <div className="bg-white p-3 rounded-2xl shadow-sm border border-[#F37137]/30 flex flex-col items-center">
                    {qrCodeDataUrl ? (
                      <img
                        src={qrCodeDataUrl}
                        alt={`QR Code para ${configPostos[postoSelecionado].titulo}`}
                        className="w-48 h-48 sm:w-52 sm:h-52 object-contain"
                      />
                    ) : (
                      <div className="w-48 h-48 flex items-center justify-center bg-[#FAF8F5] text-[#8E887E]">
                        Gerando QR Code...
                      </div>
                    )}
                    <span className="text-[10px] font-bold text-[#4E3205] uppercase tracking-wider mt-1.5">
                      Aponte a Câmera do seu Celular
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2.5 mt-4 text-center max-w-md w-full">
                    <div className="bg-white p-2.5 rounded-xl border border-[#E7E5E0] text-[#4A433A]">
                      <span className="w-5 h-5 mx-auto bg-[#FFF5F0] text-[#F37137] rounded-full flex items-center justify-center font-bold text-xs mb-1">
                        1
                      </span>
                      <p className="text-[10px] font-semibold leading-tight">
                        Abra a câmera do celular
                      </p>
                    </div>
                    <div className="bg-white p-2.5 rounded-xl border border-[#E7E5E0] text-[#4A433A]">
                      <span className="w-5 h-5 mx-auto bg-[#FFF5F0] text-[#F37137] rounded-full flex items-center justify-center font-bold text-xs mb-1">
                        2
                      </span>
                      <p className="text-[10px] font-semibold leading-tight">
                        Aponte para o QR Code acima
                      </p>
                    </div>
                    <div className="bg-white p-2.5 rounded-xl border border-[#E7E5E0] text-[#4A433A]">
                      <span className="w-5 h-5 mx-auto bg-[#FFF5F0] text-[#F37137] rounded-full flex items-center justify-center font-bold text-xs mb-1">
                        3
                      </span>
                      <p className="text-[10px] font-semibold leading-tight">
                        Consulte normas vigentes
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-[#FAF8F5] p-3.5 rounded-xl border border-[#E7E5E0] my-2 text-xs">
                  <span className="font-bold text-[#4E3205] block text-[11px] mb-1">
                    Documentos e Formulários Oficiais deste Posto
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px] text-[#4A433A]">
                    <div>
                      <strong className="text-[#F37137]">Procedimentos:</strong>{' '}
                      {configPostos[postoSelecionado].destaquesProcedimentos.join(', ')}
                    </div>
                    <div>
                      <strong className="text-[#4E3205]">Formulários:</strong>{' '}
                      {configPostos[postoSelecionado].destaquesFormularios.join(', ')}
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-[#E7E5E0] flex flex-col sm:flex-row items-center justify-between gap-2 text-[10px] text-[#6B655D]">
                  <div className="flex items-center gap-1.5 text-[#4E3205] font-semibold bg-[#FFFDF5] px-3 py-1.5 rounded-lg border border-[#F6D317]/60">
                    <AlertTriangle className="w-3.5 h-3.5 text-[#F37137] shrink-0" strokeWidth={1.75} />
                    <span>
                      CÓPIA NÃO CONTROLADA SE IMPRESSA. A versão oficial vigente é a digital no
                      Portal.
                    </span>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-bold text-[#4E3205]">Gestão da Qualidade Saritur</span>
                    <br />
                    <span>Tatiane Vilanova (SGQ)</span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* Simulador Mobile */
            <div className="flex flex-col items-center justify-center py-2">
              <div className="mb-4 text-center">
                <span className="text-xs font-bold text-[#F37137] uppercase tracking-wider">
                  Simulação do Smartphone do Mecânico / Motorista
                </span>
                <p className="text-xs text-[#6B655D] mt-0.5">
                  Visualização exata exibida ao ler o QR Code na garagem.
                </p>
              </div>

              <div className="w-[360px] sm:w-[380px] bg-[#2C241B] p-3 rounded-[40px] shadow-2xl border-4 border-[#4E3205] relative">
                <div className="w-24 h-4 bg-[#2C241B] rounded-full mx-auto mb-2 flex items-center justify-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-[#4E3205]" />
                  <div className="w-10 h-1.5 rounded-full bg-[#4E3205]" />
                </div>

                <div className="bg-[#F8F8F7] rounded-[28px] overflow-hidden flex flex-col h-[580px] border border-[#E7E5E0] text-[#1F1A14] text-xs">
                  <div className="bg-[#4E3205] px-4 py-2 text-white flex items-center justify-between text-[11px] tabular-nums">
                    <span className="font-bold">08:45</span>
                    <div className="flex items-center gap-1.5 text-[10px] text-white/80">
                      <span>4G LTE</span>
                      <span>88%</span>
                    </div>
                  </div>

                  <div className="bg-[#F37137] p-4 text-white">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 bg-white/20 rounded-lg flex items-center justify-center font-bold text-sm">
                          S
                        </div>
                        <div>
                          <h5 className="font-bold text-xs leading-none">SGQ SARITUR MOBILE</h5>
                          <span className="text-[10px] text-white/85 font-medium">
                            {unidadeSelecionada}
                          </span>
                        </div>
                      </div>
                      <span className="bg-[#F6D317] text-[#4E3205] text-[9px] px-2 py-0.5 rounded-full font-bold">
                        Vigente
                      </span>
                    </div>

                    <div className="mt-3 bg-white/15 p-2.5 rounded-xl flex items-center gap-2">
                      <span className="bg-white p-1.5 rounded-lg">
                        {configPostos[postoSelecionado].icone}
                      </span>
                      <div>
                        <span className="text-[10px] text-white/85 block leading-tight">
                          Posto Selecionado
                        </span>
                        <strong className="text-xs font-bold">
                          {configPostos[postoSelecionado].titulo}
                        </strong>
                      </div>
                    </div>
                  </div>

                  <div className="flex-1 overflow-y-auto p-3 space-y-3">
                    <div className="bg-white p-3 rounded-xl border border-[#E7E5E0]">
                      <span className="text-[10px] font-semibold text-[#8E887E] uppercase">
                        Colaborador Operacional
                      </span>
                      <div className="flex items-center justify-between mt-0.5">
                        <span className="font-bold text-[#4E3205] text-xs">
                          {mobileNomeColaborador}
                        </span>
                        <span className="text-[10px] font-semibold bg-[#FAF8F5] border border-[#E7E5E0] px-2 py-0.5 rounded text-[#6B655D] tabular-nums">
                          {mobileMatricula}
                        </span>
                      </div>
                    </div>

                    <div className="bg-[#FFFDF5] border border-[#F6D317]/60 p-2.5 rounded-xl text-[10px] text-[#4E3205] flex items-start gap-2">
                      <ShieldCheck className="w-4 h-4 text-[#F37137] shrink-0 mt-0.5" strokeWidth={1.75} />
                      <div>
                        <strong>Consulta Oficial Online:</strong> Versão homologada mais recente pela Qualidade.
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="font-bold text-xs text-[#4E3205] tabular-nums">
                          Procedimentos do Posto ({procedimentosDoPosto.length})
                        </span>
                        <span className="text-[10px] text-[#F37137] font-semibold">
                          Toque para abrir
                        </span>
                      </div>

                      <div className="space-y-2">
                        {procedimentosDoPosto.map((proc) => (
                          <div
                            key={proc.id}
                            onClick={() => setMobileDocSelecionado(proc)}
                            className={`p-3 bg-white rounded-xl border transition cursor-pointer ${
                              mobileDocSelecionado?.id === proc.id
                                ? 'border-[#F37137] bg-[#FFF5F0]/50'
                                : 'border-[#E7E5E0] hover:border-[#D6D3CD]'
                            }`}
                          >
                            <div className="flex items-center justify-between mb-1">
                              <span className="font-mono font-bold text-[#F37137] text-[10px]">
                                {proc.codigo}
                              </span>
                              <span className="bg-emerald-50 text-emerald-800 text-[9px] px-1.5 py-0.5 rounded font-semibold border border-emerald-200 tabular-nums">
                                {proc.revisaoAtual}
                              </span>
                            </div>
                            <h6 className="font-bold text-[#4E3205] text-xs leading-tight mb-1">
                              {proc.titulo}
                            </h6>
                            <p className="text-[10px] text-[#6B655D] line-clamp-2 leading-normal">
                              {proc.descricao}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="p-3 bg-white border-t border-[#E7E5E0]">
                    {mobileDocSelecionado ? (
                      <div className="space-y-2">
                        <div className="text-[10px] text-[#6B655D] bg-[#FAF8F5] p-2 rounded-lg border border-[#E7E5E0]">
                          Selecionado: <strong className="text-[#4E3205]">{mobileDocSelecionado.codigo}</strong> (
                          {mobileDocSelecionado.revisaoAtual})
                        </div>
                        {mobileCienciaSucesso ? (
                          <div className="p-2 bg-emerald-50 text-emerald-800 rounded-xl text-center font-semibold text-xs border border-emerald-200 flex items-center justify-center gap-1.5">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600" strokeWidth={1.75} />
                            Ciência Registrada!
                          </div>
                        ) : (
                          <button
                            onClick={handleConfirmarCienciaMobile}
                            className="w-full py-2.5 bg-[#F37137] hover:bg-[#E05E25] text-white font-semibold rounded-xl shadow-xs flex items-center justify-center gap-1.5 transition text-xs"
                          >
                            <FileCheck2 className="w-4 h-4" strokeWidth={1.75} />
                            Registrar Ciência (ISO 7.3)
                          </button>
                        )}
                      </div>
                    ) : (
                      <div className="text-center text-[10px] text-[#8E887E] font-medium py-1">
                        Toque em um procedimento acima para registrar ciência
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
