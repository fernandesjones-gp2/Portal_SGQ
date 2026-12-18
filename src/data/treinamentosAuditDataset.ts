import { ColaboradorTreinamentoAudit } from '../types';
import { fullSariturAuditRecords } from './sariturCsvData';

export const initialColaboradoresAudit: ColaboradorTreinamentoAudit[] = fullSariturAuditRecords.map(
  (rec, index) => {
    const isOk = rec.status === 'OK';
    const isPendente = rec.status === 'Pendente';

    // Determinar quais treinamentos específicos para a função
    const isMotorista = rec.funcao.includes('MOTORISTA');
    const isManobrista = rec.funcao.includes('MANOBRISTA');
    const isServGerais = rec.funcao.includes('SERV GERAIS');
    const isAlmoxarife = rec.funcao.includes('ALMOXARIFE') || rec.funcao.includes('AUX ALMOXARIFADO');
    const isMecanico = rec.funcao.includes('MECÂNICO') || rec.funcao.includes('MECANICO');
    const isEletricista = rec.funcao.includes('ELETRICISTA');

    const listaTreinamentos = [];

    // TBI é universal
    listaTreinamentos.push({
      nomeTreinamento: 'TBI - Treinamento Básico de Integração',
      status: (isOk ? 'Realizado' : 'Pendente') as 'Realizado' | 'Pendente',
      dataConclusao: isOk ? rec.concluidoEm || rec.dataConferencia : undefined,
      cargaHoraria: '4h',
      frequencia: 'Admissão',
    });

    // Treinamento básico de qualidade
    listaTreinamentos.push({
      nomeTreinamento: 'Treinamento Básico de Gestão da Qualidade (SGQ)',
      status: (isOk ? 'Realizado' : 'Pendente') as 'Realizado' | 'Pendente',
      dataConclusao: isOk ? rec.concluidoEm || rec.dataConferencia : undefined,
      cargaHoraria: '2h',
      frequencia: 'Admissão',
    });

    // 270-NRs
    listaTreinamentos.push({
      nomeTreinamento: "270-NR's Segurança do Trabalho e Meio Ambiente",
      status: (isOk ? 'Realizado' : 'Pendente') as 'Realizado' | 'Pendente',
      dataConclusao: isOk ? rec.concluidoEm || rec.dataConferencia : undefined,
      cargaHoraria: '4h',
      frequencia: 'Anual',
    });

    if (isMotorista) {
      listaTreinamentos.push({
        nomeTreinamento: 'Curso Transporte Coletivo de Passageiros (RES. 789/2020)',
        status: (isOk ? 'Realizado' : 'Pendente') as 'Realizado' | 'Pendente',
        dataConclusao: isOk ? '05/01/2026' : undefined,
        cargaHoraria: '50h',
        frequencia: '5 Anos (Validade CNH)',
      });
      listaTreinamentos.push({
        nomeTreinamento: 'GRD 02 - Achados e Perdidos',
        status: (isOk ? 'Realizado' : 'Pendente') as 'Realizado' | 'Pendente',
        dataConclusao: isOk ? rec.concluidoEm : undefined,
        cargaHoraria: '1h',
        frequencia: 'Admissão',
      });
      listaTreinamentos.push({
        nomeTreinamento: 'GRD 28 - Motorista e Cobrador (Urbano e Rodoviário)',
        status: (isOk ? 'Realizado' : 'Pendente') as 'Realizado' | 'Pendente',
        dataConclusao: isOk ? rec.concluidoEm : undefined,
        cargaHoraria: '4h',
        frequencia: 'Admissão',
      });
    }

    if (isManobrista) {
      listaTreinamentos.push({
        nomeTreinamento: 'GRD 75 - Abastecimento e Medição da Frota',
        status: (isOk ? 'Realizado' : 'Pendente') as 'Realizado' | 'Pendente',
        cargaHoraria: '2h',
        frequencia: 'Admissão',
      });
      listaTreinamentos.push({
        nomeTreinamento: 'NR 20 Curso Básico para Trabalho com Inflamáveis e Combustíveis',
        status: (isOk ? 'Realizado' : 'Pendente') as 'Realizado' | 'Pendente',
        cargaHoraria: '8h',
        frequencia: '3 Anos',
      });
      listaTreinamentos.push({
        nomeTreinamento: 'NR 35 Trabalho em Altura',
        status: (isOk ? 'Realizado' : 'Pendente') as 'Realizado' | 'Pendente',
        cargaHoraria: '8h',
        frequencia: '2 Anos',
      });
    }

    if (isServGerais) {
      listaTreinamentos.push({
        nomeTreinamento: 'GRD 16 - Limpeza e Higienização de Ônibus',
        status: (isOk ? 'Realizado' : 'Pendente') as 'Realizado' | 'Pendente',
        cargaHoraria: '2h',
        frequencia: 'Admissão',
      });
    }

    if (isAlmoxarife) {
      listaTreinamentos.push({
        nomeTreinamento: '08 - Book de Processos - Almoxarifado',
        status: (isOk ? 'Realizado' : 'Pendente') as 'Realizado' | 'Pendente',
        cargaHoraria: '4h',
        frequencia: 'Admissão',
      });
      listaTreinamentos.push({
        nomeTreinamento: 'GRD 47 - Processo de Compras e Cotações',
        status: (isOk ? 'Realizado' : 'Pendente') as 'Realizado' | 'Pendente',
        cargaHoraria: '2h',
        frequencia: 'Admissão',
      });
    }

    if (isMecanico) {
      listaTreinamentos.push({
        nomeTreinamento: '14 - Book de Processos - Manutenção',
        status: (isOk ? 'Realizado' : 'Pendente') as 'Realizado' | 'Pendente',
        cargaHoraria: '4h',
        frequencia: 'Admissão',
      });
      listaTreinamentos.push({
        nomeTreinamento: 'GRD 96 - Rotina de Manutenção e Diagnóstico Mecânico',
        status: (isOk ? 'Realizado' : 'Pendente') as 'Realizado' | 'Pendente',
        cargaHoraria: '4h',
        frequencia: 'Admissão',
      });
    }

    if (isEletricista) {
      listaTreinamentos.push({
        nomeTreinamento: 'GRD 97 - Recarga e Teste de Baterias',
        status: (isOk ? 'Realizado' : 'Pendente') as 'Realizado' | 'Pendente',
        cargaHoraria: '2h',
        frequencia: 'Admissão',
      });
      listaTreinamentos.push({
        nomeTreinamento: 'NR 10 Segurança em Instalações e Serviços em Eletricidade',
        status: (isOk ? 'Realizado' : 'Pendente') as 'Realizado' | 'Pendente',
        cargaHoraria: '40h',
        frequencia: '2 Anos',
      });
    }

    // Status de conformidade
    let statusConformidade: 'Conforme' | 'Pendente' | 'Crítico' = 'Pendente';
    if (isOk) {
      statusConformidade = 'Conforme';
    } else if (index % 5 === 0) {
      statusConformidade = 'Crítico';
    }

    return {
      id: `audit-${rec.matricula}-${index}`,
      matricula: rec.matricula,
      nome: rec.nome,
      cargo: rec.funcao,
      setor: isMotorista || isManobrista ? 'Tráfego / Operação' : isMecanico || isServGerais ? 'Manutenção' : 'Geral / ADM',
      unidade: rec.unidade,
      dataAdmissao: rec.admissao,
      semanaAuditoria: `Semana de ${rec.dataConferencia}`,
      statusConformidade: statusConformidade,
      treinamentosObrigatorios: listaTreinamentos,
      observacaoAuditoria: rec.observacao || (isOk ? '100% dos treinamentos concluídos conforme Matriz de Competências' : `Pendente de ${rec.pendencias.length} cursos/GRDs obrigatórios.`),
    };
  }
);
