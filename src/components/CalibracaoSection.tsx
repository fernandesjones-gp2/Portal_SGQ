import React, { useState, useMemo } from 'react';
import {
  SlidersHorizontal,
  Search,
  Filter,
  AlertTriangle,
  Mail,
  Download,
  PlusCircle,
  Clock,
  CheckCircle,
} from 'lucide-react';
import { CalibracaoItem, UserProfile } from '../types';

interface CalibracaoSectionProps {
  calibracoes: CalibracaoItem[];
  unidades: string[];
  onSendCalibracaoAlert: (item: CalibracaoItem) => void;
  onAddCalibracao: (item: CalibracaoItem) => void;
  currentUser: UserProfile;
}

export const CalibracaoSection: React.FC<CalibracaoSectionProps> = ({
  calibracoes,
  unidades,
  onSendCalibracaoAlert,
  onAddCalibracao,
  currentUser,
}) => {
  const [selectedUnidade, setSelectedUnidade] = useState<string>('Todas as Unidades');
  const [selectedStatus, setSelectedStatus] = useState<string>('todos');
  const [busca, setBusca] = useState<string>('');
  const [modalNovaCalibracao, setModalNovaCalibracao] = useState(false);
  const [laudoNotice, setLaudoNotice] = useState<string | null>(null);

  const [novoEquipamento, setNovoEquipamento] = useState('');
  const [novaTag, setNovaTag] = useState('');
  const [novaUnidade, setNovaUnidade] = useState('DUVAL DE BARROS');
  const [novoSetor, setNovoSetor] = useState('Oficina Mecânica');
  const [novaMarcaModelo, setNovaMarcaModelo] = useState('');
  const [novoNumeroSerie, setNovoNumeroSerie] = useState('');
  const [novoCriterio, setNovoCriterio] = useState('± 4%');
  const [novaDataCalibracao, setNovaDataCalibracao] = useState(
    new Date().toISOString().split('T')[0]
  );
  const [novaDataVencimento, setNovaDataVencimento] = useState('');
  const [novoCertificado, setNovoCertificado] = useState('');
  const [novoLaboratorio, setNovoLaboratorio] = useState('');
  const [novaOS, setNovaOS] = useState('');
  const [novoResponsavel, setNovoResponsavel] = useState(currentUser.nome);
  const [novoEmailResp, setNovoEmailResp] = useState(currentUser.email);

  const hoje = new Date().toISOString().split('T')[0];

  const calibracoesFiltradas = useMemo(() => {
    return calibracoes.filter((item) => {
      const matchUnidade =
        selectedUnidade === 'Todas as Unidades' ||
        item.unidade.toLowerCase() === selectedUnidade.toLowerCase();

      const matchStatus = selectedStatus === 'todos' || item.status === selectedStatus;

      const matchBusca =
        !busca ||
        item.nomeEquipamento.toLowerCase().includes(busca.toLowerCase()) ||
        item.tagEquipamento.toLowerCase().includes(busca.toLowerCase()) ||
        item.numeroCertificado.toLowerCase().includes(busca.toLowerCase()) ||
        item.numeroOS.toLowerCase().includes(busca.toLowerCase()) ||
        item.laboratorioCalibrador.toLowerCase().includes(busca.toLowerCase()) ||
        item.responsavel.toLowerCase().includes(busca.toLowerCase());

      return matchUnidade && matchStatus && matchBusca;
    });
  }, [calibracoes, selectedUnidade, selectedStatus, busca]);

  const totalItens = calibracoes.length;
  const vencidas = calibracoes.filter((c) => c.status === 'Vencido' || c.dataVencimento < hoje);
  const aVencer = calibracoes.filter((c) => c.status === 'A Vencer (30d)');
  const validas = calibracoes.filter((c) => c.status === 'Válido');

  const handleSalvarCalibracao = (e: React.FormEvent) => {
    e.preventDefault();
    if (!novoEquipamento || !novaTag || !novoCertificado || !novaDataVencimento) return;

    const novaItem: CalibracaoItem = {
      id: `cal-${Date.now()}`,
      unidade: novaUnidade,
      setor: novoSetor,
      tagEquipamento: novaTag,
      nomeEquipamento: novoEquipamento,
      marcaModelo: novaMarcaModelo || 'Não especificado',
      numeroSerie: novoNumeroSerie || 'S/N',
      faixaMedicao: 'Geral',
      criterioAceitacao: novoCriterio || '± 2%',
      frequenciaMeses: 12,
      dataUltimaCalibracao: novaDataCalibracao,
      dataVencimento: novaDataVencimento,
      numeroCertificado: novoCertificado,
      laboratorioCalibrador: novoLaboratorio || 'Lab Homologado RBC',
      numeroOS: novaOS || `OS-${Math.floor(1000 + Math.random() * 9000)}`,
      status: novaDataVencimento < hoje ? 'Vencido' : 'Válido',
      responsavel: novoResponsavel,
      emailResponsavel: novoEmailResp,
    };

    onAddCalibracao(novaItem);
    setModalNovaCalibracao(false);
  };

  return (
    <div className="space-y-6">
      {laudoNotice && (
        <div className="px-4 py-3 rounded-2xl bg-[#4E3205] text-white text-xs font-medium flex items-center justify-between shadow-sm">
          <span>{laudoNotice}</span>
          <button
            type="button"
            onClick={() => setLaudoNotice(null)}
            className="text-white/70 hover:text-white ml-4 cursor-pointer"
          >
            ✕
          </button>
        </div>
      )}

      {/* Header */}
      <div className="saritur-card p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <span className="p-3 bg-[#FFFBEB] text-[#B45309] rounded-2xl shrink-0">
            <SlidersHorizontal strokeWidth={1.75} className="w-5 h-5" />
          </span>
          <div>
            <h1 className="text-xl font-bold text-[#4E3205]">
              Controle de Calibração de Equipamentos
            </h1>
            <p className="text-xs text-[#5C554C] mt-0.5">
              Rastreabilidade metrológica RBC, certificados, ordens de serviço e alertas de vencimento
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setModalNovaCalibracao(true)}
          className="px-4 py-2.5 bg-[#F37137] hover:bg-[#E05E24] text-white rounded-xl text-xs font-semibold flex items-center gap-2 transition cursor-pointer whitespace-nowrap self-start md:self-auto"
        >
          <PlusCircle strokeWidth={1.75} className="w-4 h-4" />
          <span>Registrar Instrumento</span>
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="saritur-card p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-[#8C857B]">Total de Instrumentos</p>
            <p className="text-3xl font-bold text-[#4E3205] mt-1 tabular-nums">{totalItens}</p>
            <p className="text-[11px] text-[#8C857B] mt-1">Controlados nas garagens</p>
          </div>
          <div className="p-2.5 rounded-xl bg-[#FAF9F7] text-[#4E3205]">
            <SlidersHorizontal strokeWidth={1.75} className="w-5 h-5" />
          </div>
        </div>

        <div className="saritur-card p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-[#DC2626]">Calibração Vencida</p>
            <p className="text-3xl font-bold text-[#DC2626] mt-1 tabular-nums">{vencidas.length}</p>
            <p className="text-[11px] text-[#8C857B] mt-1">Envio imediato ao laboratório</p>
          </div>
          <div className="p-2.5 rounded-xl bg-[#FEF2F2] text-[#DC2626]">
            <AlertTriangle strokeWidth={1.75} className="w-5 h-5" />
          </div>
        </div>

        <div className="saritur-card p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-[#B45309]">A Vencer em 30 Dias</p>
            <p className="text-3xl font-bold text-[#B45309] mt-1 tabular-nums">{aVencer.length}</p>
            <p className="text-[11px] text-[#8C857B] mt-1">Programar agendamento</p>
          </div>
          <div className="p-2.5 rounded-xl bg-[#FFFBEB] text-[#B45309]">
            <Clock strokeWidth={1.75} className="w-5 h-5" />
          </div>
        </div>

        <div className="saritur-card p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-[#16A34A]">Certificados Válidos</p>
            <p className="text-3xl font-bold text-[#16A34A] mt-1 tabular-nums">{validas.length}</p>
            <p className="text-[11px] text-[#8C857B] mt-1">RBC e laudos em dia</p>
          </div>
          <div className="p-2.5 rounded-xl bg-[#ECFDF5] text-[#16A34A]">
            <CheckCircle strokeWidth={1.75} className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Filtros */}
      <div className="saritur-card p-5 space-y-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#4E3205]">
          <Filter strokeWidth={1.75} className="w-4 h-4 text-[#F37137]" />
          <span>Filtros de Calibração</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-[11px] font-medium text-[#5C554C] mb-1.5">
              Unidade / Garagem
            </label>
            <select
              value={selectedUnidade}
              onChange={(e) => setSelectedUnidade(e.target.value)}
              className="w-full bg-[#FAF9F7] border border-[#E7E5E0] rounded-xl px-3 py-2 text-xs text-[#1F1A14] focus:border-[#F37137] focus:outline-none"
            >
              {unidades.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-medium text-[#5C554C] mb-1.5">
              Status do Vencimento
            </label>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full bg-[#FAF9F7] border border-[#E7E5E0] rounded-xl px-3 py-2 text-xs text-[#1F1A14] focus:border-[#F37137] focus:outline-none"
            >
              <option value="todos">Todos os Status</option>
              <option value="Vencido">Vencidos (Ação Imediata)</option>
              <option value="A Vencer (30d)">A Vencer nos Próximos 30 Dias</option>
              <option value="Válido">Válidos</option>
              <option value="Em Calibração">Em Calibração no Laboratório</option>
            </select>
          </div>

          <div className="lg:col-span-2">
            <label className="block text-[11px] font-medium text-[#5C554C] mb-1.5">
              Buscar Equipamento, Certificado ou Ordem de Serviço (OS)
            </label>
            <div className="relative">
              <Search
                strokeWidth={1.75}
                className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#8C857B]"
              />
              <input
                type="text"
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                placeholder="Ex: Torquímetro, MANO-SM, CAL-2025, OS-CAL-0891..."
                className="w-full bg-[#FAF9F7] border border-[#E7E5E0] rounded-xl pl-9 pr-4 py-2 text-xs text-[#1F1A14] focus:bg-white focus:border-[#F37137] focus:outline-none"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Tabela de Calibrações */}
      <div className="saritur-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAF9F7] text-[#8C857B] font-semibold border-b border-[#E7E5E0]">
              <tr>
                <th className="py-3.5 px-4">TAG / Equipamento</th>
                <th className="py-3.5 px-4">Unidade & Setor</th>
                <th className="py-3.5 px-4">Certificado RBC</th>
                <th className="py-3.5 px-4">OS Vinculada</th>
                <th className="py-3.5 px-4">Datas</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFECE7] bg-white">
              {calibracoesFiltradas.map((item) => {
                const isVencida = item.status === 'Vencido' || item.dataVencimento < hoje;
                return (
                  <tr key={item.id} className="hover:bg-[#FAF9F7] transition-colors">
                    <td className="py-3.5 px-4">
                      <span className="font-semibold text-[#F37137] block">
                        {item.tagEquipamento}
                      </span>
                      <span className="font-semibold text-[#1F1A14] block">
                        {item.nomeEquipamento}
                      </span>
                      <span className="text-[11px] text-[#8C857B]">
                        {item.marcaModelo} · S/N {item.numeroSerie}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="font-medium text-[#1F1A14] block">{item.unidade}</span>
                      <span className="text-[11px] text-[#8C857B]">{item.setor}</span>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="font-semibold text-[#4E3205] block tabular-nums">
                        {item.numeroCertificado}
                      </span>
                      <span className="text-[11px] text-[#8C857B]">
                        {item.laboratorioCalibrador}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="font-mono font-medium text-[#4E3205] tabular-nums">
                        {item.numeroOS}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 tabular-nums">
                      <span className="text-[11px] text-[#8C857B] block">
                        Calib: {item.dataUltimaCalibracao}
                      </span>
                      <span
                        className={`font-semibold text-xs ${
                          isVencida ? 'text-[#DC2626]' : 'text-[#1F1A14]'
                        }`}
                      >
                        Venc: {item.dataVencimento}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`text-[11px] font-semibold ${
                          item.status === 'Válido'
                            ? 'text-[#16A34A]'
                            : item.status === 'A Vencer (30d)'
                            ? 'text-[#B45309]'
                            : 'text-[#DC2626]'
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            setLaudoNotice(
                              `Laudo metrológico ${item.numeroCertificado} (Critério: ${item.criterioAceitacao}) preparado.`
                            );
                            setTimeout(() => setLaudoNotice(null), 3500);
                          }}
                          className="p-2 rounded-lg bg-[#F5F4F1] hover:bg-[#EFECE7] text-[#4E3205] transition cursor-pointer"
                          title="Baixar Laudo / Certificado"
                        >
                          <Download strokeWidth={1.75} className="w-3.5 h-3.5" />
                        </button>

                        <button
                          type="button"
                          onClick={() => onSendCalibracaoAlert(item)}
                          className="px-2.5 py-1.5 rounded-lg bg-[#FEF2F2] hover:bg-[#FEE2E2] text-[#B91C1C] font-semibold text-[11px] flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap"
                          title="Enviar Alerta de Vencimento por E-mail"
                        >
                          <Mail strokeWidth={1.75} className="w-3.5 h-3.5" />
                          <span>Alerta E-mail</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL: Nova Calibração */}
      {modalNovaCalibracao && (
        <div className="fixed inset-0 z-50 bg-[#1F1A14]/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full border border-[#E7E5E0] shadow-2xl overflow-hidden">
            <div className="bg-[#4E3205] px-6 py-4 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <SlidersHorizontal strokeWidth={1.75} className="w-5 h-5 text-[#F6D317]" />
                <div>
                  <h3 className="font-semibold text-sm">Registrar Calibração de Equipamento</h3>
                  <p className="text-[11px] text-white/75">
                    Insira os dados do laudo metrológico, OS e certificado
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setModalNovaCalibracao(false)}
                className="text-white/70 hover:text-white text-lg font-semibold p-1 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form
              onSubmit={handleSalvarCalibracao}
              className="p-6 space-y-4 text-xs max-h-[82vh] overflow-y-auto"
            >
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-[#4E3205] mb-1">
                    Nome do Equipamento <span className="text-[#DC2626]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={novoEquipamento}
                    onChange={(e) => setNovoEquipamento(e.target.value)}
                    placeholder="Ex: Torquímetro de Estalo 1/2"
                    className="w-full bg-[#FAF9F7] border border-[#E7E5E0] rounded-xl p-2.5 text-xs text-[#1F1A14] focus:border-[#F37137] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-[#4E3205] mb-1">
                    TAG do Equipamento <span className="text-[#DC2626]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={novaTag}
                    onChange={(e) => setNovaTag(e.target.value)}
                    placeholder="Ex: TORQ-DB-005"
                    className="w-full bg-[#FAF9F7] border border-[#E7E5E0] rounded-xl p-2.5 text-xs text-[#1F1A14] focus:border-[#F37137] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-[#4E3205] mb-1">
                    Unidade *
                  </label>
                  <select
                    value={novaUnidade}
                    onChange={(e) => setNovaUnidade(e.target.value)}
                    className="w-full bg-[#FAF9F7] border border-[#E7E5E0] rounded-xl p-2.5 text-xs text-[#1F1A14] focus:border-[#F37137] focus:outline-none"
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
                  <label className="block text-[11px] font-semibold text-[#4E3205] mb-1">
                    Setor
                  </label>
                  <input
                    type="text"
                    value={novoSetor}
                    onChange={(e) => setNovoSetor(e.target.value)}
                    className="w-full bg-[#FAF9F7] border border-[#E7E5E0] rounded-xl p-2.5 text-xs text-[#1F1A14] focus:border-[#F37137] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-[#4E3205] mb-1">
                    Marca & Modelo
                  </label>
                  <input
                    type="text"
                    value={novaMarcaModelo}
                    onChange={(e) => setNovaMarcaModelo(e.target.value)}
                    placeholder="Ex: Gedore"
                    className="w-full bg-[#FAF9F7] border border-[#E7E5E0] rounded-xl p-2.5 text-xs text-[#1F1A14] focus:border-[#F37137] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-[#4E3205] mb-1">
                    Número de Série
                  </label>
                  <input
                    type="text"
                    value={novoNumeroSerie}
                    onChange={(e) => setNovoNumeroSerie(e.target.value)}
                    placeholder="Ex: SN-88910"
                    className="w-full bg-[#FAF9F7] border border-[#E7E5E0] rounded-xl p-2.5 text-xs text-[#1F1A14] focus:border-[#F37137] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-[#4E3205] mb-1">
                    Critério de Aceitação
                  </label>
                  <input
                    type="text"
                    value={novoCriterio}
                    onChange={(e) => setNovoCriterio(e.target.value)}
                    className="w-full bg-[#FAF9F7] border border-[#E7E5E0] rounded-xl p-2.5 text-xs text-[#1F1A14] focus:border-[#F37137] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-[#4E3205] mb-1">
                    Data da Calibração
                  </label>
                  <input
                    type="date"
                    required
                    value={novaDataCalibracao}
                    onChange={(e) => setNovaDataCalibracao(e.target.value)}
                    className="w-full bg-[#FAF9F7] border border-[#E7E5E0] rounded-xl p-2.5 text-xs text-[#1F1A14] focus:border-[#F37137] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-[#4E3205] mb-1">
                    Data de Vencimento <span className="text-[#DC2626]">*</span>
                  </label>
                  <input
                    type="date"
                    required
                    value={novaDataVencimento}
                    onChange={(e) => setNovaDataVencimento(e.target.value)}
                    className="w-full bg-[#FAF9F7] border border-[#E7E5E0] rounded-xl p-2.5 text-xs text-[#1F1A14] focus:border-[#F37137] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-[#4E3205] mb-1">
                    Nº Certificado <span className="text-[#DC2626]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={novoCertificado}
                    onChange={(e) => setNovoCertificado(e.target.value)}
                    placeholder="CAL-2026-9901"
                    className="w-full bg-[#FAF9F7] border border-[#E7E5E0] rounded-xl p-2.5 text-xs text-[#1F1A14] focus:border-[#F37137] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-[#4E3205] mb-1">
                    Laboratório RBC
                  </label>
                  <input
                    type="text"
                    value={novoLaboratorio}
                    onChange={(e) => setNovoLaboratorio(e.target.value)}
                    placeholder="LabMet Soluções"
                    className="w-full bg-[#FAF9F7] border border-[#E7E5E0] rounded-xl p-2.5 text-xs text-[#1F1A14] focus:border-[#F37137] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-[#4E3205] mb-1">
                    Nº OS Vinculada
                  </label>
                  <input
                    type="text"
                    value={novaOS}
                    onChange={(e) => setNovaOS(e.target.value)}
                    placeholder="OS-CAL-1044"
                    className="w-full bg-[#FAF9F7] border border-[#E7E5E0] rounded-xl p-2.5 text-xs text-[#1F1A14] focus:border-[#F37137] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-[#4E3205] mb-1">
                    Responsável
                  </label>
                  <input
                    type="text"
                    value={novoResponsavel}
                    onChange={(e) => setNovoResponsavel(e.target.value)}
                    className="w-full bg-[#FAF9F7] border border-[#E7E5E0] rounded-xl p-2.5 text-xs text-[#1F1A14] focus:border-[#F37137] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-[#4E3205] mb-1">
                    E-mail para Alertas
                  </label>
                  <input
                    type="email"
                    value={novoEmailResp}
                    onChange={(e) => setNovoEmailResp(e.target.value)}
                    className="w-full bg-[#FAF9F7] border border-[#E7E5E0] rounded-xl p-2.5 text-xs text-[#1F1A14] focus:border-[#F37137] focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#EFECE7]">
                <button
                  type="button"
                  onClick={() => setModalNovaCalibracao(false)}
                  className="px-4 py-2 rounded-xl bg-[#F5F4F1] hover:bg-[#EFECE7] text-[#4E3205] font-semibold text-xs transition cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#F37137] hover:bg-[#E05E24] text-white font-semibold text-xs flex items-center gap-1.5 transition cursor-pointer"
                >
                  <CheckCircle strokeWidth={1.75} className="w-3.5 h-3.5" />
                  <span>Salvar Instrumento</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
