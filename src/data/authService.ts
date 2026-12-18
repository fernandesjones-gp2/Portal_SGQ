import { UserProfile, ProcedimentoItem, RiscoItem } from '../types';

/**
 * BANCO DE DADOS DE COLABORADORES DO GRUPO SARITUR (SIMULAÇÃO ERP / RH)
 * O acesso ao Portal SGQ é autenticado exclusivamente via CPF + Chapa (Matrícula).
 * O sistema cruza as credenciais no ERP para derivar automaticamente Função, Unidade, Setor e Perfil RBAC.
 */
export const bancoColaboradoresRH: UserProfile[] = [
  {
    nome: 'Tatiane Vilanova',
    email: 'tatiane.vilanova@saritur.com.br',
    cpf: '028.914.556-32',
    matricula: 'SAR-0010',
    cargo: 'Analista de Gestão da Qualidade',
    setor: 'Qualidade / SGQ',
    unidade: 'ADM Central',
    role: 'qualidade',
    supervisorImediato: {
      nome: 'Diretoria de Governança & SGI',
      cargo: 'Diretor Geral de Operações e Qualidade',
      email: 'diretoria.qualidade@saritur.com.br',
    },
    procedimentosLiberados: ['*'], // Acesso a tudo
  },
  {
    nome: 'Carlos Eduardo Nogueira',
    email: 'carlos.eduardo@saritur.com.br',
    cpf: '142.678.910-44',
    matricula: 'SAR-1025',
    cargo: 'Gestor Operacional de Tráfego',
    setor: 'Operações / Tráfego',
    unidade: 'Duval de Barros',
    role: 'gestor',
    supervisorImediato: {
      nome: 'Gerência Geral de Operações Rodoviárias',
      cargo: 'Gerente Executivo de Tráfego',
      email: 'gerencia.operacoes@saritur.com.br',
    },
    procedimentosLiberados: ['*'], // Liderança visualiza e solicita novos processos
  },
  {
    nome: 'Marcos Vinícius Barbosa',
    email: 'marcos.vinicius@saritur.com.br',
    cpf: '235.891.442-18',
    matricula: 'SAR-1088',
    cargo: 'Supervisor de Manutenção',
    setor: 'Manutenção / Garagem',
    unidade: 'São Marcos',
    role: 'gestor',
    supervisorImediato: {
      nome: 'Gerência de Engenharia e Manutenção de Frota',
      cargo: 'Gerente Geral de Manutenção',
      email: 'gerencia.manutencao@saritur.com.br',
    },
    procedimentosLiberados: ['*'],
  },
  {
    nome: 'José Roberto de Souza',
    email: 'jose.roberto@saritur.com.br',
    cpf: '451.239.880-92',
    matricula: 'SAR-4109',
    cargo: 'Mecânico Diesel Sênior',
    setor: 'Mecânica / Oficina',
    unidade: 'Duval de Barros',
    role: 'colaborador',
    supervisorImediato: {
      nome: 'Carlos Eduardo Nogueira',
      cargo: 'Gestor Operacional de Tráfego / Garagem',
      email: 'carlos.eduardo@saritur.com.br',
    },
    procedimentosLiberados: [
      '14 - Book Manutenção',
      'GRD 16',
      'GRD 96',
      'GRD 49',
      'GRD 58',
      '270',
      'NR 10',
      'NR 35',
      'TBI',
      'Qualidade',
    ],
  },
  {
    nome: 'Raimundo Nonato Oliveira',
    email: 'raimundo.nonato@saritur.com.br',
    cpf: '512.943.771-05',
    matricula: 'SAR-2841',
    cargo: 'Motorista Rodoviário',
    setor: 'Tráfego Operacional',
    unidade: 'Lagoa Santa',
    role: 'colaborador',
    supervisorImediato: {
      nome: 'Carlos Eduardo Nogueira',
      cargo: 'Gestor Operacional de Tráfego',
      email: 'carlos.eduardo@saritur.com.br',
    },
    procedimentosLiberados: [
      'GRD 02',
      'GRD 28',
      '19 - Book Tráfego',
      '270',
      'Res. 789',
      'TBI',
      'Qualidade',
    ],
  },
  {
    nome: 'Alexsandro Florentino',
    email: 'alexsandro.silva@saritur.com.br',
    cpf: '389.201.765-11',
    matricula: 'SAR-3920',
    cargo: 'Manobrista',
    setor: 'Tráfego',
    unidade: 'Duval de Barros',
    role: 'colaborador',
    supervisorImediato: {
      nome: 'Carlos Eduardo Nogueira',
      cargo: 'Gestor Operacional de Tráfego',
      email: 'carlos.eduardo@saritur.com.br',
    },
    procedimentosLiberados: [
      'GRD 75',
      'NR 20',
      'NR 35',
      '270',
      'TBI',
      'Qualidade',
    ],
  },
  {
    nome: 'Valdemir Antunes',
    email: 'valdemir.antunes@saritur.com.br',
    cpf: '601.774.229-83',
    matricula: 'SAR-5201',
    cargo: 'Frentista / Lubrificador',
    setor: 'Abastecimento / Pista',
    unidade: 'Timóteo',
    role: 'colaborador',
    supervisorImediato: {
      nome: 'Marcos Vinícius Barbosa',
      cargo: 'Supervisor de Manutenção e Garagem',
      email: 'marcos.vinicius@saritur.com.br',
    },
    procedimentosLiberados: [
      'GRD 75',
      'NR 20',
      '270',
      'TBI',
      'Qualidade',
    ],
  },
];

/**
 * Limpa formatação de CPF e Chapa para busca tolerante
 */
export function normalizarCpf(cpf: string): string {
  return cpf.replace(/\D/g, '');
}

export function normalizarChapa(chapa: string): string {
  return chapa.trim().toUpperCase();
}

/**
 * Autenticação oficial via CPF + Chapa (integração simulada com banco RH/ERP)
 */
export function autenticarPorCpfEChapa(
  cpfInput: string,
  chapaInput: string
): { success: boolean; user?: UserProfile; mensagem: string } {
  const cpfClean = normalizarCpf(cpfInput);
  const chapaClean = normalizarChapa(chapaInput);

  if (!cpfClean || !chapaClean) {
    return {
      success: false,
      mensagem: 'Informe o CPF e a Chapa funcional para autenticar.',
    };
  }

  const userEncontrado = bancoColaboradoresRH.find((u) => {
    const uCpfClean = normalizarCpf(u.cpf);
    const uChapaClean = normalizarChapa(u.matricula);

    // Permite buscar com ou sem prefixo "SAR-"
    const chapaSemPrefixo = uChapaClean.replace('SAR-', '');
    const inputSemPrefixo = chapaClean.replace('SAR-', '');

    return (
      uCpfClean === cpfClean &&
      (uChapaClean === chapaClean || chapaSemPrefixo === inputSemPrefixo)
    );
  });

  if (!userEncontrado) {
    return {
      success: false,
      mensagem:
        'Credenciais não localizadas no banco de dados do RH/ERP da Saritur. Verifique o CPF e a Chapa digitados.',
    };
  }

  return {
    success: true,
    user: userEncontrado,
    mensagem: `Autenticação confirmada via ERP Saritur! Bem-vindo(a), ${userEncontrado.nome}.`,
  };
}

/**
 * ISO 9001 - Cláusula 7.5.3: Controle de Informação Documentada / Confidencialidade e Uso Impróprio
 * Validação de acesso ao documento com base na Matriz de Cargos e Competências
 */
export function verificarAcessoDocumento(
  user: UserProfile,
  procedimento: ProcedimentoItem
): { permitido: boolean; motivoBloqueio?: string } {
  // Administrador da Qualidade tem acesso irrestrito
  if (user.role === 'qualidade') {
    return { permitido: true };
  }

  // Liderança tem acesso a procedimentos operacionais e corporativos
  if (user.role === 'gestor') {
    return { permitido: true };
  }

  // Colaboradores: Acesso restrito aos documentos da sua Matriz de Cargos e Competências
  const permitidos = user.procedimentosLiberados || [];
  if (permitidos.includes('*')) {
    return { permitido: true };
  }

  const cod = procedimento.codigo.toLowerCase();
  const tit = procedimento.titulo.toLowerCase();
  const set = procedimento.setor.toLowerCase();
  const userSetor = user.setor.toLowerCase();
  const userCargo = user.cargo.toLowerCase();

  // Verifica se o código, título ou tags coincidem com a lista da matriz do colaborador
  const pertenceAoCargo = permitidos.some((p) => {
    const termo = p.toLowerCase();
    return cod.includes(termo) || tit.includes(termo);
  });

  // Também verifica se o posto aplicável do procedimento inclui o posto do colaborador
  const postoCompativel = procedimento.postoAplicavel?.some((posto) => {
    const p = posto.toLowerCase();
    return (
      p === 'geral' ||
      userSetor.includes(p) ||
      userCargo.includes(p) ||
      (p.includes('oficina') && (userCargo.includes('mecân') || userSetor.includes('oficina'))) ||
      (p.includes('tráfego') && (userCargo.includes('motor') || userCargo.includes('manob'))) ||
      (p.includes('abastecimento') && (userCargo.includes('frent') || userSetor.includes('pista'))) ||
      (p.includes('almoxarifado') && userSetor.includes('almox'))
    );
  });

  if (pertenceAoCargo || postoCompativel) {
    return { permitido: true };
  }

  return {
    permitido: false,
    motivoBloqueio: `Acesso Restrito (ISO 9001 - Cláusula 7.5.3): A Matriz de Cargos e Competências não prevê essa liberação para o perfil logado no momento (${user.cargo} - ${user.setor}). O documento "${procedimento.codigo} - ${procedimento.titulo}" contém diretrizes de controle restrito.`,
  };
}

/**
 * Validação de permissão para solicitar novos procedimentos ou revisões
 */
export function verificarPermissaoCriarProcesso(user: UserProfile): {
  permitido: boolean;
  mensagem: string;
} {
  if (user.role === 'qualidade') {
    return {
      permitido: true,
      mensagem: 'Perfil Administrador da Qualidade: Permissão total para criar, revisar ou revogar processos.',
    };
  }

  if (user.role === 'gestor') {
    return {
      permitido: true,
      mensagem: 'Perfil Liderança: Você pode estruturar o escopo e submeter a Solicitação de Novo Processo à Qualidade.',
    };
  }

  const supervisor = user.supervisorImediato?.nome || 'Supervisor ou Coordenador direto';
  return {
    permitido: false,
    mensagem: `Seu perfil atual não permite a solicitação de novos processos. Por favor, leve sua sugestão de melhoria ao seu Supervisor ou Coordenador direto (${supervisor}).`,
  };
}

/**
 * Validação de permissão para tratar riscos (RBAC Unidade)
 */
export function verificarPermissaoTratarRisco(
  user: UserProfile,
  risco: RiscoItem
): { permitido: boolean; mensagem?: string } {
  if (user.role === 'qualidade') {
    return { permitido: true };
  }

  if (user.role === 'gestor') {
    const mesmaUnidade =
      risco.unidade.toLowerCase().trim() === user.unidade.toLowerCase().trim() ||
      user.unidade === 'Todas' ||
      user.unidade === 'ADM Central';

    if (mesmaUnidade) {
      return { permitido: true };
    }

    return {
      permitido: false,
      mensagem: `Acesso Restrito por Unidade (ISO 9001 - RBAC): Seu perfil de liderança está alocado na unidade "${user.unidade}". Você só pode tratar e alterar riscos da sua própria unidade.`,
    };
  }

  return {
    permitido: false,
    mensagem: `Seu perfil operacional (${user.cargo}) permite apenas a visualização consultiva dos riscos mapeados para sua unidade (${user.unidade}).`,
  };
}
