import { ProvaTreinamento, ResultadoProvaTreinamento, QuestaoProvaTreinamento, ProcedimentoItem } from '../types';

// Banco de Provas Oficiais do SGQ Saritur
export const initialProvas: ProvaTreinamento[] = [
  {
    id: 'prova-grd-28',
    treinamentoNome: 'GRD 28 - Motorista e Cobrador (Urbano e Rodoviário)',
    procedimentoCodigo: 'GRD 28',
    procedimentoTitulo: 'Guia de Rotina - Motorista e Cobrador (Urbano e Rodoviário)',
    revisao: 'Rev. 07',
    descricaoProcessoBase:
      'Instruções completas para condutores e cobradores, desde a inspeção pré-viagem (checklist), condução defensiva, embarque prioritário e prestação de contas.',
    notaMinimaAprovacao: 75,
    confereGestorStatus: 'Aprovada pelo Gestor',
    dataCriacao: '18/01/2026',
    responsavelElaboracao: 'Carlos Eduardo Nogueira (Gestor de Tráfego) & SGQ',
    questoes: [
      {
        id: 'q1',
        pergunta:
          'De acordo com a GRD 28 (Rev. 07), qual é a primeira ação obrigatória que o motorista deve executar antes de dar a partida e sair da garagem?',
        alternativas: [
          'Preencher a folha de ponto e ligar imediatamente o ar-condicionado',
          'Realizar a inspeção visual pré-viagem (pneus, luzes, freios, cinto e extintor) e preencher o Checklist no Globus Mobile',
          'Apenas verificar o nível de combustível pelo painel eletrônico',
          'Aguardar o sinal sonoro do fiscal de tráfego sem descer do veículo',
        ],
        respostaCorreta: 1,
        explicacao:
          'A GRD 28 exige a inspeção pré-viagem completa e o registro do checklist no aplicativo antes de qualquer movimentação para garantir a segurança dos passageiros e da frota.',
        topicoProcesso: 'Inspeção Pré-Viagem & Checklist',
      },
      {
        id: 'q2',
        pergunta:
          'Caso ocorra uma anomalia mecânica súbita ou luz de advertência acesa no painel durante a viagem rodoviária, qual é o procedimento correto?',
        alternativas: [
          'Continuar a viagem normalmente até a rodoviária mais próxima para não atrasar o horário',
          'Desligar o sensor de advertência e reiniciar o motor em movimento',
          'Imobilizar o veículo em local seguro (acostamento/posto), sinalizar com triângulo, acionar o CCO da Saritur e orientar os passageiros',
          'Pedir ajuda a passageiros para empurrar o ônibus até o acostamento',
        ],
        respostaCorreta: 2,
        explicacao:
          'A segurança é inegociável na Saritur. Qualquer alerta crítico exige parada segura, sinalização regulamentar e comunicação imediata ao CCO (Centro de Controle Operacional).',
        topicoProcesso: 'Segurança Operacional & Comunicação ao CCO',
      },
      {
        id: 'q3',
        pergunta:
          'Em relação ao atendimento a idosos, gestantes e pessoas com deficiência (PCD), qual é a diretriz mandatória da Saritur?',
        alternativas: [
          'Garantir assento prioritário, operar o elevador de acessibilidade com atenção e aguardar o passageiro estar totalmente acomodado antes de arrancar',
          'Permitir o embarque somente se houver assentos livres na parte traseira',
          'Cobrar taxa adicional de embarque assistido',
          'Orientar o passageiro a utilizar outro horário de menor movimento',
        ],
        respostaCorreta: 0,
        explicacao:
          'A Política de Atendimento Humanizado e as diretrizes da GRD 28 exigem paciência, operação zelosa da plataforma elevatória e partida suave após acomodação.',
        topicoProcesso: 'Atendimento ao Cliente & Acessibilidade',
      },
      {
        id: 'q4',
        pergunta:
          'Sobre o uso de celular e aparelhos sonoros durante a condução do veículo, a política de Direção Preventiva da Saritur estabelece que:',
        alternativas: [
          'É permitido utilizar fones de ouvido bluetooth com volume baixo',
          'É estritamente proibido o uso de telefone celular ou fones de ouvido ao volante, sendo infração gravíssima passível de medidas disciplinares',
          'O uso é liberado em trechos retos de rodovia com pouco movimento',
          'Pode ser utilizado se fixado no painel para ver vídeos',
        ],
        respostaCorreta: 1,
        explicacao:
          'Tolerância zero para uso de celular na direção. O foco total na via é um pilar da Política da Qualidade e Segurança Rodoviária da Saritur.',
        topicoProcesso: 'Direção Defensiva & Foco Total',
      },
    ],
  },
  {
    id: 'prova-book-manutencao',
    treinamentoNome: '14 - Book Manutenção',
    procedimentoCodigo: '14 - Book Manutenção',
    procedimentoTitulo: 'Book de Processos - Manutenção Preventiva e Corretiva',
    revisao: 'Rev. 06',
    descricaoProcessoBase:
      'Diretrizes completas para revisões periódicas de veículos, intervenções em motores, suspensão, freios pneumáticos, bloqueio de segurança (LOTO) e descarte de resíduos.',
    notaMinimaAprovacao: 75,
    confereGestorStatus: 'Aprovada pelo Gestor',
    dataCriacao: '20/01/2026',
    responsavelElaboracao: 'Marcos Vinícius Barbosa (Sup. Manutenção) & SGQ',
    questoes: [
      {
        id: 'qm1',
        pergunta:
          'Qual é o procedimento mandatório antes de qualquer intervenção mecânica embaixo de um veículo na vala da oficina da Saritur?',
        alternativas: [
          'Apenas puxar o freio de estacionamento',
          'Aplicar calços nas rodas em ambos os sentidos, sinalizar a chave com etiqueta LOTO (Bloqueio de Partida) e utilizar óculos e bota de segurança',
          'Desligar o som da garagem',
          'Pedir para o manobrista acelerar o motor para teste preliminar',
        ],
        respostaCorreta: 1,
        explicacao:
          'O Book de Manutenção (Rev. 06) determina que toda intervenção em vala exige calços duplos, trava de volante/chave LOTO e EPIs completos conforme a NR 12/NR 22.',
        topicoProcesso: 'Segurança em Vala & LOTO (Bloqueio)',
      },
      {
        id: 'qm2',
        pergunta:
          'Após a substituição ou remoção de rodas e tambores de freio, qual é a exigência normativa para o aperto dos parafusos de roda?',
        alternativas: [
          'Apertar com chave pneumática no máximo até travar sem conferência',
          'Utilizar torquímetro calibrado (com certificado válido) aplicando o torque nominal do fabricante em cruz e registrar na OS',
          'Dar aperto manual com alavanca de cano',
          'Apenas rosquear com as mãos até o veículo rodar 50 km',
        ],
        respostaCorreta: 1,
        explicacao:
          'O controle metrológico da ISO 9001 (Cláusula 7.1.5) exige torquímetro calibrado e aplicação do torque em cruz especificado na O.S. para evitar soltura de rodas.',
        topicoProcesso: 'Controle Metrológico & Torque de Rodas',
      },
      {
        id: 'qm3',
        pergunta:
          'Qual é a destinação ambiental correta de óleos lubrificantes usados e filtros de óleo substituídos na oficina?',
        alternativas: [
          'Despejar na canaleta comum da pista de lavagem',
          'Armazenar em tambores identificados para coleta por empresa licenciada e descartar os filtros no container de resíduos perigosos (Classe I)',
          'Misturar com o lixo orgânico comum da garagem',
          'Queimar nos fundos da oficina em tambor de metal',
        ],
        respostaCorreta: 1,
        explicacao:
          'Em conformidade com a ISO 14001 e o Book de Manutenção, óleos usados são recolhidos para rerrefino e filtros são tratados como resíduos Classe I perigosos.',
        topicoProcesso: 'Gestão Ambiental & Resíduos Perigosos',
      },
      {
        id: 'qm4',
        pergunta:
          'Quando um serviço mecânico é concluído, o que deve ser feito no sistema Globus Manutenção antes de liberar o ônibus para a operação?',
        alternativas: [
          'Deixar a OS aberta e avisar verbalmente o manobrista',
          'Apontar as peças utilizadas, horas trabalhadas, assinar a OS pelo mecânico e supervisor e dar baixa de liberação técnica',
          'Apenas desligar o computador da oficina',
          'Transferir a OS para o setor de compras',
        ],
        respostaCorreta: 1,
        explicacao:
          'A rastreabilidade da ISO 9001 exige apontamento completo de peças, serviços e validação do supervisor para fechamento da Ordem de Serviço.',
        topicoProcesso: 'Encerramento de OS & Rastreabilidade',
      },
    ],
  },
  {
    id: 'prova-grd-75',
    treinamentoNome: 'GRD 75 - Abastecimento e Medição da Frota',
    procedimentoCodigo: 'GRD 75',
    procedimentoTitulo: 'Guia de Rotina - Abastecimento e Medição de Frota',
    revisao: 'Rev. 05',
    descricaoProcessoBase:
      'Operação de bombas de diesel S10, Arla 32, registro de odômetro, aterramento antiestático e procedimentos de contenção de derramamentos (NR 20).',
    notaMinimaAprovacao: 75,
    confereGestorStatus: 'Aprovada pelo Gestor',
    dataCriacao: '22/01/2026',
    responsavelElaboracao: 'Supervisão de Abastecimento & SGQ',
    questoes: [
      {
        id: 'qa1',
        pergunta:
          'Por que é obrigatório conectar o cabo de aterramento antiestático antes de iniciar o abastecimento do veículo?',
        alternativas: [
          'Para medir a voltagem da bateria do ônibus',
          'Para equalizar o potencial elétrico e dissipar cargas estáticas, prevenindo centelhas e risco de explosão com vapores de diesel (NR 20)',
          'Para ligar os faróis automaticamente',
          'É apenas uma recomendação opcional que pode ser dispensada em dias nublados',
        ],
        respostaCorreta: 1,
        explicacao:
          'A NR 20 e a GRD 75 exigem aterramento prévio para evitar eletricidade estática inflamando os vapores do combustível.',
        topicoProcesso: 'Segurança NR 20 & Aterramento',
      },
      {
        id: 'qa2',
        pergunta:
          'Qual é o procedimento obrigatório caso o Arla 32 seja acidentalmente colocado no tanque de óleo diesel?',
        alternativas: [
          'Ligar o motor imediatamente para queimar o líquido',
          'NÃO DAR A PARTIDA NO MOTOR, comunicar imediatamente o Supervisor de Manutenção e providenciar o esgotamento total do tanque',
          'Adicionar mais diesel para diluir o Arla 32',
          'Ignorar e enviar o veículo para a linha',
        ],
        respostaCorreta: 1,
        explicacao:
          'O Arla 32 no tanque de diesel cristaliza e destrói o sistema de injeção Common Rail e a bomba de alta pressão. É proibido ligar o motor!',
        topicoProcesso: 'Controle de Insumos - Arla 32',
      },
      {
        id: 'qa3',
        pergunta:
          'Ao registrar o abastecimento no sistema, quais dados devem ser rigorosamente checados pelo operador?',
        alternativas: [
          'Apenas o prefixo do ônibus',
          'Prefixo do carro, Km/Odômetro real do painel, volume de litros de Diesel S10 e Arla 32 injetados',
          'Somente o nome do motorista',
          'Nenhum dado precisa ser conferido se a bomba for automática',
        ],
        respostaCorreta: 1,
        explicacao:
          'O odômetro e litros reais são a base para o cálculo de consumo (km/l), indicador estratégico acompanhado pelo SGQ e diretoria da Saritur.',
        topicoProcesso: 'Rastreabilidade de Consumo & Odômetro',
      },
      {
        id: 'qa4',
        pergunta:
          'Em caso de vazamento ou derramamento de óleo/diesel na pista de abastecimento, qual é o kit de emergência a ser utilizado?',
        alternativas: [
          'Lavar imediatamente para a galeria de águas pluviais com mangueira de alta pressão',
          'Kit de Mitigação Ambiental: barreiras de contenção, mantas absorventes e pó de serra/turfa homologada, descartando em tambor Classe I',
          'Jogar terra comum e cobrir com papelão',
          'Aguardar o combustível evaporar naturalmente ao sol',
        ],
        respostaCorreta: 1,
        explicacao:
          'A contaminação de águas pluviais é crime ambiental. Deve-se usar o kit de emergência ambiental homologado pelo SGQ/SESMT da Saritur.',
        topicoProcesso: 'Meio Ambiente & Contenção de Vazamentos',
      },
    ],
  },
  {
    id: 'prova-tbi-qualidade',
    treinamentoNome: 'TBI - Treinamento Básico de Integração',
    procedimentoCodigo: 'POL-QUAL-001',
    procedimentoTitulo: 'Política da Qualidade e Integração Corporativa Saritur',
    revisao: 'Rev. 05',
    descricaoProcessoBase:
      'Compromissos institucionais do Grupo Saritur, foco no cliente, normas de conduta, segurança operacional e requisitos da ISO 9001:2015.',
    notaMinimaAprovacao: 75,
    confereGestorStatus: 'Aprovada pelo Gestor',
    dataCriacao: '10/01/2026',
    responsavelElaboracao: 'Tatiane Vilanova (SGQ)',
    questoes: [
      {
        id: 'qt1',
        pergunta:
          'Qual é o pilar central da Política da Qualidade do Grupo Saritur (ISO 9001:2015)?',
        alternativas: [
          'Maximizar o faturamento sem se preocupar com os processos',
          'Transportar pessoas com segurança, pontualidade, conforto e melhoria contínua dos nossos serviços e processos',
          'Trabalhar sem procedimentos formais para maior agilidade',
          'Priorizar apenas a frota de luxo em detrimento das linhas regulares',
        ],
        respostaCorreta: 1,
        explicacao:
          'A Política da Qualidade Saritur declara formalmente o compromisso com a segurança, conforto, pontualidade e satisfação do passageiro.',
        topicoProcesso: 'Política da Qualidade ISO 9001',
      },
      {
        id: 'qt2',
        pergunta:
          'O que significa o carimbo de "Cópia Não Controlada" presente em documentos impressos da Saritur?',
        alternativas: [
          'Que o documento pode ser alterado por qualquer pessoa com caneta',
          'Que a impressão é apenas informativa no momento e a única versão válida e autêntica é a versão digital oficial no Portal SGQ',
          'Que o documento foi cancelado e não serve para nada',
          'Que a empresa não tem controle sobre seus arquivos',
        ],
        respostaCorreta: 1,
        explicacao:
          'A ISO 9001 (Cláusula 7.5.3) previne o uso de instruções obsoletas. Cópias impressas não têm garantia de atualização após saírem do portal.',
        topicoProcesso: 'Controle de Informação Documentada',
      },
      {
        id: 'qt3',
        pergunta:
          'Qual é a atitude esperada de um colaborador Saritur ao identificar um desvio operacional ou risco de falha?',
        alternativas: [
          'Ocultar o problema para evitar advertências',
          'Relatar imediatamente ao seu gestor imediato ou registrar uma Não Conformidade/Sugestão de Melhoria no SGQ',
          'Comentar com passageiros e terceiros nas redes sociais',
          'Deixar para que o próximo turno resolva',
        ],
        respostaCorreta: 1,
        explicacao:
          'A cultura de qualidade e segurança encoraja a comunicação transparente e a tratativa preventiva de causas raízes.',
        topicoProcesso: 'Melhoria Contínua & Não Conformidades',
      },
      {
        id: 'qt4',
        pergunta:
          'Como o colaborador comprova sua conscientização e ciência das rotinas operacionais no Portal SGQ?',
        alternativas: [
          'Assinando listas de papel rasuradas',
          'Realizando a leitura do procedimento e respondendo à avaliação de eficácia no portal para validação do seu gestor imediato',
          'Apenas dando um joinha no grupo de mensagens',
          'Não é necessária nenhuma comprovação formal',
        ],
        respostaCorreta: 1,
        explicacao:
          'A Cláusula 7.2 e 7.3 da ISO 9001 exige evidência auditável de que o treinamento foi assimilado com eficácia comprovada.',
        topicoProcesso: 'Conscientização & Eficácia do Treinamento',
      },
    ],
  },
  {
    id: 'prova-book-almoxarifado',
    treinamentoNome: '08 - Book Almoxarifado',
    procedimentoCodigo: '08 - Book Almoxarifado',
    procedimentoTitulo: 'Book de Processos - Almoxarifado e Gestão de Estoques',
    revisao: 'Rev. 04',
    descricaoProcessoBase:
      'Normatização de recebimento, conferência de notas fiscais, armazenagem de peças críticas, laudos técnicos de garantia e inventário rotativo.',
    notaMinimaAprovacao: 75,
    confereGestorStatus: 'Aprovada pelo Gestor',
    dataCriacao: '15/01/2026',
    responsavelElaboracao: 'Tatiane Vilanova (SGQ)',
    questoes: [
      {
        id: 'qal1',
        pergunta:
          'No recebimento de peças e insumos críticos no almoxarifado, qual é o fluxo correto de conferência física?',
        alternativas: [
          'Assinar o canhoto da transportadora sem abrir as caixas',
          'Conferir quantidade física, código do fabricante, integridade da embalagem e laudo técnico/certificado de qualidade contra a Nota Fiscal',
          'Armazenar diretamente nas prateleiras sem registrar no sistema',
          'Liberar imediatamente as peças para os mecânicos antes da entrada no Globus',
        ],
        respostaCorreta: 1,
        explicacao:
          'A garantia e segurança da frota dependem da conferência minuciosa na entrada de materiais para evitar componentes falsificados ou avariados.',
        topicoProcesso: 'Recebimento & Inspeção de Materiais',
      },
      {
        id: 'qal2',
        pergunta:
          'Caso uma peça nova apresente defeito prematuro após aplicação no ônibus, qual procedimento deve ser acionado pelo almoxarifado?',
        alternativas: [
          'Jogar a peça fora e comprar outra no mercado paralelo',
          'Abrir o Formulário de Garantia de Fornecedor com o laudo do mecânico, segregar a peça na área de quarentena e notificar o setor de compras',
          'Devolver para a prateleira de peças boas',
          'Consertar a peça na própria oficina sem avisar o fabricante',
        ],
        respostaCorreta: 1,
        explicacao:
          'Peças com falha prematura geram ressarcimento e auditoria no fornecedor homologado pelo SGQ.',
        topicoProcesso: 'Controle de Produtos Não Conformes & Garantia',
      },
      {
        id: 'qal3',
        pergunta:
          'Qual é a periodicidade recomendada para os inventários rotativos das peças com maior curva ABC (valor e criticidade)?',
        alternativas: [
          'Apenas uma vez a cada 5 anos',
          'Mensal ou quinzenal, com contagem cega de itens de alto valor e peças de segurança (pastilhas, tambores, turbinas e bicos)',
          'Somente quando faltar peça no pátio',
          'Não é necessário inventariar peças de reposição',
        ],
        respostaCorreta: 1,
        explicacao:
          'O inventário rotativo mantém acurácia contábil e previne desabastecimento de itens de segurança da frota.',
        topicoProcesso: 'Inventário Rotativo & Gestão de Estoques',
      },
      {
        id: 'qal4',
        pergunta:
          'Como devem ser armazenados os componentes de borracha (correias, retentores e mangueiras) no almoxarifado?',
        alternativas: [
          'Expostos diretamente ao sol e calor na porta da garagem',
          'Em local ventilado, abrigado de luz solar direta, fontes de calor e contato com solventes ou graxas',
          'Pendurados com arame esticado sob tensão',
          'Submersos em tambor com óleo para hidratar',
        ],
        respostaCorreta: 1,
        explicacao:
          'Elastômeros degradam com calor e raios UV. A estocagem correta preserva a vida útil e evita rompimento precoce em viagem.',
        topicoProcesso: 'Preservação de Produtos & Validade',
      },
    ],
  },
];

// Gerador Inteligente de Prova quando não houver cadastrada especificamente
export function gerarOuObterProvaParaTreinamento(
  treinamentoNome: string,
  procedimento?: ProcedimentoItem | null,
  descricaoProcesso?: string
): ProvaTreinamento {
  // 1. Procura por correspondência direta
  const provaEncontrada = initialProvas.find(
    (p) =>
      p.treinamentoNome.toLowerCase().includes(treinamentoNome.toLowerCase()) ||
      treinamentoNome.toLowerCase().includes(p.procedimentoCodigo.toLowerCase())
  );

  if (provaEncontrada) {
    return provaEncontrada;
  }

  // 2. Procura por código de procedimento
  if (procedimento) {
    const porCodigo = initialProvas.find(
      (p) => p.procedimentoCodigo.toLowerCase() === procedimento.codigo.toLowerCase()
    );
    if (porCodigo) return porCodigo;
  }

  // 3. Se não existir, gera dinamicamente com base no processo!
  const codigo = procedimento?.codigo || 'PROC-SGQ';
  const titulo = procedimento?.titulo || treinamentoNome;
  const revisao = procedimento?.revisaoAtual || 'Rev. Vigente';
  const desc =
    descricaoProcesso ||
    procedimento?.descricao ||
    'Procedimento operacional padronizado pelo SGQ Saritur com foco em segurança, conformidade e melhoria contínua.';

  const questoesDinamicas: QuestaoProvaTreinamento[] = [
    {
      id: 'qd-1',
      pergunta: `De acordo com o documento ${codigo} (${titulo}), qual é o objetivo primordial estabelecido para este processo?`,
      alternativas: [
        'Executar tarefas de forma discricionária sem necessidade de padronização',
        `Garantir a conformidade operacional de acordo com as diretrizes da ${revisao}, assegurando segurança, qualidade e rastreabilidade`,
        'Apenas arquivar documentos para apresentação em caso de fiscalização',
        'Substituir os controles do sistema informatizado por anotações verbais',
      ],
      respostaCorreta: 1,
      explicacao: `A ${revisao} do ${codigo} padroniza a rotina operacional para eliminar falhas e assegurar conformidade com a ISO 9001:2015.`,
      topicoProcesso: 'Objetivo e Campo de Aplicação',
    },
    {
      id: 'qd-2',
      pergunta: `Qual é a responsabilidade do colaborador ao identificar qualquer desvio ou anomalia na execução da rotina de "${titulo}"?`,
      alternativas: [
        'Interromper a operação com risco iminente, comunicar imediatamente o gestor imediato e registrar a ocorrência no SGQ',
        'Continuar a atividade normalmente e aguardar a próxima auditoria anual',
        'Tentar consertar sem treinamento e sem os EPIs exigidos na rotina',
        'Transferir a responsabilidade para o próximo turno sem aviso prévio',
      ],
      respostaCorreta: 0,
      explicacao:
        'A política da Saritur capacita e exige que todo colaborador pare a atividade em caso de risco e notifique a liderança.',
      topicoProcesso: 'Responsabilidades & Segurança',
    },
    {
      id: 'qd-3',
      pergunta: `Conforme os requisitos da ISO 9001:2015 aplicados ao ${codigo}, como deve ser tratada a informação documentada e os registros gerados?`,
      alternativas: [
        'Os registros devem ser descartados após 24 horas para não ocupar espaço',
        'Os registros devem ser preenchidos de forma legível, íntegra e mantidos acessíveis para auditoria e controle de qualidade',
        'Apenas formulários em papel rascunho são aceitos',
        'Não há necessidade de manter histórico dos atendimentos',
      ],
      respostaCorreta: 1,
      explicacao:
        'A Cláusula 7.5 da ISO 9001 exige integridade, proteção e disponibilidade dos registros que comprovam a conformidade do serviço.',
      topicoProcesso: 'Controle de Registros & Auditoria',
    },
    {
      id: 'qd-4',
      pergunta: `Qual é a consequência do descumprimento das regras operacionais descritas neste processo?`,
      alternativas: [
        'Nenhuma, pois os procedimentos são apenas sugestões de trabalho',
        'Risco de acidentes, perda de conformidade do SGQ, prejuízos materiais e aplicação de sanções administrativas conforme o regulamento interno',
        'Apenas perda de pontos fictícios em avaliações sem impacto real',
        'Aumento da pontuação de produtividade individual',
      ],
      respostaCorreta: 1,
      explicacao:
        'A conformidade aos processos protege a vida dos colaboradores e clientes e mantém a certificação ISO 9001 da Saritur.',
      topicoProcesso: 'Conscientização & Diretrizes Disciplinares',
    },
  ];

  return {
    id: `prova-gen-${Date.now()}`,
    treinamentoNome: treinamentoNome,
    procedimentoCodigo: codigo,
    procedimentoTitulo: titulo,
    revisao: revisao,
    descricaoProcessoBase: desc,
    notaMinimaAprovacao: 75,
    confereGestorStatus: 'Pendente Confere',
    dataCriacao: new Date().toLocaleDateString('pt-BR'),
    responsavelElaboracao: 'Gerador Automático SGQ Saritur',
    questoes: questoesDinamicas,
  };
}

// Mapeador de Gestor Imediato
export function obterGestorImediatoParaColaborador(setor?: string, cargo?: string, unidade?: string) {
  const s = (setor || '').toLowerCase();
  const c = (cargo || '').toLowerCase();

  if (s.includes('tráf') || s.includes('traf') || c.includes('motorista') || c.includes('manobrista') || c.includes('cobrador')) {
    return {
      nome: 'Carlos Eduardo Nogueira',
      cargo: 'Gestor Operacional de Tráfego',
      email: 'carlos.eduardo@saritur.com.br',
      unidade: unidade || 'Garagem Duval de Barros',
    };
  }

  if (s.includes('manuten') || s.includes('oficina') || s.includes('mecân') || s.includes('eletric') || c.includes('mecânico') || c.includes('frentista') || c.includes('lavador')) {
    return {
      nome: 'Marcos Vinícius Barbosa',
      cargo: 'Supervisor de Manutenção e Garagem',
      email: 'marcos.vinicius@saritur.com.br',
      unidade: unidade || 'Garagem São Marcos',
    };
  }

  // Suprimentos, Almoxarifado, Qualidade e Administração
  return {
    nome: 'Tatiane Vilanova',
    cargo: 'Analista de Gestão da Qualidade',
    email: 'tatiane.vilanova@saritur.com.br',
    unidade: 'ADM Central / Matriz',
  };
}

// Resultados Iniciais de Provas já Realizadas
export const initialResultadosProvas: ResultadoProvaTreinamento[] = [
  {
    id: 'res-prova-1',
    colaboradorId: 'colab-101',
    colaboradorNome: 'José Roberto de Souza',
    colaboradorMatricula: 'SAR-4109',
    colaboradorCargo: 'Mecânico Diesel Sênior',
    colaboradorSetor: 'Mecânica / Oficina',
    colaboradorUnidade: 'Garagem Duval de Barros',
    gestorImediatoNome: 'Marcos Vinícius Barbosa',
    gestorImediatoEmail: 'marcos.vinicius@saritur.com.br',
    treinamentoNome: '14 - Book Manutenção',
    procedimentoCodigo: '14 - Book Manutenção',
    revisao: 'Rev. 06',
    dataRealizacao: '10/02/2026 09:15',
    totalQuestoes: 4,
    acertos: 4,
    notaPercentual: 100,
    status: 'Aprovado',
    respostasColaborador: { qm1: 1, qm2: 1, qm3: 1, qm4: 1 },
    declaracaoCienciaAceita: true,
    vistoGestor: {
      gestorNome: 'Marcos Vinícius Barbosa',
      dataVisto: '10/02/2026 14:00',
      observacao: 'Colaborador demonstrou domínio perfeito das rotinas de torque e LOTO em oficina.',
      homologado: true,
    },
    origem: 'QR Code Mobile Garagem',
  },
  {
    id: 'res-prova-2',
    colaboradorId: 'colab-102',
    colaboradorNome: 'Raimundo Nonato Oliveira',
    colaboradorMatricula: 'SAR-2841',
    colaboradorCargo: 'Motorista Rodoviário',
    colaboradorSetor: 'Tráfego Operacional',
    colaboradorUnidade: 'Garagem Lagoa Santa',
    gestorImediatoNome: 'Carlos Eduardo Nogueira',
    gestorImediatoEmail: 'carlos.eduardo@saritur.com.br',
    treinamentoNome: 'GRD 28 - Motorista e Cobrador (Urbano e Rodoviário)',
    procedimentoCodigo: 'GRD 28',
    revisao: 'Rev. 07',
    dataRealizacao: '12/02/2026 06:10',
    totalQuestoes: 4,
    acertos: 4,
    notaPercentual: 100,
    status: 'Aprovado',
    respostasColaborador: { q1: 1, q2: 2, q3: 0, q4: 1 },
    declaracaoCienciaAceita: true,
    vistoGestor: {
      gestorNome: 'Carlos Eduardo Nogueira',
      dataVisto: '12/02/2026 10:30',
      observacao: 'Aprovado com louvor. Eficácia do treinamento confirmada em operação rodoviária.',
      homologado: true,
    },
    origem: 'QR Code Mobile Garagem',
  },
];
