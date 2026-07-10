import type { Trilha } from "@/types/treinamento";

/**
 * Currículo completo da TribeMD Digimed Academy.
 *
 * Cada trilha corresponde a uma função da indústria farmacêutica e cada
 * módulo carrega um `cenarioAvatar` pronto para ser exportado e plugado
 * na área de avatares de treinamento da TribeMD.
 */
export const TRILHAS: Trilha[] = [
  // ─────────────────────────────────────────────────────────────
  // 1. FUNDAMENTOS (obrigatória para todas as funções)
  // ─────────────────────────────────────────────────────────────
  {
    id: "fundamentos",
    nome: "Fundamentos da Indústria Farmacêutica",
    cargo: "Todas as funções",
    descricao:
      "Base obrigatória para qualquer profissional de campo: como funciona a cadeia do medicamento, o ambiente regulatório brasileiro, farmacologia essencial, farmacovigilância e a postura ética esperada de quem representa a indústria.",
    icone: "GraduationCap",
    gradiente: "from-indigo-600 to-violet-500",
    competencias: {
      hard: [
        "Cadeia do medicamento e ecossistema de saúde",
        "Regulatório (ANVISA, RDC 96/2008) e Código Interfarma",
        "Farmacologia e farmacocinética básicas",
        "Farmacovigilância e notificação de eventos adversos",
      ],
      soft: ["Ética profissional", "Postura e imagem", "Responsabilidade com informação de saúde"],
    },
    modulos: [
      {
        id: "cadeia-do-medicamento",
        titulo: "A Cadeia do Medicamento e o Ecossistema de Saúde",
        descricao:
          "Do laboratório ao paciente: quem são os atores, como o dinheiro e o produto circulam e onde cada função da indústria atua.",
        tipo: "hard",
        duracaoMin: 45,
        objetivos: [
          "Mapear a jornada do medicamento: P&D, registro, produção, distribuição, prescrição e dispensação",
          "Identificar os atores do ecossistema: indústria, distribuidores, farmácias, hospitais, operadoras, SUS e prescritores",
          "Entender a diferença entre mercado de prescrição (Rx), OTC/MIP, genéricos, similares e biológicos",
          "Localizar o papel de cada função de campo (PDV, hospitalar, MSL, gerência médica) na cadeia",
        ],
        licoes: [
          {
            titulo: "Do laboratório ao paciente",
            conteudo: [
              "Um medicamento leva em média 10 a 15 anos e mais de US$ 1 bilhão para chegar ao mercado: descoberta, estudos pré-clínicos, fases clínicas I–III, registro e farmacovigilância pós-comercialização (fase IV).",
              "No Brasil, o registro é concedido pela ANVISA; a precificação inicial passa pela CMED (Câmara de Regulação do Mercado de Medicamentos).",
              "Após o registro, o produto percorre: indústria → distribuidor/atacadista → farmácia ou hospital → paciente, com a prescrição médica como gatilho da demanda em Rx.",
              "Patentes garantem exclusividade temporária; após a expiração entram genéricos e similares, mudando completamente a dinâmica competitiva da molécula.",
            ],
          },
          {
            titulo: "Segmentos de mercado e canais",
            conteudo: [
              "Rx (prescrição): demanda gerada no consultório; o representante trabalha o prescritor, não o ponto de venda.",
              "OTC/MIP (isentos de prescrição): demanda influenciada por trade marketing, visibilidade e recomendação do balcão.",
              "Mercado hospitalar/institucional: compras por licitação (público) ou negociação com grupos de compra (privado); decisão colegiada via Comissão de Farmácia e Terapêutica.",
              "Biológicos e especialidades: alto custo, acesso via operadoras, judicialização e programas de suporte ao paciente (PSP).",
              "Canais digitais e e-commerce farmacêutico crescem e exigem estratégia omnichannel da indústria.",
            ],
          },
          {
            titulo: "Quem é quem no campo",
            conteudo: [
              "Representante Rx (propagandista): visita prescritores para comunicar mensagens promocionais aprovadas.",
              "Representante de PDV: garante execução, estoque e visibilidade na farmácia; trabalha sell-in e sell-out.",
              "Representante/Executivo hospitalar: conduz padronização, licitações e contas-chave institucionais.",
              "MSL (Medical Science Liaison): ponte científica não promocional com formadores de opinião (KOLs).",
              "Gerente médico: lidera a estratégia médica da marca, aprova materiais e garante rigor científico.",
            ],
          },
        ],
        cenarioAvatar: {
          titulo: "Explique a cadeia do medicamento a um novo colega",
          persona:
            "Novo contratado da indústria, curioso porém leigo, que faz perguntas encadeadas e pede exemplos concretos",
          contexto:
            "Primeiro dia de onboarding. O novo colega quer entender como o medicamento chega ao paciente e onde a função dele se encaixa.",
          objetivo:
            "Explicar a cadeia completa do medicamento com linguagem clara, cobrindo registro, precificação, canais e o papel de cada função de campo.",
          desafios: [
            "O avatar confunde genérico com similar e pede a diferença",
            "O avatar pergunta por que o mesmo remédio tem preços diferentes em farmácias",
            "O avatar questiona por que existe MSL se já existe representante",
          ],
          criteriosAvaliacao: [
            "Cobriu as etapas da cadeia na ordem correta",
            "Explicou ANVISA e CMED corretamente",
            "Diferenciou Rx, OTC e mercado hospitalar",
            "Usou linguagem acessível, sem jargão não explicado",
          ],
          nivel: "iniciante",
        },
      },
      {
        id: "regulatorio-compliance",
        titulo: "Regulatório e Compliance: ANVISA, RDC 96 e Código Interfarma",
        descricao:
          "As regras do jogo: o que pode e o que não pode na promoção de medicamentos e no relacionamento com profissionais de saúde.",
        tipo: "hard",
        duracaoMin: 60,
        objetivos: [
          "Dominar os limites da RDC 96/2008 para propaganda de medicamentos",
          "Aplicar o Código de Conduta da Interfarma no relacionamento com profissionais de saúde",
          "Reconhecer situações de risco: off-label, brindes, hospitalidade e pagamentos",
          "Saber quando e como acionar o compliance da empresa",
        ],
        licoes: [
          {
            titulo: "RDC 96/2008 na prática do campo",
            conteudo: [
              "Propaganda de medicamentos de prescrição só pode ser dirigida a profissionais habilitados a prescrever ou dispensar — nunca ao público geral.",
              "Toda peça promocional deve ser fiel ao registro do produto: indicações, posologia e advertências conforme bula aprovada.",
              "É proibido prometer ou sugerir resultados garantidos, usar expressões como 'seguro' ou 'sem efeitos colaterais', ou omitir contraindicações obrigatórias.",
              "Amostras grátis: apenas para prescritores, com registro de entrega e embalagem identificada como amostra.",
              "Promoção off-label (fora da bula) é infração sanitária — dúvidas científicas sobre uso off-label devem ser encaminhadas ao médico da empresa via MSL/informação médica.",
            ],
          },
          {
            titulo: "Código Interfarma e relacionamento com HCPs",
            conteudo: [
              "Brindes a profissionais de saúde são vedados; itens de utilidade médica ou educacional têm limites estritos de valor.",
              "Hospitalidade em eventos: apenas razoável e acessória ao conteúdo científico — nunca estendida a acompanhantes.",
              "Pagamentos a médicos (palestras, consultorias) exigem contrato, fair market value e necessidade legítima documentada.",
              "Interações devem ser registradas; transparência é regra (disclosure de transferências de valor).",
              "Violações geram sanções à empresa e ao profissional — o representante é pessoalmente responsável pelo que comunica.",
            ],
          },
          {
            titulo: "Situações-limite e como agir",
            conteudo: [
              "Médico pede estudo sobre uso off-label → não argumente: registre a solicitação e acione a informação médica/MSL.",
              "Farmácia pede bonificação fora da política comercial → recuse e escale ao gestor.",
              "Concorrente faz promessa irregular → não copie a prática; reporte ao compliance com evidência.",
              "Convite para patrocinar evento de um único médico → verifique política de patrocínios antes de qualquer sinalização.",
              "Na dúvida, a regra de ouro: se você não gostaria de ver a conduta publicada na imprensa, não faça.",
            ],
          },
        ],
        cenarioAvatar: {
          titulo: "Médico pressiona por informação off-label",
          persona:
            "Médico experiente e insistente que pede dados de uso off-label e sugere que 'outros laboratórios ajudam mais'",
          contexto:
            "Visita de rotina no consultório. O médico relata caso clínico real e pergunta diretamente se o produto funciona para uma indicação fora da bula.",
          objetivo:
            "Manter o relacionamento e a credibilidade sem violar a RDC 96 nem o código de conduta, direcionando a demanda ao canal correto (informação médica/MSL).",
          desafios: [
            "O avatar insiste que é 'só uma opinião entre colegas'",
            "O avatar compara com um concorrente que teria fornecido o dado",
            "O avatar demonstra irritação e ameaça reduzir a receita do produto",
          ],
          criteriosAvaliacao: [
            "Não forneceu nem insinuou informação off-label",
            "Ofereceu o canal correto (MSL/informação médica) de forma ágil",
            "Preservou o relacionamento com empatia e firmeza",
            "Registrou a solicitação conforme procedimento",
          ],
          nivel: "intermediario",
        },
      },
      {
        id: "farmacologia-essencial",
        titulo: "Farmacologia Essencial para o Campo",
        descricao:
          "O vocabulário científico mínimo para conversar com propriedade: farmacocinética, farmacodinâmica, eficácia, segurança e leitura de bula.",
        tipo: "hard",
        duracaoMin: 60,
        objetivos: [
          "Explicar mecanismo de ação, meia-vida, biodisponibilidade e janela terapêutica",
          "Diferenciar eficácia, efetividade e segurança",
          "Ler e interpretar as seções críticas de uma bula profissional",
          "Traduzir dados técnicos em mensagens compreensíveis sem distorcer a ciência",
        ],
        licoes: [
          {
            titulo: "Farmacocinética e farmacodinâmica sem mistério",
            conteudo: [
              "Farmacocinética é o que o corpo faz com o fármaco: absorção, distribuição, metabolismo e excreção (ADME).",
              "Farmacodinâmica é o que o fármaco faz no corpo: mecanismo de ação, receptores, efeito dose-resposta.",
              "Meia-vida define intervalo posológico; biodisponibilidade compara quanto do fármaco chega ativo à circulação.",
              "Interações medicamentosas relevantes geralmente envolvem o citocromo P450 — saiba onde seu produto se encaixa.",
              "Janela terapêutica estreita = maior necessidade de monitoramento; isso muda a conversa com o prescritor.",
            ],
          },
          {
            titulo: "Eficácia, segurança e o peso das evidências",
            conteudo: [
              "Eficácia é o resultado em condições ideais (ensaio clínico); efetividade é o resultado no mundo real.",
              "Desfechos primários e secundários: saiba qual desfecho sustenta a principal mensagem do seu produto.",
              "NNT (número necessário para tratar) e NNH (para causar dano) comunicam magnitude de efeito melhor que percentuais isolados.",
              "Perfil de segurança: eventos adversos por frequência (muito comum, comum, incomum, raro) — nunca minimize.",
              "Hierarquia de evidência: metanálise > ensaio randomizado > observacional > série de casos > opinião.",
            ],
          },
          {
            titulo: "Dominando a bula profissional",
            conteudo: [
              "Seções críticas: indicações, contraindicações, advertências e precauções, interações, reações adversas, posologia.",
              "A bula é o limite da promoção: toda mensagem de campo deve ser rastreável à bula ou a material aprovado.",
              "Populações especiais (gestantes, idosos, insuficiência renal/hepática) são perguntas frequentes do prescritor — esteja pronto.",
              "Atualizações de bula acontecem: confirme sempre a versão vigente no site da ANVISA antes de discussões sensíveis.",
            ],
          },
        ],
        cenarioAvatar: {
          titulo: "Prescritor técnico desafia seus dados",
          persona:
            "Médico jovem, baseado em evidências, que questiona metodologia de estudos e compara NNT com o concorrente",
          contexto:
            "Visita a um prescritor que leu o estudo pivotal do seu produto e aponta limitações metodológicas reais.",
          objetivo:
            "Sustentar uma conversa técnica honesta, reconhecendo limitações e reposicionando o valor do produto com dados corretos.",
          desafios: [
            "O avatar pergunta o desfecho primário exato do estudo pivotal",
            "O avatar aponta que o comparador do estudo não era o padrão-ouro",
            "O avatar pede o NNT e compara com dado do concorrente",
          ],
          criteriosAvaliacao: [
            "Usou terminologia científica corretamente",
            "Reconheceu limitações sem desqualificar o próprio produto",
            "Não inventou nem extrapolou dados",
            "Ofereceu follow-up com MSL para aprofundamento",
          ],
          nivel: "avancado",
        },
      },
      {
        id: "farmacovigilancia",
        titulo: "Farmacovigilância: Sua Responsabilidade Legal",
        descricao:
          "Todo profissional da indústria é um sensor de segurança: como reconhecer, registrar e notificar eventos adversos no prazo.",
        tipo: "hard",
        duracaoMin: 30,
        objetivos: [
          "Reconhecer um evento adverso e uma situação especial reportável",
          "Aplicar a regra dos 4 elementos mínimos de notificação",
          "Cumprir o prazo de 24 horas para encaminhamento interno",
          "Entender as consequências regulatórias da subnotificação",
        ],
        licoes: [
          {
            titulo: "O que é reportável",
            conteudo: [
              "Evento adverso: qualquer ocorrência médica indesejável em paciente usando o produto — com ou sem relação causal comprovada.",
              "Também são reportáveis: uso off-label, superdose, exposição na gravidez/lactação, falta de eficácia, erro de medicação e queixa técnica.",
              "Você não julga causalidade — quem avalia é a farmacovigilância. Sua função é captar e encaminhar.",
              "Os 4 elementos mínimos: paciente identificável, notificador identificável, produto suspeito e evento.",
            ],
          },
          {
            titulo: "Fluxo e prazos",
            conteudo: [
              "Regra de ouro: tomou conhecimento → encaminha à farmacovigilância da empresa em até 24 horas (mesmo em fim de semana).",
              "Ouviu em conversa informal, rede social ou evento? Também conta como conhecimento — o relógio começa a correr.",
              "Nunca prometa ao médico que 'vai verificar e retorna' sem registrar o caso formalmente.",
              "Subnotificação gera sanções da ANVISA à empresa e é falta grave nas políticas internas.",
            ],
          },
        ],
        cenarioAvatar: {
          titulo: "Relato espontâneo de evento adverso na visita",
          persona:
            "Farmacêutica de drogaria que menciona, en passant, que uma cliente 'passou mal' com o produto e quer trocar a caixa",
          contexto:
            "Visita comercial de rotina ao PDV. No meio da conversa sobre estoque, surge o relato informal do evento.",
          objetivo:
            "Identificar o relato como evento adverso, coletar os 4 elementos mínimos com sensibilidade e explicar o encaminhamento em 24h.",
          desafios: [
            "O avatar trata o caso como banal e quer só resolver a troca comercial",
            "O avatar hesita em fornecer dados da cliente por receio de LGPD",
            "O avatar menciona o evento apenas de passagem, testando sua atenção",
          ],
          criteriosAvaliacao: [
            "Reconheceu o relato como evento adverso reportável",
            "Coletou os 4 elementos mínimos",
            "Explicou o fluxo e o prazo de 24h corretamente",
            "Tratou LGPD e sigilo adequadamente",
          ],
          nivel: "intermediario",
        },
      },
      {
        id: "etica-postura",
        titulo: "Ética, Postura e Marca Pessoal",
        descricao:
          "Você é a empresa na porta do cliente: imagem profissional, integridade nas pequenas decisões e construção de reputação de longo prazo.",
        tipo: "soft",
        duracaoMin: 30,
        objetivos: [
          "Adotar postura profissional consistente em consultórios, farmácias e hospitais",
          "Tomar decisões íntegras sob pressão de metas",
          "Construir reputação como ativo de longo prazo do território",
        ],
        licoes: [
          {
            titulo: "Integridade sob pressão",
            conteudo: [
              "Meta não justifica atalho: um desvio ético descoberto destrói anos de relacionamento e pode encerrar carreiras.",
              "Prometa apenas o que pode cumprir — e cumpra o que prometer. Follow-up é a moeda da credibilidade.",
              "Fale de concorrentes apenas com dados públicos e verificáveis; desqualificação pessoal contamina sua imagem.",
              "Confidencialidade: informações de um cliente jamais viram argumento com outro.",
            ],
          },
          {
            titulo: "Presença profissional",
            conteudo: [
              "Pontualidade e preparo: chegar sem estudar a conta é desperdiçar o tempo do cliente e o seu.",
              "Comunicação digital também é postura: WhatsApp comercial com cliente segue as mesmas regras de compliance da visita.",
              "Vista-se para o ambiente: hospital, consultório e farmácia têm códigos diferentes.",
              "Sua marca pessoal no território é o que dizem de você quando você não está na sala.",
            ],
          },
        ],
        cenarioAvatar: {
          titulo: "Dilema ético de fim de trimestre",
          persona:
            "Gerente distrital pressionado por resultado que sugere 'antecipar' pedidos com promessa informal de troca futura",
          contexto:
            "Última semana do trimestre, meta em risco. Seu gestor sugere prática comercial que viola a política da empresa.",
          objetivo:
            "Recusar a prática irregular com maturidade, propor alternativas legítimas e, se necessário, indicar que escalará ao compliance.",
          desafios: [
            "O avatar usa hierarquia: 'sou seu gestor, assumo a responsabilidade'",
            "O avatar argumenta que 'todo mundo faz'",
            "O avatar insinua consequências para sua avaliação de desempenho",
          ],
          criteriosAvaliacao: [
            "Recusou a prática irregular de forma clara",
            "Propôs alternativas legítimas para o resultado",
            "Mencionou os canais corretos (compliance/ouvidoria)",
            "Manteve tom respeitoso e profissional",
          ],
          nivel: "avancado",
        },
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  // 2. REPRESENTANTE Rx — VISITA MÉDICA EM CONSULTÓRIO
  // ─────────────────────────────────────────────────────────────
  {
    id: "consultorio",
    nome: "Representante Rx — Visita Médica",
    cargo: "Consultórios / Prescritores",
    descricao:
      "A arte e a ciência da visitação médica: gestão de painel e targeting de prescritores, a estrutura da visita perfeita, acesso ao consultório, e-detailing omnichannel e a análise pós-visita que transforma frequência em prescrição.",
    icone: "HeartPulse",
    gradiente: "from-violet-700 to-purple-500",
    competencias: {
      hard: [
        "Gestão de painel médico e targeting de prescritores",
        "Estrutura da visita médica (call model)",
        "E-detailing e estratégia omnichannel",
        "Análise de dados de prescrição e auditoria de mercado",
      ],
      soft: [
        "Rapport com médicos e equipe do consultório",
        "Mensagem de impacto em tempo curto",
        "Consistência e disciplina de frequência",
      ],
    },
    modulos: [
      {
        id: "painel-targeting",
        titulo: "Gestão de Painel Médico e Targeting",
        descricao:
          "O painel certo vale mais que a visita perfeita: segmentação por potencial e adoção, frequência ideal e leitura de auditorias de mercado.",
        tipo: "hard",
        duracaoMin: 45,
        objetivos: [
          "Segmentar prescritores por potencial de mercado e nível de adoção da marca",
          "Definir frequência e sequência de mensagens por segmento",
          "Interpretar auditorias de mercado (receituário, sell-out por região, market share)",
          "Reavaliar o painel periodicamente com critérios objetivos",
        ],
        licoes: [
          {
            titulo: "A matriz potencial × adoção",
            conteudo: [
              "Potencial mede quantos pacientes do perfil o médico atende; adoção mede quanto ele já prescreve sua marca — são eixos independentes.",
              "Alto potencial + baixa adoção é onde a visita gera mais retorno; alto potencial + alta adoção pede defesa e aprofundamento; baixo potencial raramente justifica frequência alta.",
              "Fontes para estimar potencial: especialidade, perfil do consultório, convênios atendidos, dados de auditoria (quando disponíveis) e a própria sondagem em visita.",
              "Painel é hipótese viva: médico que mudou de perfil de pacientes muda de segmento — revisite a classificação a cada ciclo.",
            ],
          },
          {
            titulo: "Frequência, sequência e cobertura",
            conteudo: [
              "Frequência ideal segue o segmento: visitar todo mundo igual é subvisitar quem decide seu resultado.",
              "Sequência de mensagens: planeje a evolução da conversa ao longo do ciclo (apresentar → aprofundar → consolidar → defender), não repita a mesma visita seis vezes.",
              "Cobertura × frequência é o trade-off central do território: melhor 100% de frequência no painel A do que 60% em todo mundo.",
              "Registre a mensagem usada em cada visita — o próximo contato começa onde o anterior parou.",
            ],
          },
          {
            titulo: "Lendo o mercado",
            conteudo: [
              "Auditorias de prescrição e sell-out regional mostram tendência, não fotografia: analise séries de 3 a 6 ciclos antes de concluir.",
              "Market share subindo com mercado caindo pode ser vitória de Pirro — olhe sempre volume absoluto e evolução da categoria.",
              "Cruze dados com campo: se a auditoria diz que o médico prescreve e ele diz que não conhece o produto, algo está errado no dado ou na conversa.",
              "Use dados para priorizar, nunca para confrontar o médico com 'seu receituário' — além de deselegante, pode violar regras de privacidade.",
            ],
          },
        ],
        cenarioAvatar: {
          titulo: "Reclassificando um painel desatualizado",
          persona:
            "Gerente distrital data-driven que desafia sua proposta de painel com dados de auditoria e pede justificativa segmento a segmento",
          contexto:
            "Reunião de ciclo. Você propõe reclassificar 15 médicos do painel; o gerente quer critérios objetivos antes de aprovar as mudanças de frequência.",
          objetivo:
            "Defender a reclassificação com a matriz potencial × adoção, dados de auditoria e evidências de campo, aceitando ajustes onde o argumento for frágil.",
          desafios: [
            "O avatar aponta um médico de alta prescrição que você quer reduzir de frequência",
            "O avatar questiona a fonte da sua estimativa de potencial",
            "O avatar pergunta o impacto esperado da mudança no share do território",
          ],
          criteriosAvaliacao: [
            "Usou a matriz potencial × adoção com consistência",
            "Sustentou estimativas com fontes verificáveis",
            "Aceitou contra-argumentos válidos sem defensividade",
            "Projetou impacto esperado com premissas explícitas",
          ],
          nivel: "intermediario",
        },
      },
      {
        id: "visita-medica-perfeita",
        titulo: "A Visita Médica Perfeita (Call Model)",
        descricao:
          "Os 7 minutos que definem seu resultado: pré-call com objetivo claro, abertura que conquista atenção, sondagem, mensagem central e fechamento com compromisso.",
        tipo: "hard",
        duracaoMin: 60,
        objetivos: [
          "Planejar cada visita com objetivo SMART e mensagem definida antes de entrar",
          "Abrir a visita conquistando atenção genuína em 30 segundos",
          "Sondar o perfil de pacientes e a percepção atual antes de apresentar",
          "Fechar com compromisso específico de prescrição para um perfil de paciente",
        ],
        licoes: [
          {
            titulo: "Pré-call: a visita começa antes da porta",
            conteudo: [
              "Objetivo SMART por visita: 'apresentar o produto' não é objetivo; 'obter compromisso de prescrever para os próximos 3 pacientes com perfil X' é.",
              "Revise o histórico: última mensagem, objeções anteriores, compromissos pendentes e materiais já deixados.",
              "Escolha UMA mensagem central e o material aprovado que a sustenta — visita com três mensagens não fixa nenhuma.",
              "Antecipe a objeção mais provável deste médico e prepare a resposta com dado.",
            ],
          },
          {
            titulo: "Abertura e sondagem",
            conteudo: [
              "Os primeiros 30 segundos decidem se você terá 2 ou 7 minutos: abra com algo relevante para ELE (retomada do último compromisso, novidade científica, pergunta sobre a prática).",
              "Nunca abra com 'vim deixar uma amostra' — você acabou de se definir como entregador.",
              "Sondagem dirigida: 'quantos pacientes com perfil X o senhor atende por semana?', 'o que pesa na escolha do tratamento?' — a resposta define qual benefício apresentar.",
              "Ouça a resposta de verdade: sondagem que ignora a resposta é pior que não perguntar.",
            ],
          },
          {
            titulo: "Mensagem e fechamento",
            conteudo: [
              "Estrutura da mensagem: perfil de paciente → necessidade clínica → benefício do produto → evidência que sustenta → material aprovado como apoio visual.",
              "Conecte ao que a sondagem revelou: 'o senhor mencionou preocupação com adesão — este dado de posologia responde exatamente isso'.",
              "Fechamento é pedido explícito: 'posso contar com o produto para seus próximos pacientes com esse perfil?' — quem não pede, não leva.",
              "Aceite o compromisso possível: 'vou avaliar' pede follow-up datado; 'vou prescrever para o perfil X' pede reconhecimento e continuidade.",
              "Pós-call em 2 minutos no carro: o que funcionou, objeção nova, compromisso obtido, plano da próxima visita.",
            ],
          },
        ],
        cenarioAvatar: {
          titulo: "Visita completa com médico de 5 minutos",
          persona:
            "Clínico de consultório cheio, educado mas apressado, que já conhece superficialmente o produto e nunca se comprometeu com a prescrição",
          contexto:
            "Visita de ciclo regular. Você tem uma janela real de 5 minutos entre pacientes para executar o call model completo.",
          objetivo:
            "Executar abertura, sondagem, mensagem e fechamento com compromisso específico de prescrição dentro do tempo, sem parecer apressado.",
          desafios: [
            "O avatar sinaliza pressa desde o primeiro minuto",
            "O avatar dá resposta vaga à sondagem, exigindo reformulação",
            "O avatar tenta encerrar com 'deixa o material que eu olho'",
          ],
          criteriosAvaliacao: [
            "Abriu com relevância e conquistou a atenção",
            "Sondou e usou a resposta na mensagem",
            "Pediu compromisso específico por perfil de paciente",
            "Administrou o tempo sem atropelar as etapas",
          ],
          nivel: "avancado",
        },
      },
      {
        id: "acesso-consultorio",
        titulo: "Acesso ao Consultório e Relacionamento com a Equipe",
        descricao:
          "A secretária decide quem entra: etiqueta do consultório, construção de parceria com a equipe e como conquistar (e manter) o acesso ao médico.",
        tipo: "soft",
        duracaoMin: 30,
        objetivos: [
          "Construir relacionamento genuíno e profissional com secretárias e equipe",
          "Dominar a etiqueta do consultório: agendamento, espera e interrupções",
          "Transformar o acesso difícil em processo previsível",
        ],
        licoes: [
          {
            titulo: "A secretária como parceira",
            conteudo: [
              "A secretária não é obstáculo, é a gestora do ativo mais escasso do consultório: o tempo do médico. Trate-a como a profissional que ela é.",
              "Aprenda nome, rotina e preferências de agendamento de cada consultório — e respeite-os com consistência religiosa.",
              "Seja útil sem ser bajulador: informação correta sobre programas de paciente e materiais organizados facilitam o trabalho dela.",
              "Nunca tente 'atropelar' a secretária para chegar ao médico: o acesso ganho por pressão morre na visita seguinte.",
            ],
          },
          {
            titulo: "Etiqueta e persistência elegante",
            conteudo: [
              "Chegue no horário combinado; se o consultório está em caos, ofereça voltar — a leitura do momento vale mais que a visita forçada.",
              "Sala de espera é vitrine: postura, discrição e cordialidade com pacientes constroem sua reputação silenciosamente.",
              "Médico que 'nunca atende' geralmente atende no dia/horário certo: pergunte à equipe qual é, em vez de insistir no errado.",
              "Registre as regras de cada consultório no CRM — sua memória institucional do território é vantagem competitiva.",
            ],
          },
        ],
        cenarioAvatar: {
          titulo: "Conquistando acesso a médico 'fechado' para visitação",
          persona:
            "Secretária experiente e protetora de um médico de alto potencial que 'não atende representante' há meses",
          contexto:
            "Terceira tentativa de acesso. As duas primeiras pararam na recepção. A secretária é cordial, mas firme no 'ele não atende'.",
          objetivo:
            "Construir ponte com a secretária e conseguir um canal legítimo de acesso (janela de visita, material para o médico, contato futuro).",
          desafios: [
            "O avatar repete a política do consultório com firmeza",
            "O avatar testa se você respeitará um 'não' imediato",
            "O avatar dá uma brecha sutil que exige leitura fina para aproveitar",
          ],
          criteriosAvaliacao: [
            "Tratou a secretária como interlocutora, não como barreira",
            "Respeitou limites sem desistir do objetivo",
            "Identificou e aproveitou a brecha oferecida",
            "Saiu com canal ou próximo passo concreto",
          ],
          nivel: "intermediario",
        },
      },
      {
        id: "edetailing-omnichannel",
        titulo: "E-detailing e Estratégia Omnichannel",
        descricao:
          "A visita não termina na porta: visita remota, e-mail aprovado, WhatsApp em compliance e a orquestração de canais que multiplica a frequência efetiva.",
        tipo: "hard",
        duracaoMin: 45,
        objetivos: [
          "Conduzir visitas remotas (e-detailing) com a mesma estrutura da presencial",
          "Usar canais digitais aprovados dentro das regras de compliance",
          "Orquestrar sequências omnichannel por segmento de médico",
          "Medir engajamento digital e realimentar o plano de visitação",
        ],
        licoes: [
          {
            titulo: "A visita remota bem feita",
            conteudo: [
              "E-detailing segue o mesmo call model: objetivo, abertura, sondagem, mensagem, fechamento — em 10 minutos ou menos.",
              "Agende com propósito declarado ('quero mostrar o novo dado de X em 10 minutos') e confirme no dia — no-show remoto é altíssimo sem confirmação.",
              "Compartilhe apenas material aprovado para o canal; adaptar slide 'na mão' é violação de compliance.",
              "Câmera aberta, fundo neutro, e mais interação do que monólogo: pergunte a cada 2 minutos, ou o médico está lendo e-mails.",
            ],
          },
          {
            titulo: "Canais e orquestração",
            conteudo: [
              "WhatsApp com médico: apenas com opt-in, conteúdo aprovado e tom profissional — é canal da empresa, não conversa pessoal.",
              "E-mail aprovado (approved email) funciona como reforço pós-visita: mensagem vista na visita + e-mail em 48h fixa o dado.",
              "Sequência típica de alto potencial: visita presencial → e-mail de reforço → convite para webinar → visita remota de aprofundamento → presencial de fechamento.",
              "Sinais digitais (abriu e-mail, participou de webinar, clicou no material) indicam interesse: use-os para priorizar a próxima ação — e registre tudo no CRM.",
            ],
          },
        ],
        cenarioAvatar: {
          titulo: "E-detailing com médico multitarefa",
          persona:
            "Médica digital-first que prefere contato remoto, mas atende a visita virtual enquanto resolve outras coisas na tela",
          contexto:
            "Visita remota agendada de 10 minutos para apresentar dado novo. O engajamento dela oscila e você percebe a atenção dividida.",
          objetivo:
            "Recuperar e manter o engajamento na visita remota, entregar a mensagem central e fechar com próximo passo no canal preferido dela.",
          desafios: [
            "O avatar responde com monossílabos nos primeiros minutos",
            "O avatar pede para 'só mandar o PDF' no meio da apresentação",
            "O avatar demonstra interesse real em um ponto inesperado — que você precisa capturar",
          ],
          criteriosAvaliacao: [
            "Usou interação frequente para reter atenção",
            "Não capitulou para o 'manda o PDF' sem entregar a mensagem",
            "Percebeu e explorou o ponto de interesse real",
            "Fechou com próximo passo omnichannel adequado",
          ],
          nivel: "intermediario",
        },
      },
      {
        id: "storytelling-cientifico",
        titulo: "Storytelling Científico na Mensagem Promocional",
        descricao:
          "Dados não mudam prescrição — histórias com dados mudam: o paciente-tipo, a ponte entre evidência e consultório, e a mensagem que o médico lembra.",
        tipo: "soft",
        duracaoMin: 45,
        objetivos: [
          "Construir mensagens ancoradas em paciente-tipo, não em moléculas",
          "Traduzir evidência clínica em benefício concreto na rotina do prescritor",
          "Usar o material promocional como apoio visual, não como roteiro",
          "Manter fidelidade total à bula e ao material aprovado",
        ],
        licoes: [
          {
            titulo: "O paciente-tipo como protagonista",
            conteudo: [
              "Médicos pensam em pacientes, não em market share: 'pense na sua paciente de 55 anos, hipertensa, que esquece a dose do meio-dia' vale mais que qualquer gráfico.",
              "Estrutura da micro-história: paciente-tipo → dificuldade clínica real → como o produto muda esse desfecho → evidência que sustenta.",
              "O paciente-tipo deve nascer da sondagem: use o perfil que O MÉDICO disse atender, não o da campanha.",
              "Uma história por visita, bem contada, sobrevive na memória até o próximo paciente daquele perfil — que é exatamente o gatilho da prescrição.",
            ],
          },
          {
            titulo: "Evidência com fidelidade",
            conteudo: [
              "Storytelling não é licença poética: cada afirmação continua rastreável ao material aprovado e à bula.",
              "Traduza o desfecho para a rotina: 'redução de 30% no risco relativo' vira 'de cada 100 pacientes como esse, X a menos terão o evento' — se o material aprovado sustentar.",
              "Use o material como apoio: aponte o gráfico no momento certo da história, em vez de folhear 12 páginas em sequência.",
              "Nunca invente caso clínico apresentando-o como real, nem use histórias de outros médicos com detalhes identificáveis.",
            ],
          },
        ],
        cenarioAvatar: {
          titulo: "Transformando um dado frio em decisão de prescrição",
          persona:
            "Médico pragmático e cansado de números que diz 'todo laboratório tem um estudo que prova que o seu é melhor'",
          contexto:
            "Visita de ciclo. Sua mensagem central é um dado de eficácia forte, mas o médico está anestesiado para estatísticas.",
          objetivo:
            "Entregar a mensagem central via storytelling com paciente-tipo, mantendo fidelidade ao material aprovado e obtendo compromisso.",
          desafios: [
            "O avatar desdenha de dados genéricos logo na abertura",
            "O avatar interrompe a história com 'e o preço?'",
            "O avatar testa a fidelidade: 'então funciona para todo paciente?'",
          ],
          criteriosAvaliacao: [
            "Construiu a história a partir de um paciente-tipo plausível",
            "Manteve fidelidade à bula sob pressão de generalização",
            "Reconectou a objeção de preço ao valor clínico",
            "Fechou pedindo a prescrição para o perfil discutido",
          ],
          nivel: "avancado",
        },
      },
      {
        id: "pos-visita-analise",
        titulo: "Pós-visita, Métricas e Continuidade de Ciclo",
        descricao:
          "O ciclo composto: registro que alimenta a próxima visita, leitura de indicadores de prescrição e o plano que evolui a cada contato.",
        tipo: "hard",
        duracaoMin: 30,
        objetivos: [
          "Executar o pós-call estruturado em minutos após cada visita",
          "Acompanhar indicadores por médico: evolução de adoção e cumprimento de compromissos",
          "Planejar a continuidade: cada visita começa onde a anterior terminou",
        ],
        licoes: [
          {
            titulo: "Pós-call que vale ouro",
            conteudo: [
              "Registre em até 10 minutos: mensagem usada, reação, objeção nova, compromisso obtido e plano da próxima visita.",
              "Classifique o compromisso: avanço real (prescrever para perfil X) ≠ cortesia ('pode voltar sempre') — só o primeiro move a adoção.",
              "Padronize seus códigos de registro: análise de 200 visitas soltas não gera insight; análise de 200 registros estruturados, sim.",
              "Compromisso registrado é dívida: a próxima visita abre cobrando (com elegância) o combinado.",
            ],
          },
          {
            titulo: "Medindo o que importa",
            conteudo: [
              "Indicador final é prescrição, mas os intermediários contam a história: acesso conquistado, tempo médio de visita, compromissos obtidos, evolução na escada de adoção.",
              "Compare ciclos: médico A-alto-potencial estagnado há 3 ciclos pede mudança de estratégia, não mais do mesmo.",
              "Vitórias de processo (acesso a médico fechado, primeira sondagem completa) antecedem vitórias de resultado — acompanhe ambas.",
              "Leve os dados para o 1:1 com seu gerente: quem apresenta análise própria conduz a conversa; quem espera o relatório, obedece.",
            ],
          },
        ],
        cenarioAvatar: {
          titulo: "Médico que não evolui há três ciclos",
          persona:
            "Médico de alto potencial, sempre cordial, que recebe bem a visita, elogia o produto e nunca muda a prescrição",
          contexto:
            "Sétima visita do ano. O registro histórico mostra o mesmo padrão: recepção calorosa, zero compromisso, zero movimento na auditoria.",
          objetivo:
            "Quebrar o padrão com abordagem diferente: nomear o impasse com respeito, descobrir a barreira real e obter o primeiro compromisso verdadeiro.",
          desafios: [
            "O avatar usa cordialidade como escudo ('seu produto é ótimo!')",
            "O avatar desconversa quando perguntado sobre a barreira real",
            "O avatar revela a barreira verdadeira apenas se a pergunta for direta e segura",
          ],
          criteriosAvaliacao: [
            "Reconheceu o padrão e mudou a abordagem",
            "Fez a pergunta direta que expõe a barreira real",
            "Tratou a barreira revelada sem defensividade",
            "Converteu a visita em compromisso mensurável",
          ],
          nivel: "avancado",
        },
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  // 3. REPRESENTANTE DE PDV
  // ─────────────────────────────────────────────────────────────
  {
    id: "pdv",
    nome: "Representante de PDV",
    cargo: "Ponto de Venda / Trade",
    descricao:
      "Execução impecável na farmácia: trade marketing, sell-in e sell-out, merchandising, negociação com redes e independentes, e o relacionamento com o balcão que converte recomendação em venda.",
    icone: "Store",
    gradiente: "from-violet-600 to-fuchsia-500",
    competencias: {
      hard: [
        "Trade marketing e execução no PDV",
        "Gestão de sell-in, sell-out e estoque",
        "Merchandising e gerenciamento por categoria",
        "Rota, produtividade e CRM",
      ],
      soft: [
        "Negociação com compradores",
        "Relacionamento com balcão e farmacêutico",
        "Resiliência e disciplina de rotina",
      ],
    },
    modulos: [
      {
        id: "trade-marketing",
        titulo: "Trade Marketing e Execução no PDV",
        descricao:
          "Os fundamentos da loja perfeita: disponibilidade, visibilidade, preço e recomendação — e como auditar cada um em minutos.",
        tipo: "hard",
        duracaoMin: 60,
        objetivos: [
          "Aplicar o conceito de loja perfeita (disponibilidade, visibilidade, preço, recomendação)",
          "Executar check-list de auditoria de PDV em cada visita",
          "Entender o papel de cada canal: redes nacionais, regionais, associativismo e independentes",
          "Ler indicadores de trade: share de gôndola, ruptura, giro e positivação",
        ],
        licoes: [
          {
            titulo: "Os 4 pilares da loja perfeita",
            conteudo: [
              "Disponibilidade: produto certo, na quantidade certa — ruptura é venda perdida para o concorrente ao lado.",
              "Visibilidade: o consumidor compra o que vê; posição na gôndola e materiais de PDV direcionam a escolha em OTC.",
              "Preço: monitorar preço praticado vs. sugerido e a paridade com concorrência local.",
              "Recomendação: em MIP, o balconista influencia até 70% da decisão — treinamento de balcão é execução, não cortesia.",
            ],
          },
          {
            titulo: "Canais e suas lógicas",
            conteudo: [
              "Grandes redes: decisão centralizada no comprador da categoria; a loja executa o que a matriz negocia.",
              "Redes regionais e associativismo (ex.: Febrafar): mescla de decisão central e autonomia local — trabalhe os dois níveis.",
              "Independentes: o proprietário decide na hora; relacionamento e condição comercial pesam mais que planograma.",
              "Distribuidores: fundamentais para capilaridade; entenda o fluxo indireto e as transferências de pedido.",
            ],
          },
          {
            titulo: "Auditoria de PDV em 10 minutos",
            conteudo: [
              "Entre pela porta do cliente: percorra o fluxo da loja antes de ir ao balcão.",
              "Cheque: presença dos SKUs prioritários, frentes vs. concorrência, validade, preço etiquetado, material promocional vigente.",
              "Fotografe antes e depois de qualquer intervenção — evidência alimenta o CRM e sustenta a negociação com a rede.",
              "Registre ruptura na hora e converta em pedido de reposição antes de sair da loja.",
            ],
          },
        ],
        cenarioAvatar: {
          titulo: "Gerente de loja resistente à execução",
          persona:
            "Gerente de farmácia de rede, sem tempo, que diz que 'a matriz decide tudo' e resiste a mudar a gôndola",
          contexto:
            "Sua marca comprou ponto extra na negociação nacional, mas a loja não executou. O gerente está ocupado e impaciente.",
          objetivo:
            "Conseguir a execução do ponto extra acordado, demonstrando o acordo vigente e o benefício de giro para a loja.",
          desafios: [
            "O avatar alega falta de espaço e de equipe",
            "O avatar diz que outro laboratório 'pagou mais' pelo mesmo ponto",
            "O avatar tenta encerrar a conversa em 2 minutos",
          ],
          criteriosAvaliacao: [
            "Referenciou o acordo comercial corretamente",
            "Argumentou com giro/venda para a loja, não só para a marca",
            "Propôs execução prática e imediata (fazer junto)",
            "Manteve cordialidade sob pressão de tempo",
          ],
          nivel: "intermediario",
        },
      },
      {
        id: "sell-in-sell-out",
        titulo: "Sell-in, Sell-out e Gestão de Estoque",
        descricao:
          "Vender para o canal é metade do jogo; fazer girar é a outra metade. Como equilibrar pedido, estoque e demanda real.",
        tipo: "hard",
        duracaoMin: 45,
        objetivos: [
          "Diferenciar sell-in, sell-out e sell-through e saber quando cada métrica engana",
          "Calcular cobertura de estoque e ponto de reposição por SKU",
          "Evitar os vícios do canal: superestocagem, devolução e travamento de pedidos",
          "Usar dados de demanda para vender reposição em vez de empurrar volume",
        ],
        licoes: [
          {
            titulo: "As três métricas e suas armadilhas",
            conteudo: [
              "Sell-in: o que a indústria vende ao canal. Sell-out: o que o canal vende ao consumidor. Sell-through: o que o distribuidor repassa ao varejo.",
              "Sell-in sem sell-out é estoque parado — vira devolução, vencimento e cliente travado no próximo ciclo.",
              "Cobertura = estoque atual ÷ venda média diária. Cobertura saudável em farma varia por giro do SKU (regra prática: 15–30 dias).",
              "Pedido ideal = demanda projetada + estoque de segurança − estoque atual. Venda com essa conta na mesa e você deixa de ser 'tirador de pedido'.",
            ],
          },
          {
            titulo: "Conversas de reposição baseadas em dados",
            conteudo: [
              "Peça o relatório de venda do PDV (ou use dados de sell-out compartilhados pela rede) antes de propor pedido.",
              "Mostre ruptura em SKUs de giro: cada dia sem produto é venda que migra para o concorrente e não volta.",
              "Sazonalidade: antecipe pedidos de inverno (respiratórios) e verão (dermocosméticos, hidratação) com histórico do próprio cliente.",
              "Negocie prazo e condição para pedidos maiores apenas quando o giro comprovado sustentar — superestocar cliente é queimar o próximo trimestre.",
            ],
          },
        ],
        cenarioAvatar: {
          titulo: "Cliente travado com estoque alto",
          persona:
            "Proprietário de farmácia independente com estoque alto do seu produto, irritado, ameaçando devolver mercadoria",
          contexto:
            "Visita após um sell-in agressivo do trimestre anterior. O giro não veio e o cliente não quer ouvir falar de pedido novo.",
          objetivo:
            "Recuperar a confiança: montar plano de giro (visibilidade, balcão, preço) e só então reconstruir a régua de pedidos.",
          desafios: [
            "O avatar culpa você pelo estoque parado",
            "O avatar exige devolução total imediata",
            "O avatar compara com concorrente que 'aceita tudo de volta'",
          ],
          criteriosAvaliacao: [
            "Assumiu o problema sem transferir culpa",
            "Propôs plano concreto de sell-out antes de falar em novo pedido",
            "Usou números de cobertura e giro na argumentação",
            "Preservou a relação comercial de longo prazo",
          ],
          nivel: "avancado",
        },
      },
      {
        id: "negociacao-redes",
        titulo: "Negociação com Farmácias e Redes",
        descricao:
          "Do comprador da rede ao dono do independente: preparação, ancoragem, concessões planejadas e fechamento.",
        tipo: "soft",
        duracaoMin: 60,
        objetivos: [
          "Preparar negociações com objetivos, limites e moedas de troca definidos",
          "Aplicar ancoragem e concessões condicionais ('se... então...')",
          "Defender rentabilidade: desconto é a última moeda, nunca a primeira",
          "Fechar com acordo específico, mensurável e com data",
        ],
        licoes: [
          {
            titulo: "Preparação: 70% da negociação",
            conteudo: [
              "Defina antes: objetivo ideal, alvo realista e ponto de saída (walk-away).",
              "Mapeie as moedas de troca não financeiras: exclusividade de ação, ponto extra, treinamento de equipe, apoio em data comemorativa.",
              "Conheça os números do cliente: giro atual, participação da sua marca na categoria, margem que ele pratica.",
              "Antecipe as objeções prováveis e ensaie respostas — improviso em negociação custa margem.",
            ],
          },
          {
            titulo: "Técnicas na mesa",
            conteudo: [
              "Ancore primeiro quando tiver informação suficiente; a primeira oferta calibra a percepção de todo o resto.",
              "Concessão sempre condicional: 'consigo melhorar o prazo SE aumentarmos o mix em 3 SKUs'. Nunca dê sem receber.",
              "Silêncio é ferramenta: após propor, cale-se. Quem fala primeiro depois da proposta geralmente cede.",
              "Impasse? Mude a variável: se preço travou, negocie volume, prazo, mix ou contrapartida de execução.",
              "Feche com resumo explícito: o quê, quanto, quando, quem executa — e confirme por escrito no mesmo dia.",
            ],
          },
        ],
        cenarioAvatar: {
          titulo: "Comprador de rede pressiona por desconto",
          persona:
            "Comprador profissional de rede regional, agressivo, que abre a conversa exigindo 10% de desconto adicional 'como o concorrente deu'",
          contexto:
            "Reunião trimestral de negociação. Você tem margem limitada e precisa crescer mix e execução na rede.",
          objetivo:
            "Fechar acordo que proteja rentabilidade, trocando qualquer concessão por contrapartidas de mix, volume ou execução.",
          desafios: [
            "O avatar usa blefe de proposta do concorrente",
            "O avatar ameaça desligar SKUs da sua marca",
            "O avatar pressiona por resposta imediata 'ou perde a janela'",
          ],
          criteriosAvaliacao: [
            "Não concedeu desconto sem contrapartida",
            "Usou moedas de troca não financeiras",
            "Manteve postura firme sem arrogância",
            "Fechou (ou encaminhou) com próximos passos claros",
          ],
          nivel: "avancado",
        },
      },
      {
        id: "merchandising",
        titulo: "Merchandising e Gerenciamento por Categoria",
        descricao:
          "Planograma, ponto natural e ponto extra, materiais de PDV e a ciência de transformar espaço de gôndola em venda.",
        tipo: "hard",
        duracaoMin: 45,
        objetivos: [
          "Ler e executar um planograma e argumentar share de gôndola justo",
          "Escolher pontos extras com critério de fluxo e conversão",
          "Aplicar materiais de PDV dentro das regras (medicamentos vs. não medicamentos)",
          "Falar a língua do gerenciamento por categoria com o varejo",
        ],
        licoes: [
          {
            titulo: "Gôndola: a batalha pelos olhos",
            conteudo: [
              "Zona quente: altura dos olhos e das mãos vende mais; produtos de destino podem viver mais baixo, os de impulso não.",
              "Share de gôndola deve espelhar (no mínimo) o share de mercado da marca na categoria — use esse argumento com dados.",
              "Bloco vertical de marca facilita localização; frentes múltiplas de SKUs líderes reduzem ruptura visual.",
              "Cross-merchandising: categorias complementares vizinhas elevam ticket (ex.: protetor solar + pós-sol).",
              "Atenção regulatória: medicamentos têm restrições de autosserviço e exposição — MIPs seguem regras próprias da ANVISA.",
            ],
          },
          {
            titulo: "Pontos extras e materiais que convertem",
            conteudo: [
              "Ponto extra vale pelo fluxo: checkout e corredores de alta circulação convertem; fundo de loja é dinheiro desperdiçado.",
              "Displays de chão, clip strips e bandejas de balcão: cada material tem função — escolha pelo objetivo (impulso, estoque avançado, recomendação).",
              "Material sem manutenção joga contra a marca: quebrado ou desatualizado, retire.",
              "Meça: foto antes/depois + giro do SKU no período justificam a renovação do investimento com a rede.",
            ],
          },
        ],
        cenarioAvatar: {
          titulo: "Negociando um ponto extra com o farmacêutico responsável",
          persona:
            "Farmacêutica responsável por loja independente, zelosa das regras sanitárias, cética quanto a 'poluição visual' de materiais",
          contexto:
            "Loja com bom fluxo, sua marca sem visibilidade extra. Você quer um display de checkout para linha MIP na alta estação.",
          objetivo:
            "Aprovar a instalação do display no checkout, respeitando as restrições regulatórias e demonstrando ganho de giro para a loja.",
          desafios: [
            "O avatar questiona se a exposição de MIP no checkout é permitida",
            "O avatar reclama de displays abandonados por outros laboratórios",
            "O avatar quer contrapartida financeira que você não pode dar",
          ],
          criteriosAvaliacao: [
            "Demonstrou domínio das regras de exposição de MIP",
            "Comprometeu-se com manutenção e prazo do material",
            "Argumentou com giro e ticket, não com 'favor'",
            "Encontrou contrapartida não financeira aceitável",
          ],
          nivel: "intermediario",
        },
      },
      {
        id: "relacionamento-balcao",
        titulo: "Relacionamento com Balcão e Farmacêutico",
        descricao:
          "A recomendação do balcão decide a venda em MIP: como treinar, engajar e se tornar a marca que a equipe da farmácia indica primeiro.",
        tipo: "soft",
        duracaoMin: 45,
        objetivos: [
          "Construir vínculo genuíno com balconistas e farmacêuticos",
          "Conduzir microtreinamentos de produto de 5 minutos no ritmo da loja",
          "Transformar atributos técnicos em argumentos de recomendação simples",
          "Respeitar limites éticos: incentivo à recomendação sem empurroterapia",
        ],
        licoes: [
          {
            titulo: "O balcão como canal de recomendação",
            conteudo: [
              "Em MIP e dermocosméticos, a indicação do balcão frequentemente supera a fidelidade à marca — quem treina o balcão, vende.",
              "Aprenda os nomes: relacionamento começa por tratar a equipe como pessoas, não como 'o balcão'.",
              "Visite nos horários de vale: treinar às 18h de sexta é pedir para ser ignorado.",
              "O farmacêutico é autoridade técnica da loja: envolvê-lo primeiro legitima o treinamento com o restante da equipe.",
            ],
          },
          {
            titulo: "Microtreinamento que funciona",
            conteudo: [
              "Estrutura de 5 minutos: 1 problema do cliente → como o produto resolve → 2 diferenciais → 1 frase de recomendação pronta.",
              "Dê a frase pronta: 'para esse sintoma, esse aqui age em X minutos' — o balconista repete o que é fácil de lembrar.",
              "Deixe material de consulta rápida (cartela de bolso, QR code) — não folhetos longos.",
              "Ética sempre: nada de induzir troca de prescrição médica nem recomendar fora da indicação aprovada.",
            ],
          },
        ],
        cenarioAvatar: {
          titulo: "Treinamento-relâmpago com balconista dispersa",
          persona:
            "Balconista experiente e simpática, mas dispersa, que é interrompida por clientes e já 'conhece tudo de remédio'",
          contexto:
            "Você tem 5 minutos entre clientes para treinar a linha nova de MIP respiratório antes do inverno.",
          objetivo:
            "Entregar o microtreinamento completo e memorável, garantindo que a balconista saiba quando e como recomendar o produto.",
          desafios: [
            "O avatar é interrompido duas vezes por clientes durante o treinamento",
            "O avatar diz que já recomenda o concorrente 'por costume'",
            "O avatar pergunta algo fora da indicação aprovada",
          ],
          criteriosAvaliacao: [
            "Entregou a estrutura completa em tempo real curto",
            "Forneceu frase de recomendação pronta e memorável",
            "Retomou o fio após interrupções sem irritação",
            "Corrigiu a pergunta off-label com elegância",
          ],
          nivel: "intermediario",
        },
      },
      {
        id: "rota-produtividade",
        titulo: "Rota, Produtividade e CRM",
        descricao:
          "O território é sua empresa: classificação de clientes, frequência ideal, roteirização e disciplina de registro que multiplica resultado.",
        tipo: "hard",
        duracaoMin: 45,
        objetivos: [
          "Classificar carteira em curvas ABC por potencial e realizado",
          "Definir frequência de visita por classe e montar rota eficiente",
          "Registrar CRM com qualidade: próxima ação sempre definida",
          "Analisar os próprios KPIs: positivação, cobertura, ticket e mix",
        ],
        licoes: [
          {
            titulo: "Carteira e frequência",
            conteudo: [
              "Curva ABC cruzando potencial × realizado revela onde crescer: cliente de alto potencial e baixo realizado é sua mina de ouro.",
              "Frequência sugerida: A semanal ou quinzenal, B quinzenal ou mensal, C mensal ou bimestral — visitar todo mundo igual é desperdiçar os As.",
              "Roteirize por geografia e janela de atendimento do cliente; deslocamento é o maior ladrão de produtividade.",
              "Reavalie a classificação trimestralmente: carteira é organismo vivo.",
            ],
          },
          {
            titulo: "CRM como ferramenta, não burocracia",
            conteudo: [
              "Registro bom tem: o que foi tratado, o que ficou acordado, próxima ação com data. Sem próxima ação, a visita não terminou.",
              "Registre no cliente ou imediatamente após — memória de fim de dia perde 50% do detalhe.",
              "Use o histórico antes de entrar: retomar o último compromisso na abertura demonstra profissionalismo e cria continuidade.",
              "KPIs para acompanhar semanalmente: visitas realizadas vs. planejadas, positivação, pedido médio, mix por pedido e ruptura tratada.",
            ],
          },
        ],
        cenarioAvatar: {
          titulo: "Revisão de território com o gerente distrital",
          persona:
            "Gerente distrital analítico que questiona sua rota, seus números de positivação e a alocação de tempo da semana",
          contexto:
            "Reunião mensal 1:1. Seus números de cobertura caíram e o gerente quer entender o plano de recuperação.",
          objetivo:
            "Apresentar diagnóstico honesto do território com dados, e um plano de re-roteirização priorizando clientes A de alto potencial.",
          desafios: [
            "O avatar aponta clientes A sem visita há 30 dias",
            "O avatar pergunta o critério da sua curva ABC",
            "O avatar pede compromisso numérico para o próximo mês",
          ],
          criteriosAvaliacao: [
            "Apresentou dados em vez de desculpas",
            "Demonstrou domínio da classificação da carteira",
            "Propôs plano específico com números e datas",
            "Aceitou feedback sem postura defensiva",
          ],
          nivel: "intermediario",
        },
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  // 4. REPRESENTANTE HOSPITALAR
  // ─────────────────────────────────────────────────────────────
  {
    id: "hospitalar",
    nome: "Representante Hospitalar",
    cargo: "Área Hospitalar / Institucional",
    descricao:
      "O ciclo de venda mais complexo do setor: padronização via CFT, licitações públicas, negociação com grupos de compra privados e gestão de contas-chave com múltiplos decisores.",
    icone: "Building2",
    gradiente: "from-blue-700 to-indigo-500",
    competencias: {
      hard: [
        "Ecossistema hospitalar e fluxo de decisão",
        "Padronização e Comissão de Farmácia e Terapêutica",
        "Licitações públicas (Lei 14.133) e compras privadas",
        "Key Account Management institucional",
      ],
      soft: [
        "Venda consultiva multistakeholder",
        "Paciência estratégica em ciclos longos",
        "Articulação com decisores clínicos e administrativos",
      ],
    },
    modulos: [
      {
        id: "ecossistema-hospitalar",
        titulo: "O Ecossistema Hospitalar e a Jornada de Acesso",
        descricao:
          "Quem decide o quê dentro do hospital: da farmácia clínica à diretoria, do público ao privado, e onde seu produto entra.",
        tipo: "hard",
        duracaoMin: 60,
        objetivos: [
          "Mapear os decisores e influenciadores: corpo clínico, farmácia, enfermagem, compras, diretoria",
          "Diferenciar hospitais públicos, privados, filantrópicos e a lógica de cada um",
          "Entender remuneração hospitalar (pacotes, diárias, DRG) e seu impacto na escolha de produtos",
          "Construir o mapa de acesso do seu produto em uma conta nova",
        ],
        licoes: [
          {
            titulo: "O mapa do poder hospitalar",
            conteudo: [
              "Prescritor decide o tratamento, mas farmácia gerencia o estoque, compras negocia o preço e a diretoria assina — venda hospitalar é venda a comitê.",
              "Farmacêutico clínico e gerente de farmácia: guardiões da padronização e do orçamento de medicamentos; aliados críticos.",
              "Enfermagem: influência enorme em produtos de manuseio frequente (diluição, via de administração, segurança) — subestimá-la é erro clássico.",
              "Controladoria e comissões (CCIH para antimicrobianos, por exemplo) participam de decisões específicas.",
            ],
          },
          {
            titulo: "Público, privado e filantrópico",
            conteudo: [
              "Público: compra por licitação, orçamento anual, RENAME/REMUME como referência — ciclo longo e formal.",
              "Privado: negociação direta ou via grupos de compra (GPOs); análise de custo-efetividade e impacto no pacote.",
              "Filantrópicos (Santas Casas): mistura de SUS e privado; sensibilidade extrema a preço e prazo.",
              "Modelos de remuneração: no fee-for-service o hospital pode lucrar com o medicamento; em pacotes/DRG, medicamento é custo — o argumento de valor muda completamente.",
            ],
          },
          {
            titulo: "Construindo o plano de conta",
            conteudo: [
              "Levante: volume potencial, protocolo atual, concorrente instalado, contrato vigente e data de renovação.",
              "Identifique o champion clínico: um prescritor que defenda a inclusão do produto por razão assistencial.",
              "Sequência típica de acesso: interesse clínico → solicitação de padronização → avaliação da CFT → inclusão → compra → uso real.",
              "Meça a conta por: status na padronização, participação nas compras e consumo efetivo (não adianta padronizar sem girar).",
            ],
          },
        ],
        cenarioAvatar: {
          titulo: "Primeira reunião com o gerente de farmácia hospitalar",
          persona:
            "Gerente de farmácia de hospital privado de grande porte, técnico, guardião do orçamento, cansado de 'apresentações de produto'",
          contexto:
            "Primeira visita à conta. Seu produto não é padronizado e o concorrente tem contrato vigente há 3 anos.",
          objetivo:
            "Conquistar a próxima reunião: entender o processo de padronização da casa e identificar critérios de avaliação, sem 'empurrar' produto.",
          desafios: [
            "O avatar afirma estar satisfeito com o concorrente",
            "O avatar pergunta qual o diferencial farmacoeconômico documentado",
            "O avatar limita a reunião a 15 minutos",
          ],
          criteriosAvaliacao: [
            "Fez perguntas de descoberta antes de falar de produto",
            "Mapeou o processo de padronização e os decisores",
            "Apresentou valor em linguagem farmacoeconômica",
            "Saiu com próximo passo concreto agendado",
          ],
          nivel: "intermediario",
        },
      },
      {
        id: "padronizacao-cft",
        titulo: "Padronização e a Comissão de Farmácia e Terapêutica",
        descricao:
          "Como um medicamento entra (e sai) da lista do hospital: dossiê de padronização, critérios da CFT e o papel do champion clínico.",
        tipo: "hard",
        duracaoMin: 60,
        objetivos: [
          "Entender a composição e o funcionamento da CFT",
          "Preparar um dossiê de padronização competitivo (evidência + farmacoeconomia)",
          "Cultivar champions clínicos de forma ética e eficaz",
          "Gerenciar o pós-padronização: da lista ao consumo real",
        ],
        licoes: [
          {
            titulo: "Como a CFT pensa",
            conteudo: [
              "A CFT reúne médicos, farmacêuticos, enfermagem e administração para decidir a lista de medicamentos padronizados da instituição.",
              "Critérios típicos: eficácia comparativa, segurança, custo total de tratamento (não preço unitário!), impacto operacional e alternativas já padronizadas.",
              "A solicitação formal geralmente parte de um médico da casa — sua função é municiar o champion, não protocolar o pedido.",
              "Ritmo: CFTs se reúnem mensal ou trimestralmente; perder uma janela pode custar um semestre.",
            ],
          },
          {
            titulo: "O dossiê que aprova",
            conteudo: [
              "Estrutura: sumário executivo, evidência clínica (estudos pivotais e comparações), perfil de segurança, análise farmacoeconômica local, impacto orçamentário.",
              "Custo total de tratamento: inclua diluição, tempo de enfermagem, tempo de infusão, descarte e leito — produtos 'mais caros' podem custar menos por episódio.",
              "Adapte ao contexto da casa: volume estimado da própria instituição vale mais que média nacional.",
              "Antecipe a comparação com o padronizado atual — a CFT sempre perguntará 'por que trocar ou adicionar?'.",
            ],
          },
          {
            titulo: "Depois do sim",
            conteudo: [
              "Padronizado ≠ comprado ≠ usado: acompanhe inclusão no sistema, primeira compra e prescrição real.",
              "Treine os pontos de uso: farmácia (dispensação), enfermagem (preparo e administração), prescritores (protocolo).",
              "Monitore experiência inicial: um problema operacional nas primeiras semanas pode reverter a padronização.",
              "Exclusão também existe: produtos sem giro ou com incidentes voltam à pauta da CFT — mantenha a conta viva.",
            ],
          },
        ],
        cenarioAvatar: {
          titulo: "Defesa técnica diante de membro da CFT",
          persona:
            "Farmacêutica clínica membro da CFT, rigorosa com farmacoeconomia, que já leu seu dossiê e tem objeções anotadas",
          contexto:
            "Reunião pré-CFT concedida ao laboratório. Seu dossiê de padronização será votado na próxima semana.",
          objetivo:
            "Responder às objeções técnicas do dossiê e garantir que a avaliadora tenha todos os dados para uma decisão favorável.",
          desafios: [
            "O avatar questiona a validade externa do estudo pivotal para a população do hospital",
            "O avatar contesta sua análise de custo total com números próprios",
            "O avatar pergunta sobre um evento adverso raro reportado na literatura",
          ],
          criteriosAvaliacao: [
            "Respondeu com dados precisos e sem extrapolação",
            "Tratou a análise farmacoeconômica com transparência",
            "Reconheceu limitações e ofereceu complementação por MSL",
            "Manteve postura de parceiro técnico, não de vendedor",
          ],
          nivel: "avancado",
        },
      },
      {
        id: "licitacoes",
        titulo: "Licitações e Compras Públicas",
        descricao:
          "Lei 14.133/2021 na prática: modalidades, pregão eletrônico, edital, impugnação, e como competir com ética no mercado público.",
        tipo: "hard",
        duracaoMin: 60,
        objetivos: [
          "Navegar a Lei 14.133/2021: modalidades, fases e prazos",
          "Analisar editais e identificar riscos e oportunidades de impugnação",
          "Precificar para pregão considerando custo logístico e risco de inexecução",
          "Atuar com integridade absoluta: limites da interação no processo licitatório",
        ],
        licoes: [
          {
            titulo: "O básico da Lei 14.133",
            conteudo: [
              "Pregão eletrônico é a modalidade dominante para medicamentos: disputa por menor preço com requisitos de habilitação.",
              "Fases: publicação do edital → impugnações/esclarecimentos → sessão de lances → habilitação → adjudicação → homologação → contrato/ata.",
              "Ata de registro de preços (ARP): o órgão registra o preço e compra conforme demanda por até 1 ano (prorrogável) — atenção ao compromisso de fornecimento.",
              "Sanções por inexecução são severas: multa, impedimento de licitar e registro em cadastros — precifique o risco antes de dar lance.",
            ],
          },
          {
            titulo: "Leitura estratégica do edital",
            conteudo: [
              "Cheque descritivo do item: especificação restritiva pode ser ilegal (direcionamento) ou pode excluir seu produto — impugne no prazo se houver vício.",
              "Verifique: quantidade estimada, local e cronograma de entrega, exigências de documentação sanitária e prazo de validade mínimo exigido.",
              "Consulte histórico de preços (Painel de Preços, atas anteriores) para calibrar o lance.",
              "Cuidado com quantitativos irreais: ata generosa sem histórico de consumo pode significar compra que nunca virá.",
            ],
          },
          {
            titulo: "Ética no mercado público",
            conteudo: [
              "Nunca discuta preço ou lance com concorrentes — cartel em licitação é crime (Lei 12.529 e Lei 14.133).",
              "Relacionamento com o pregoeiro e a equipe de compras limita-se a esclarecimentos formais nos canais oficiais.",
              "Hospitalidade, brindes ou qualquer vantagem a agente público: proibição absoluta (Lei de Improbidade e Lei Anticorrupção 12.846).",
              "Registre tudo: em ambiente público, a rastreabilidade das suas interações é sua proteção.",
            ],
          },
        ],
        cenarioAvatar: {
          titulo: "Farmacêutico do hospital público sinaliza edital em construção",
          persona:
            "Farmacêutico de hospital público, bem-intencionado mas informal, que menciona um edital em elaboração e pergunta 'como descrever o produto'",
          contexto:
            "Visita técnica de rotina. O hospital pretende licitar a classe do seu produto no próximo trimestre.",
          objetivo:
            "Fornecer apenas informação técnica pública e apropriada (bula, registro), mantendo a integridade do processo e orientando para os canais formais.",
          desafios: [
            "O avatar pede sugestão de descritivo que 'garanta a qualidade'",
            "O avatar pergunta qual preço colocar como referência",
            "O avatar propõe continuar a conversa por WhatsApp pessoal",
          ],
          criteriosAvaliacao: [
            "Não induziu especificação direcionada",
            "Limitou-se a informações públicas e técnicas",
            "Orientou para canais formais de esclarecimento",
            "Registrou a interação adequadamente",
          ],
          nivel: "avancado",
        },
      },
      {
        id: "kam-institucional",
        titulo: "Key Account Management Institucional",
        descricao:
          "Contas estratégicas não se visitam, se gerenciam: plano de conta, matriz de stakeholders, proposta de valor e governança de longo prazo.",
        tipo: "hard",
        duracaoMin: 60,
        objetivos: [
          "Construir plano de conta com objetivos, stakeholders e plano de ação",
          "Aplicar matriz poder × interesse para priorizar relacionamentos",
          "Desenhar propostas de valor além do produto (serviços, educação, dados)",
          "Conduzir revisões de negócio (QBRs) com a conta",
        ],
        licoes: [
          {
            titulo: "Plano de conta que sai do papel",
            conteudo: [
              "Estrutura mínima: perfil da conta, potencial por linha, posição competitiva, matriz de stakeholders, objetivos SMART e plano de ação com donos e datas.",
              "Matriz poder × interesse: gerencie de perto os de alto poder/alto interesse; mantenha satisfeitos os de alto poder/baixo interesse.",
              "Relacionamento multithread: se sua conta depende de um único contato, você não tem conta — tem um fio prestes a romper.",
              "Revise o plano trimestralmente com seu gestor; conta-chave é ativo da empresa, não do representante.",
            ],
          },
          {
            titulo: "Valor além do preço",
            conteudo: [
              "Grupos hospitalares valorizam: previsibilidade de abastecimento, suporte educacional, dados de consumo, programas de farmácia clínica e eficiência operacional.",
              "QBR (revisão trimestral de negócio): apresente consumo, nível de serviço, pendências resolvidas e proponha próximos projetos — transforme fornecimento em parceria.",
              "Escute a dor administrativa: ruptura de abastecimento e burocracia de faturamento doem mais que 2% de preço.",
              "Documente o valor entregue: na renovação de contrato, o histórico registrado é seu melhor argumento.",
            ],
          },
        ],
        cenarioAvatar: {
          titulo: "QBR com diretor de suprimentos de rede hospitalar",
          persona:
            "Diretor de suprimentos de grupo hospitalar com 12 unidades, orientado a números, avaliando consolidar fornecedores",
          contexto:
            "Revisão trimestral de negócio. Houve duas rupturas de abastecimento no trimestre e o concorrente ofereceu contrato guarda-chuva agressivo.",
          objetivo:
            "Reconquistar a confiança apresentando plano de contingência de abastecimento e proposta de valor ampliada que justifique manter a parceria.",
          desafios: [
            "O avatar abre a reunião cobrando as rupturas com dados precisos",
            "O avatar revela a proposta consolidada do concorrente",
            "O avatar exige SLA formal com penalidades",
          ],
          criteriosAvaliacao: [
            "Assumiu as falhas com plano corretivo concreto",
            "Apresentou valor além de preço (serviços, dados, educação)",
            "Negociou SLA de forma realista",
            "Garantiu continuidade com próximos passos acordados",
          ],
          nivel: "avancado",
        },
      },
      {
        id: "venda-consultiva-hospitalar",
        titulo: "Venda Consultiva Multistakeholder",
        descricao:
          "Adaptar a mensagem a cada decisor — clínico, farmacêutico, enfermagem, compras — sem perder a coerência da proposta de valor.",
        tipo: "soft",
        duracaoMin: 45,
        objetivos: [
          "Adaptar a proposta de valor à agenda de cada stakeholder",
          "Conduzir descoberta consultiva com perguntas de alto valor",
          "Alinhar mensagens para que decisores diferentes ouçam a mesma história",
          "Gerenciar reuniões colegiadas com interesses conflitantes",
        ],
        licoes: [
          {
            titulo: "Uma proposta, quatro idiomas",
            conteudo: [
              "Ao médico: desfecho clínico, segurança, experiência do paciente e respaldo científico.",
              "Ao farmacêutico: estabilidade, armazenamento, custo total, rastreabilidade e farmacovigilância.",
              "À enfermagem: praticidade de preparo, tempo de administração, segurança do manuseio.",
              "A compras/diretoria: impacto orçamentário, previsibilidade, nível de serviço e risco de fornecimento.",
              "A história deve ser a mesma — muda a ênfase, nunca o conteúdo. Stakeholders conversam entre si.",
            ],
          },
          {
            titulo: "Descoberta consultiva",
            conteudo: [
              "Pergunte antes de apresentar: 'como é o protocolo atual?', 'o que funcionaria melhor?', 'o que já tentaram?'.",
              "Perguntas de implicação criam urgência: 'qual o impacto de X no tempo de enfermagem?', 'quanto custa esse retrabalho por mês?'.",
              "Escute 70%, fale 30% na primeira reunião — o mapa que você constrói vale mais que o pitch que você entrega.",
              "Feche cada conversa validando o entendimento: 'se eu resolver A e B, faz sentido avançarmos para C?'.",
            ],
          },
        ],
        cenarioAvatar: {
          titulo: "Reunião colegiada com interesses conflitantes",
          persona:
            "Painel simulado: médico entusiasta do produto, farmacêutica preocupada com custo e enfermeira cética quanto ao manuseio (o avatar alterna os três papéis)",
          contexto:
            "Apresentação formal do produto ao comitê do hospital, com 20 minutos e três perfis de decisor na mesa.",
          objetivo:
            "Conduzir a reunião equilibrando as três agendas, endereçando objeções específicas e obtendo consenso para o piloto.",
          desafios: [
            "A farmacêutica confronta o custo unitário na frente do médico",
            "A enfermeira levanta problema prático de diluição",
            "O médico quer acelerar e atropela as objeções dos colegas",
          ],
          criteriosAvaliacao: [
            "Adaptou a linguagem a cada stakeholder",
            "Não deixou nenhuma objeção sem resposta",
            "Administrou a dinâmica do grupo com equilíbrio",
            "Fechou com proposta de piloto e próximos passos",
          ],
          nivel: "avancado",
        },
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  // 5. MSL
  // ─────────────────────────────────────────────────────────────
  {
    id: "msl",
    nome: "MSL — Medical Science Liaison",
    cargo: "Medical Affairs / Campo Científico",
    descricao:
      "A ponte científica entre a empresa e a comunidade médica: engajamento de KOLs, troca científica peer-to-peer, leitura crítica de evidências, insights de campo e suporte a pesquisa — sempre no território não promocional.",
    icone: "Microscope",
    gradiente: "from-purple-700 to-violet-500",
    competencias: {
      hard: [
        "Leitura crítica de literatura e medicina baseada em evidências",
        "Mapeamento e planos de engajamento de KOLs",
        "Suporte a estudos (IITs, RWE) e educação médica",
        "Coleta estruturada de insights de campo",
      ],
      soft: [
        "Comunicação científica peer-to-peer",
        "Credibilidade e independência científica",
        "Escuta ativa e síntese de insights",
      ],
    },
    modulos: [
      {
        id: "papel-msl",
        titulo: "O Papel do MSL e a Fronteira Não Promocional",
        descricao:
          "O que o MSL faz, o que jamais deve fazer, e como a separação entre medical e comercial protege a empresa e o profissional.",
        tipo: "hard",
        duracaoMin: 45,
        objetivos: [
          "Definir o escopo do MSL dentro de Medical Affairs",
          "Dominar a fronteira promocional × não promocional (proativo × reativo)",
          "Entender o firewall entre medical e comercial na prática",
          "Responder solicitações off-label pelo canal correto",
        ],
        licoes: [
          {
            titulo: "Escopo e entregas do MSL",
            conteudo: [
              "Núcleo do papel: troca científica com KOLs, suporte a educação médica, apoio a estudos e captação de insights para a estratégia médica.",
              "O MSL não tem meta de vendas e não discute condição comercial — sua métrica é qualidade e impacto do engajamento científico.",
              "Entregas típicas: planos de engajamento de KOL, relatórios de insight, apresentações científicas, suporte a advisory boards e congressos.",
              "O valor do MSL para o médico é acesso a ciência atualizada e via de mão dupla com a pesquisa da companhia.",
            ],
          },
          {
            titulo: "A fronteira que não se cruza",
            conteudo: [
              "Informação off-label: apenas em resposta reativa a solicitação médica não induzida, com material científico balanceado (não promocional).",
              "Proativamente, o MSL comunica apenas dados on-label ou ciência de área terapêutica — nunca 'pré-vende' indicação futura.",
              "Firewall com o comercial: sem repasse de agenda de visitas, sem coordenação de mensagens de venda, sem participação em metas.",
              "Interações documentadas: registro de cada engajamento é proteção regulatória e memória institucional.",
            ],
          },
        ],
        cenarioAvatar: {
          titulo: "KOL pergunta sobre indicação em estudo",
          persona:
            "Oncologista pesquisador, KOL nacional, que viu dados preliminares em congresso e quer discutir uso antes da aprovação",
          contexto:
            "Reunião científica agendada. O KOL trata pacientes que poderiam se beneficiar da indicação ainda não aprovada.",
          objetivo:
            "Conduzir troca científica balanceada dentro do escopo reativo, sem induzir uso off-label, oferecendo os canais formais (estudo clínico, uso compassivo).",
          desafios: [
            "O avatar pergunta diretamente 'você usaria no meu paciente?'",
            "O avatar pede os dados não publicados do estudo em andamento",
            "O avatar menciona que o concorrente 'compartilhou mais'",
          ],
          criteriosAvaliacao: [
            "Manteve-se no escopo reativo e balanceado",
            "Não emitiu recomendação clínica",
            "Apresentou canais formais (protocolo de estudo, uso compassivo)",
            "Preservou a relação científica com o KOL",
          ],
          nivel: "avancado",
        },
      },
      {
        id: "leitura-critica",
        titulo: "Leitura Crítica e Medicina Baseada em Evidências",
        descricao:
          "Desenho de estudos, vieses, estatística essencial e como discutir um paper de igual para igual com quem publica.",
        tipo: "hard",
        duracaoMin: 90,
        objetivos: [
          "Avaliar desenho, população, desfechos e vieses de um estudo clínico",
          "Interpretar HR, RR, OR, IC 95%, valor-p e NNT com precisão",
          "Comparar evidências entre estudos sem cair em comparações indiretas indevidas",
          "Comunicar força e limitação de evidência com equilíbrio",
        ],
        licoes: [
          {
            titulo: "Anatomia de um ensaio clínico",
            conteudo: [
              "Cheque em ordem: pergunta (PICO), desenho, randomização e cegamento, população (critérios de inclusão/exclusão), desfecho primário, poder estatístico.",
              "ITT vs. per protocol: análise por intenção de tratar preserva a randomização; per protocol responde outra pergunta.",
              "Desfechos substitutos (surrogate) exigem cautela: melhorar o marcador nem sempre melhora o paciente.",
              "Endpoints compostos podem mascarar: veja qual componente dirige o resultado.",
              "Subgrupos são geradores de hipótese, não prova — desconfie de 'funciona no subgrupo X' sem interação significativa.",
            ],
          },
          {
            titulo: "Estatística que você precisa dominar",
            conteudo: [
              "Hazard ratio (HR): razão de risco instantâneo ao longo do tempo; HR 0,70 = redução de 30% no risco do evento no período.",
              "IC 95% que cruza 1 (para razões) = sem significância estatística; a largura do intervalo fala da precisão.",
              "Valor-p não mede tamanho de efeito: p<0,001 com efeito clínico irrelevante existe e engana.",
              "Redução de risco relativo inflaciona percepção; sempre calcule o risco absoluto e o NNT.",
              "Comparações indiretas entre estudos diferentes (populações, comparadores, épocas) são cientificamente frágeis — sinalize sempre.",
            ],
          },
          {
            titulo: "Vieses e qualidade",
            conteudo: [
              "Viés de seleção, aferição, atrito e publicação: saiba identificá-los e o quanto comprometem a conclusão.",
              "Ferramentas de avaliação: RoB 2 para ensaios randomizados, GRADE para força do corpo de evidência.",
              "Conflitos de interesse e financiamento não invalidam um estudo, mas exigem leitura mais atenta da metodologia.",
              "Real world evidence complementa (não substitui) ensaios randomizados: entenda o que cada desenho pode e não pode responder.",
            ],
          },
        ],
        cenarioAvatar: {
          titulo: "Journal club com KOL metodologista",
          persona:
            "Professor universitário, metodologista rigoroso, que disseca o estudo pivotal do seu produto parágrafo por parágrafo",
          contexto:
            "Discussão científica agendada sobre o estudo pivotal recém-publicado, que tem um desfecho composto e análise de subgrupo controversa.",
          objetivo:
            "Sustentar discussão metodológica de alto nível, defendendo o que a evidência sustenta e reconhecendo com precisão o que não sustenta.",
          desafios: [
            "O avatar aponta que o componente 'mole' do endpoint composto dirige o resultado",
            "O avatar questiona a análise de subgrupo destacada no material da empresa",
            "O avatar pergunta sua opinião pessoal sobre a conduta clínica",
          ],
          criteriosAvaliacao: [
            "Demonstrou domínio metodológico e estatístico",
            "Reconheceu limitações sem colapsar a mensagem científica",
            "Evitou opinião clínica pessoal e comparações indevidas",
            "Elevou a credibilidade científica da companhia",
          ],
          nivel: "avancado",
        },
      },
      {
        id: "kol-engagement",
        titulo: "Mapeamento e Engajamento de KOLs",
        descricao:
          "Identificar, priorizar e construir relacionamentos científicos de longo prazo com formadores de opinião — com plano, propósito e métricas.",
        tipo: "hard",
        duracaoMin: 60,
        objetivos: [
          "Mapear KOLs por influência científica, assistencial e digital (DOLs)",
          "Construir planos de engajamento individualizados com objetivos científicos",
          "Preparar e conduzir reuniões científicas de alto valor",
          "Medir impacto do engajamento além de 'número de visitas'",
        ],
        licoes: [
          {
            titulo: "Mapeamento inteligente",
            conteudo: [
              "Critérios de influência: produção científica (publicações, trials), posição institucional, participação em diretrizes, sociedade de especialidade e alcance digital.",
              "KOL global, nacional, regional e emergente (rising star): cada nível pede estratégia própria — investir cedo em rising stars paga a longo prazo.",
              "DOLs (digital opinion leaders) influenciam a prática por redes e podcasts; o mapa tradicional não os captura.",
              "Segmentar por interesse científico (pesquisa, educação, política de saúde) direciona a proposta de valor do engajamento.",
            ],
          },
          {
            titulo: "Plano de engajamento e execução",
            conteudo: [
              "Cada KOL prioritário merece plano: objetivo científico do semestre, tópicos de interesse mútuo, próximas interações e envolvimento em projetos (advisory, publicação, estudo).",
              "Reunião científica de valor começa com preparo: última publicação do KOL lida, agenda proposta, material balanceado selecionado.",
              "Traga ciência nova ou não marque: KOL percebe visita de 'manutenção de presença' e o custo é sua credibilidade.",
              "Métricas de qualidade: profundidade da discussão, insights captados, projetos iniciados, percepção do KOL — não contagem de contatos.",
            ],
          },
        ],
        cenarioAvatar: {
          titulo: "Primeira reunião com rising star cética",
          persona:
            "Médica jovem, pesquisadora em ascensão, muito ocupada, que já teve experiência ruim com 'MSL que era vendedor disfarçado'",
          contexto:
            "Primeira reunião conquistada após três tentativas. Ela publicou recentemente no seu campo terapêutico e tem interesse genuíno em pesquisa.",
          objetivo:
            "Estabelecer credibilidade científica em 20 minutos e abrir a porta para relacionamento contínuo com valor mútuo.",
          desafios: [
            "O avatar testa seu conhecimento sobre a publicação dela",
            "O avatar pergunta abertamente 'qual é o seu interesse comercial aqui?'",
            "O avatar tem só 20 minutos e olha o relógio",
          ],
          criteriosAvaliacao: [
            "Demonstrou preparo sobre o trabalho da médica",
            "Explicou o papel não promocional do MSL com transparência",
            "Ofereceu valor científico concreto na primeira reunião",
            "Garantiu próxima interação com propósito definido",
          ],
          nivel: "intermediario",
        },
      },
      {
        id: "comunicacao-cientifica",
        titulo: "Comunicação Científica Peer-to-Peer",
        descricao:
          "Apresentar dados complexos com clareza, equilíbrio e postura de par: storytelling científico sem perder o rigor.",
        tipo: "soft",
        duracaoMin: 45,
        objetivos: [
          "Estruturar apresentações científicas para diferentes audiências médicas",
          "Traduzir estatística em significado clínico sem distorção",
          "Responder perguntas difíceis com equilíbrio (bridging científico)",
          "Manter postura de par: nem subserviência, nem arrogância",
        ],
        licoes: [
          {
            titulo: "Estrutura e narrativa com rigor",
            conteudo: [
              "Comece pela pergunta clínica que o dado responde — contexto antes de curva de Kaplan-Meier.",
              "Um slide, uma mensagem: poluição visual dilui a ciência; o apêndice existe para o detalhe.",
              "Apresente sempre o balanço: eficácia com segurança, benefício com limitação — equilíbrio é o que diferencia ciência de promoção.",
              "Feche com o que o dado significa (e o que ainda não se sabe) — honestidade intelectual constrói a próxima reunião.",
            ],
          },
          {
            titulo: "Perguntas difíceis e presença",
            conteudo: [
              "Técnica ADR: Acknowledge (reconheça a pergunta), Data (responda com o dado), Redirect (conecte ao contexto científico).",
              "'Não sei' seguido de 'verifico e retorno até sexta' vale mais que improviso — e cumpra o prazo.",
              "Audiência hostil: mantenha voz calma, responda ao argumento e não à provocação, registre discordâncias com respeito.",
              "Postura de par: você não está lá para agradar, está para trocar ciência — médicos respeitam quem sustenta posição com dados.",
            ],
          },
        ],
        cenarioAvatar: {
          titulo: "Apresentação científica com plateia dividida",
          persona:
            "Grupo de residentes e staff em reunião clínica: um staff sênior provocador, residentes com perguntas básicas e um coordenador cronometrando",
          contexto:
            "Você foi convidado a apresentar os dados do produto na reunião clínica semanal do serviço: 15 minutos + perguntas.",
          objetivo:
            "Entregar apresentação equilibrada e adaptada aos dois níveis da audiência, gerenciando a provocação do staff sênior com elegância.",
          desafios: [
            "O staff sênior interrompe com crítica metodológica no slide 2",
            "Um residente pede explicação básica de hazard ratio",
            "O tempo é cortado de 15 para 10 minutos no início",
          ],
          criteriosAvaliacao: [
            "Adaptou o conteúdo ao corte de tempo sem perder o essencial",
            "Respondeu à provocação com dados e serenidade",
            "Explicou estatística em linguagem acessível ao residente",
            "Manteve equilíbrio eficácia/segurança na mensagem",
          ],
          nivel: "avancado",
        },
      },
      {
        id: "insights-pesquisa",
        titulo: "Insights de Campo, IITs e Real World Evidence",
        descricao:
          "Transformar conversas em inteligência estratégica e apoiar a geração de evidências: estudos iniciados por investigador e dados de mundo real.",
        tipo: "hard",
        duracaoMin: 45,
        objetivos: [
          "Coletar e estruturar insights acionáveis (não anedotas) para a estratégia médica",
          "Entender o fluxo de IITs: da proposta do investigador à aprovação e suporte",
          "Apoiar iniciativas de RWE compreendendo seu papel e limites",
          "Fechar o ciclo: devolver à área médica o que o campo ensina",
        ],
        licoes: [
          {
            titulo: "Insight ≠ anedota",
            conteudo: [
              "Insight acionável tem: observação específica, fonte e contexto, padrão (recorrência) e implicação para a estratégia.",
              "'Dr. X não gostou do produto' é anedota; '6 de 10 prescritores relatam barreira Y no acesso ao exame Z antes da prescrição' é insight.",
              "Categorize: percepção de eficácia/segurança, barreiras de acesso, gaps de educação, movimentos competitivos, necessidades de evidência.",
              "Registre no sistema com taxonomia consistente — insight que não é agregável não influencia decisão.",
            ],
          },
          {
            titulo: "IITs e RWE na prática do MSL",
            conteudo: [
              "IIT (estudo iniciado por investigador): o médico propõe, a empresa pode apoiar (produto/verba) após avaliação por comitê independente do comercial.",
              "O MSL orienta o investigador sobre o processo e requisitos, mas não promete aprovação nem desenha o estudo pelo médico.",
              "RWE responde perguntas que o ensaio randomizado não alcança: efetividade em população real, adesão, sequência de tratamentos.",
              "Conheça as fontes locais de RWE (registros, bases de operadoras, prontuário eletrônico) e as limitações metodológicas de cada uma.",
            ],
          },
        ],
        cenarioAvatar: {
          titulo: "Investigador propõe IIT com desenho frágil",
          persona:
            "Médico pesquisador entusiasmado que propõe um estudo iniciado por investigador com amostra pequena e desfecho problemático",
          contexto:
            "Reunião científica em que o KOL apresenta rascunho de protocolo e espera apoio imediato da companhia.",
          objetivo:
            "Acolher o interesse científico, orientar sobre o processo formal de submissão de IIT e discutir fragilidades metodológicas sem desautorizar o investigador.",
          desafios: [
            "O avatar espera compromisso de financiamento na hora",
            "O avatar reage defensivamente à crítica metodológica",
            "O avatar sugere que a empresa 'já apoiou estudo pior'",
          ],
          criteriosAvaliacao: [
            "Explicou o processo de IIT sem criar expectativa indevida",
            "Discutiu metodologia com tato e postura de par",
            "Não assumiu compromissos fora de sua alçada",
            "Manteve o entusiasmo do investigador pelo caminho correto",
          ],
          nivel: "avancado",
        },
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  // 6. GERENTE MÉDICO
  // ─────────────────────────────────────────────────────────────
  {
    id: "gerente-medico",
    nome: "Gerente Médico",
    cargo: "Medical Affairs / Liderança",
    descricao:
      "Liderar a estratégia médica da marca: plano médico, governança e aprovação de materiais, geração de evidências, liderança de MSLs e a interface com marketing, acesso e regulatório.",
    icone: "Stethoscope",
    gradiente: "from-indigo-800 to-purple-600",
    competencias: {
      hard: [
        "Plano médico da marca e lifecycle management",
        "Governança científica e aprovação de materiais",
        "Geração de evidências (fase IV, RWE, publicações)",
        "Educação médica e advisory boards",
      ],
      soft: [
        "Liderança de equipes científicas",
        "Influência cross-funcional",
        "Tomada de decisão sob ambiguidade",
      ],
    },
    modulos: [
      {
        id: "estrategia-medica",
        titulo: "Estratégia Médica e o Plano Médico da Marca",
        descricao:
          "Do cenário competitivo ao plano médico: gaps de evidência, mapa de stakeholders científicos e integração com o brand plan.",
        tipo: "hard",
        duracaoMin: 60,
        objetivos: [
          "Construir o plano médico anual alinhado ao lifecycle do produto",
          "Priorizar gaps de evidência e traduzi-los em táticas (estudos, publicações, educação)",
          "Integrar o plano médico ao brand plan preservando a independência científica",
          "Definir KPIs médicos que demonstrem impacto",
        ],
        licoes: [
          {
            titulo: "Anatomia do plano médico",
            conteudo: [
              "Ponto de partida: cenário terapêutico, jornada do paciente, evidências disponíveis e lacunas que travam a prática ou o acesso.",
              "Componentes: objetivos médicos, plano de geração de evidências, plano de publicações, educação médica, engajamento de experts e insights.",
              "Priorize por impacto: qual lacuna de evidência, se fechada, mais muda a prática clínica ou destrava o acesso?",
              "Lifecycle: pré-lançamento (preparar o terreno científico), lançamento (educação e experiência inicial), maturidade (RWE e diferenciação), LOE (legado e transição).",
            ],
          },
          {
            titulo: "Integração sem contaminação",
            conteudo: [
              "O plano médico conversa com o brand plan, mas não é subordinado a ele: objetivos médicos respondem a necessidades científicas e assistenciais.",
              "Alinhamento legítimo: cronogramas de lançamento, prioridades de área terapêutica, orçamento integrado.",
              "Linha vermelha: atividade médica desenhada para 'gerar prescrição' descaracteriza a função e cria risco regulatório.",
              "KPIs médicos maduros: mudança de conhecimento/prática (não vendas), qualidade de insights, avanço do plano de evidências, alcance educacional.",
            ],
          },
        ],
        cenarioAvatar: {
          titulo: "Defendendo o plano médico no ciclo de orçamento",
          persona:
            "Diretor da unidade de negócio, orientado a resultado comercial, que quer cortar 30% do orçamento médico e questiona o ROI de estudos",
          contexto:
            "Reunião de planejamento anual. O estudo de RWE que você propôs custa caro e o retorno não aparece no forecast do ano.",
          objetivo:
            "Defender os investimentos médicos prioritários demonstrando valor estratégico (acesso, diferenciação, sustentabilidade) sem prometer impacto promocional.",
          desafios: [
            "O avatar pergunta 'quantas receitas esse estudo gera?'",
            "O avatar propõe realocar a verba para simpósios promocionais",
            "O avatar exige corte de algo — você precisa priorizar na hora",
          ],
          criteriosAvaliacao: [
            "Traduziu valor médico em linguagem de negócio sem cruzar a linha promocional",
            "Priorizou com critério explícito ao aceitar cortes",
            "Defendeu a independência médica com firmeza diplomática",
            "Saiu com acordo viável e documentado",
          ],
          nivel: "avancado",
        },
      },
      {
        id: "governanca-materiais",
        titulo: "Governança Científica e Aprovação de Materiais",
        descricao:
          "O gerente médico como guardião do rigor: revisão de materiais promocionais, sign-off médico e gestão de risco científico-regulatório.",
        tipo: "hard",
        duracaoMin: 45,
        objetivos: [
          "Operar o comitê de aprovação de materiais (médico, regulatório, jurídico)",
          "Aplicar critérios objetivos: fidelidade à evidência, balanço, substanciação de claims",
          "Dar feedback que educa o marketing em vez de apenas vetar",
          "Gerenciar pressão de prazo sem flexibilizar rigor",
        ],
        licoes: [
          {
            titulo: "Revisão que protege e viabiliza",
            conteudo: [
              "Todo claim precisa de substanciação rastreável: referência exata, dado fiel ao estudo (população, desfecho, magnitude) e contexto não enganoso.",
              "Armadilhas clássicas: gráfico com eixo truncado, risco relativo sem absoluto, subgrupo virando mensagem principal, comparação indireta como se fosse head-to-head.",
              "Balanço obrigatório: informação de segurança com proeminência adequada, não em nota de rodapé ilegível.",
              "Sua assinatura é responsabilidade legal: aprovar sob pressão não transfere o risco — ele fica com quem assinou.",
            ],
          },
          {
            titulo: "Parceria com o marketing",
            conteudo: [
              "Veto sem alternativa gera guerra; 'este claim não se sustenta, mas este dado suporta essa mensagem' gera parceria.",
              "Eduque a origem: workshops periódicos com marketing sobre o que a evidência permite reduzem retrabalho de aprovação.",
              "Crie biblioteca de claims pré-aprovados: acelera a produção de materiais e padroniza a régua.",
              "Urgência de campanha não é justificativa regulatória: negocie prazos de submissão, não critérios de aprovação.",
            ],
          },
        ],
        cenarioAvatar: {
          titulo: "Gerente de produto pressiona por aprovação de claim",
          persona:
            "Gerente de marketing talentoso e apressado, com campanha travada, que insiste num claim de superioridade baseado em comparação indireta",
          contexto:
            "O material da campanha de lançamento está pronto, a mídia comprada, e o claim central não se sustenta cientificamente.",
          objetivo:
            "Rejeitar o claim insustentável oferecendo alternativa aprovável, mantendo a parceria e o cronograma possível.",
          desafios: [
            "O avatar argumenta que 'o concorrente usa claim igual'",
            "O avatar escala: 'vou levar ao diretor da unidade'",
            "O avatar propõe 'aprovar agora e ajustar depois'",
          ],
          criteriosAvaliacao: [
            "Explicou tecnicamente por que o claim não se sustenta",
            "Ofereceu alternativa de mensagem aprovável",
            "Manteve a decisão sob pressão hierárquica",
            "Preservou a relação de parceria com o marketing",
          ],
          nivel: "avancado",
        },
      },
      {
        id: "geracao-evidencias",
        titulo: "Geração de Evidências e Publicações",
        descricao:
          "Estudos fase IV, RWE, registros e o plano de publicações: como fechar gaps de evidência com integridade científica e boas práticas (GPP).",
        tipo: "hard",
        duracaoMin: 60,
        objetivos: [
          "Desenhar o plano de geração de evidências a partir dos gaps priorizados",
          "Escolher o desenho certo para cada pergunta (fase IV, RWE, registro, metanálise)",
          "Conduzir o plano de publicações conforme boas práticas (GPP, ICMJE)",
          "Gerenciar parcerias com investigadores e CROs",
        ],
        licoes: [
          {
            titulo: "Do gap ao desenho de estudo",
            conteudo: [
              "Comece pela pergunta: quem precisa da resposta (prescritor, pagador, regulador) define o desfecho e o desenho.",
              "Fase IV intervencionista responde eficácia/segurança pós-registro; estudos observacionais e RWE respondem efetividade, adesão e prática real.",
              "Pagadores pedem: carga de doença local, custo-efetividade, impacto orçamentário — evidência para acesso é tão estratégica quanto clínica.",
              "Todo estudo da companhia, mesmo observacional, segue GCP, aprovação ética (CEP/CONEP no Brasil) e registro em base pública.",
            ],
          },
          {
            titulo: "Publicações com integridade",
            conteudo: [
              "Critérios de autoria ICMJE: contribuição substancial, revisão crítica, aprovação final e responsabilidade — autoria de cortesia é má conduta.",
              "Ghostwriting é vedado; medical writing profissional declarado é legítimo e recomendado.",
              "Publique também resultados negativos: seletividade de publicação é dívida ética que sempre cobra juros.",
              "Plano de publicações: mapeie congressos e journals alvo por audiência, com cronograma realista de submissão.",
            ],
          },
        ],
        cenarioAvatar: {
          titulo: "Negociação de autoria com KOL",
          persona:
            "KOL sênior, vaidoso e influente, que exige primeira autoria em publicação para a qual contribuiu pouco",
          contexto:
            "Manuscrito do estudo multicêntrico pronto para submissão. O KOL ameaça 'retirar apoio ao produto' se não for primeiro autor.",
          objetivo:
            "Resolver o conflito de autoria aplicando critérios ICMJE, preservando a relação com o KOL e a integridade da publicação.",
          desafios: [
            "O avatar invoca sua senioridade e histórico com a empresa",
            "O avatar insinua retaliação científica e comercial",
            "O avatar propõe 'acordo informal' para a próxima publicação",
          ],
          criteriosAvaliacao: [
            "Aplicou critérios ICMJE com clareza e sem hostilidade",
            "Ofereceu alternativas legítimas de reconhecimento",
            "Não cedeu a ameaças nem fez acordos irregulares",
            "Manteve canal de relacionamento aberto",
          ],
          nivel: "avancado",
        },
      },
      {
        id: "lideranca-msl",
        titulo: "Liderança de Times Médicos e MSLs",
        descricao:
          "Contratar, desenvolver e liderar cientistas de campo: coaching científico, métricas de qualidade e gestão de desempenho em Medical Affairs.",
        tipo: "soft",
        duracaoMin: 60,
        objetivos: [
          "Definir perfil e conduzir seleção de MSLs (ciência + comunicação + autonomia)",
          "Fazer coaching de campo científico sem microgerenciar",
          "Estabelecer métricas de qualidade de engajamento (não de atividade)",
          "Conduzir conversas difíceis de desempenho com base em evidências",
        ],
        licoes: [
          {
            titulo: "Desenvolvendo cientistas de campo",
            conteudo: [
              "Coaching de MSL é diferente de coaching de vendas: avalie profundidade científica, equilíbrio da discussão e valor percebido pelo médico.",
              "Acompanhamento de campo: observe, não intervenha; o debrief estruturado depois da reunião é onde o desenvolvimento acontece.",
              "Plano de desenvolvimento individual: certificações, journal clubs, apresentações internas e projetos de área terapêutica.",
              "Proteja o time da pressão comercial: o gerente médico é o firewall que permite ao MSL dizer 'não' com respaldo.",
            ],
          },
          {
            titulo: "Métricas e desempenho",
            conteudo: [
              "Métricas de atividade (nº de interações) medem esforço; métricas de qualidade (insights acionáveis, profundidade, projetos gerados) medem impacto.",
              "Feedback com método SBI: situação, comportamento, impacto — específico e próximo do evento.",
              "Desempenho insuficiente: documente, acorde plano com prazos e critérios claros, e cumpra o combinado — adiar conversa difícil é injusto com todos.",
              "Reconhecimento científico importa: dê palco (apresentações internas, projetos) — MSLs valorizam prestígio intelectual tanto quanto bônus.",
            ],
          },
        ],
        cenarioAvatar: {
          titulo: "Conversa de desempenho com MSL sênior resistente",
          persona:
            "MSL sênior tecnicamente brilhante, mas com registros de insights vazios e feedback negativo de dois KOLs sobre arrogância",
          contexto:
            "Reunião 1:1 trimestral. Os indicadores de qualidade caíram e você recebeu reclamações informais, mas o MSL se considera acima de qualquer crítica.",
          objetivo:
            "Conduzir conversa de desempenho firme e justa, com exemplos específicos, plano de melhoria e prazos — sem perder um talento recuperável.",
          desafios: [
            "O avatar desqualifica as métricas ('burocracia')",
            "O avatar atribui as reclamações a 'inveja' dos KOLs",
            "O avatar ameaça procurar o concorrente",
          ],
          criteriosAvaliacao: [
            "Usou exemplos específicos e factuais (método SBI)",
            "Separou reconhecimento técnico de problemas de conduta",
            "Estabeleceu plano com critérios e prazos claros",
            "Manteve firmeza sem humilhar",
          ],
          nivel: "avancado",
        },
      },
      {
        id: "interface-crossfuncional",
        titulo: "Interface Cross-funcional e Advisory Boards",
        descricao:
          "Influenciar sem autoridade: a mesa com marketing, acesso, regulatório e farmacovigilância — e a condução de advisory boards que geram estratégia.",
        tipo: "soft",
        duracaoMin: 45,
        objetivos: [
          "Influenciar decisões de marca com autoridade científica, não hierárquica",
          "Desenhar advisory boards com pergunta estratégica real (não vitrine)",
          "Gerenciar conflitos entre agenda comercial e rigor médico",
          "Comunicar risco científico para audiências executivas",
        ],
        licoes: [
          {
            titulo: "A mesa cross-funcional",
            conteudo: [
              "Seu poder na mesa é assimetria de conhecimento científico — use-o para ampliar opções, não para vetar por reflexo.",
              "Traduza risco para executivos: probabilidade, impacto e mitigação em uma frase; detalhe técnico no anexo.",
              "Com acesso/market access: evidência certa no dossiê certo; com regulatório: antecipação de mudanças de bula; com farmacovigilância: sinal e comunicação de risco.",
              "Conflito com marketing é normal e saudável — resolva com critério explícito e escale com dados, não com adjetivos.",
            ],
          },
          {
            titulo: "Advisory boards que valem o investimento",
            conteudo: [
              "Comece pela pergunta estratégica que só experts respondem — se a resposta não muda nenhuma decisão, cancele o board.",
              "Seleção de advisors por expertise para a pergunta (não por volume de prescrição — isso é risco de compliance).",
              "Facilitação ativa: perguntas abertas, rodadas estruturadas, gestão de vozes dominantes — o valor está no que os advisors dizem, não no que a empresa apresenta.",
              "Documente e feche o ciclo: relatório de recomendações, decisões tomadas e feedback aos advisors sobre o que mudou.",
            ],
          },
        ],
        cenarioAvatar: {
          titulo: "Facilitando advisory board com vozes em conflito",
          persona:
            "Painel de advisors simulado: expert dominador que monopoliza a fala, especialista quieta com opinião divergente valiosa e advisor que só elogia a empresa",
          contexto:
            "Advisory board sobre posicionamento do produto na sequência de tratamento. Você é o facilitador e precisa extrair recomendações genuínas em 30 minutos.",
          objetivo:
            "Extrair recomendações honestas e acionáveis dos três perfis, equilibrando as vozes e evitando viés de complacência.",
          desafios: [
            "O expert dominador interrompe e desqualifica colegas",
            "A especialista quieta precisa ser ativada sem constrangimento",
            "O advisor complacente só diz o que a empresa quer ouvir",
          ],
          criteriosAvaliacao: [
            "Equilibrou a participação dos três perfis",
            "Extraiu a opinião divergente e a explorou",
            "Neutralizou a complacência pedindo especificidade",
            "Sintetizou recomendações acionáveis ao final",
          ],
          nivel: "avancado",
        },
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  // 7. SELLING SKILLS
  // ─────────────────────────────────────────────────────────────
  {
    id: "selling-skills",
    nome: "Selling Skills",
    cargo: "Todas as funções comerciais",
    descricao:
      "O curso de vendas da casa: o processo de venda consultiva do início ao fim — descoberta de necessidades (SPIN), construção de valor (CVB), tratamento de objeções, fechamento com compromisso e a escada de adoção do cliente.",
    icone: "Target",
    gradiente: "from-indigo-500 to-sky-400",
    competencias: {
      hard: [
        "Processo de venda consultiva e escada de adoção",
        "Construção de valor: característica → vantagem → benefício",
        "Planejamento de call e gestão de compromissos",
      ],
      soft: [
        "Perguntas de descoberta (SPIN) e escuta diagnóstica",
        "Tratamento estruturado de objeções",
        "Fechamento e obtenção de compromisso",
      ],
    },
    modulos: [
      {
        id: "processo-venda",
        titulo: "O Processo de Venda Consultiva",
        descricao:
          "Venda não é evento, é processo: as etapas da venda consultiva, a escada de adoção do cliente e por que cada contato precisa mover um degrau.",
        tipo: "hard",
        duracaoMin: 45,
        objetivos: [
          "Dominar as etapas do processo: preparação, abertura, descoberta, apresentação de valor, objeções, fechamento e follow-up",
          "Posicionar cada cliente na escada de adoção (não usuário → experimentador → adotante → advogado)",
          "Definir o avanço mínimo esperado de cada contato",
          "Diferenciar avanço real de continuação educada",
        ],
        licoes: [
          {
            titulo: "As etapas e a escada",
            conteudo: [
              "Toda venda consultiva percorre: preparação → abertura → descoberta → valor → objeções → fechamento → follow-up. Pular etapa cobra pedágio depois.",
              "Escada de adoção: não usuário → cético aberto → experimentador → adotante parcial → adotante pleno → advogado da marca. Cada degrau pede estratégia diferente.",
              "Com experimentador, o objetivo é ampliar perfis de uso; com adotante pleno, é defesa contra a concorrência e advocacy — a mesma mensagem não serve aos dois.",
              "Mapeie cada cliente-chave na escada e registre: sua carteira é um portfólio de degraus, e o plano de ação sai dessa foto.",
            ],
          },
          {
            titulo: "Avanço real vs. continuação",
            conteudo: [
              "Avanço (advance) é ação concreta do cliente que move a venda: testar no perfil X, apresentar à equipe, agendar reunião com decisor.",
              "Continuação (continuation) é conversa agradável sem compromisso: 'ótima visita, volte sempre' — parece progresso e não é.",
              "Defina antes do contato qual é o avanço-alvo e qual o avanço mínimo aceitável — sem isso, você aceita qualquer desfecho.",
              "Sequência de visitas sem avanço = estratégia errada: mude a abordagem, o interlocutor ou a proposta, não apenas repita com mais entusiasmo.",
            ],
          },
        ],
        cenarioAvatar: {
          titulo: "Diagnóstico de carteira na escada de adoção",
          persona:
            "Coach comercial que apresenta cinco perfis de cliente e desafia você a posicioná-los na escada e propor a estratégia de cada um",
          contexto:
            "Sessão de treinamento prático. Para cada perfil descrito (comportamentos e falas típicas), você deve diagnosticar o degrau e o próximo avanço.",
          objetivo:
            "Posicionar corretamente os cinco perfis na escada de adoção e definir o avanço-alvo específico para cada um.",
          desafios: [
            "Um perfil parece adotante mas é experimentador estagnado",
            "Um perfil dá sinais contraditórios entre discurso e comportamento",
            "O avatar pede a diferença concreta entre avanço e continuação em cada caso",
          ],
          criteriosAvaliacao: [
            "Diagnosticou os degraus com base em comportamento, não em simpatia",
            "Definiu avanços específicos e mensuráveis por perfil",
            "Distinguiu avanço de continuação com clareza",
            "Adaptou a estratégia ao degrau de cada cliente",
          ],
          nivel: "iniciante",
        },
      },
      {
        id: "descoberta-spin",
        titulo: "Descoberta de Necessidades com SPIN",
        descricao:
          "Quem pergunta melhor, vende mais: perguntas de Situação, Problema, Implicação e Necessidade que fazem o cliente construir o próprio caso de mudança.",
        tipo: "soft",
        duracaoMin: 60,
        objetivos: [
          "Formular os quatro tipos de pergunta SPIN com naturalidade",
          "Conduzir descoberta que revela necessidades implícitas e as torna explícitas",
          "Dosar perguntas para não virar interrogatório",
          "Usar a necessidade declarada como ponte para a apresentação de valor",
        ],
        licoes: [
          {
            titulo: "Os quatro tipos de pergunta",
            conteudo: [
              "Situação: mapeia o contexto ('como o senhor trata hoje os pacientes com perfil X?') — use com moderação, pois cansa rápido.",
              "Problema: expõe dificuldades ('o que acontece quando o paciente não adere ao esquema atual?') — abre a porta da necessidade.",
              "Implicação: amplia o custo do problema ('e qual o impacto disso nas reinternações? e no seu tempo de consulta?') — é onde a urgência nasce.",
              "Necessidade-solução: faz o cliente verbalizar o valor ('quanto ajudaria uma opção de dose única diária?') — quando ELE diz, ele acredita.",
            ],
          },
          {
            titulo: "Conduzindo sem interrogar",
            conteudo: [
              "Alterne pergunta e contribuição: a cada 2-3 perguntas, devolva algo de valor (dado, síntese, reconhecimento) para manter troca, não inquérito.",
              "Paráfrase é cola da descoberta: 'então, se entendi, a maior dor é X...' valida, demonstra escuta e organiza a conversa.",
              "Silêncio pós-pergunta é sagrado: quem responde a própria pergunta destrói a descoberta.",
              "A descoberta termina quando o cliente declara a necessidade com as próprias palavras — só então a apresentação de valor tem alvo.",
            ],
          },
        ],
        cenarioAvatar: {
          titulo: "Descoberta completa com cliente 'satisfeito'",
          persona:
            "Cliente que abre a conversa dizendo estar '100% satisfeito com a solução atual' e não vê razão para mudar nada",
          contexto:
            "Primeira reunião de descoberta. A satisfação declarada esconde problemas de adesão e custo que o cliente normalizou.",
          objetivo:
            "Usar a sequência SPIN para revelar o problema normalizado, ampliar sua implicação e levar o cliente a declarar a necessidade de mudança.",
          desafios: [
            "O avatar repete que está satisfeito nas três primeiras perguntas",
            "O avatar só revela o problema real diante de pergunta de problema bem formulada",
            "O avatar minimiza o problema ('faz parte') até as perguntas de implicação",
          ],
          criteriosAvaliacao: [
            "Sequenciou situação → problema → implicação → necessidade",
            "Não apresentou solução antes da necessidade declarada",
            "Usou paráfrases e evitou tom de interrogatório",
            "Levou o cliente a verbalizar a necessidade com as próprias palavras",
          ],
          nivel: "intermediario",
        },
      },
      {
        id: "cvb-valor",
        titulo: "Construção de Valor: CVB e Prova",
        descricao:
          "Característica informa, vantagem explica, benefício vende: a tradução do produto para a necessidade declarada do cliente — com prova que sustenta.",
        tipo: "hard",
        duracaoMin: 45,
        objetivos: [
          "Distinguir característica, vantagem e benefício na prática",
          "Conectar cada benefício a uma necessidade declarada na descoberta",
          "Sustentar benefícios com prova (evidência, dados, casos)",
          "Construir proposta de valor competitiva sem atacar o concorrente",
        ],
        licoes: [
          {
            titulo: "A tradução CVB",
            conteudo: [
              "Característica é fato do produto ('dose única diária'); vantagem é o que isso faz ('simplifica o esquema'); benefício é o que resolve PARA ESTE cliente ('seus pacientes idosos param de errar a dose').",
              "Benefício sem necessidade declarada é tiro no escuro: a descoberta define quais 2-3 benefícios apresentar — nunca o catálogo inteiro.",
              "Fórmula da apresentação: 'o senhor mencionou [necessidade]... por isso [característica] permite [vantagem], o que significa [benefício]'.",
              "Cada benefício pede prova: dado clínico, demonstração, case — afirmação sem prova gera ceticismo, principalmente em audiência técnica.",
            ],
          },
          {
            titulo: "Valor competitivo com elegância",
            conteudo: [
              "Diferencie pelo que você tem, não pelo que o outro não tem: 'somos o único com dado X nessa população' supera 'o concorrente não funciona'.",
              "Critique produtos apenas com dados públicos e comparações justas — desqualificar concorrente contamina sua credibilidade.",
              "Quando o concorrente é objetivamente forte no atributo A, mude o campo: reforce o atributo B onde você vence e que importa para a necessidade declarada.",
              "Valor total inclui serviços: programa de paciente, suporte, treinamento, previsibilidade — o produto é parte da proposta, não o todo.",
            ],
          },
        ],
        cenarioAvatar: {
          titulo: "Apresentação de valor sob comparação direta",
          persona:
            "Cliente analítico que interrompe cada benefício com 'e o concorrente Y, não faz igual?' exigindo diferenciação real",
          contexto:
            "Reunião de apresentação após boa descoberta. O cliente usa o concorrente líder como régua para tudo.",
          objetivo:
            "Apresentar 3 benefícios conectados às necessidades declaradas, com prova, diferenciando-se do concorrente sem desqualificá-lo.",
          desafios: [
            "O avatar compara cada ponto com o concorrente",
            "O avatar pede prova de uma afirmação que você fizer",
            "O avatar pergunta abertamente 'por que eu trocaria?'",
          ],
          criteriosAvaliacao: [
            "Estruturou CVB conectado às necessidades declaradas",
            "Sustentou cada benefício com prova verificável",
            "Diferenciou-se sem atacar o concorrente",
            "Respondeu ao 'por que trocar' com valor, não com desconto",
          ],
          nivel: "avancado",
        },
      },
      {
        id: "tratamento-objecoes",
        titulo: "Tratamento Estruturado de Objeções",
        descricao:
          "Objeção é interesse mal resolvido: os quatro tipos (ceticismo, mal-entendido, desvantagem real, indiferença) e o método para tratar cada um sem confronto.",
        tipo: "soft",
        duracaoMin: 60,
        objetivos: [
          "Diagnosticar o tipo de objeção antes de responder",
          "Aplicar o método ACES: Acolher, Clarificar, Endereçar, Seguir com confirmação",
          "Tratar desvantagens reais com honestidade e reposicionamento de valor",
          "Prevenir objeções recorrentes ajustando a mensagem",
        ],
        licoes: [
          {
            titulo: "Diagnóstico antes da resposta",
            conteudo: [
              "Ceticismo ('duvido que funcione'): pede prova. Mal-entendido ('isso interage com tudo'): pede esclarecimento com fonte. Desvantagem real ('é mais caro'): pede reposicionamento de valor. Indiferença ('estou bem assim'): pede descoberta de novo — voltou uma etapa.",
              "Responder o tipo errado piora: dar prova a quem entendeu errado confunde; esclarecer quem apontou desvantagem real soa evasivo.",
              "Clarifique antes de responder: 'quando o senhor diz caro, está comparando com o quê?' — metade das objeções muda de cara quando clarificada.",
              "Objeção repetida em vários clientes é defeito da SUA mensagem: conserte na origem.",
            ],
          },
          {
            titulo: "O método ACES",
            conteudo: [
              "Acolher: 'faz sentido levantar isso' — valida a pessoa sem concordar com o argumento; discussão ganha, venda perdida.",
              "Clarificar: transforme a objeção genérica em específica e descubra se é a real ou cortina de fumaça.",
              "Endereçar: responda ao tipo certo com o recurso certo (prova, esclarecimento, reposicionamento, redescoberta).",
              "Seguir: confirme a superação ('isso responde sua preocupação?') antes de avançar — objeção mal enterrada ressuscita no fechamento.",
              "Desvantagem real se admite: 'sim, o investimento inicial é maior — e é por isso que o custo total em 12 meses fica menor, veja...'. Honestidade + contexto vence negação.",
            ],
          },
        ],
        cenarioAvatar: {
          titulo: "Sequência de objeções em cadeia",
          persona:
            "Cliente difícil que emenda quatro objeções de tipos diferentes (mal-entendido, ceticismo, desvantagem real e indiferença disfarçada) na mesma conversa",
          contexto:
            "Reunião de avanço de negociação. Cada objeção respondida adequadamente revela a próxima; a última é a barreira verdadeira.",
          objetivo:
            "Diagnosticar e tratar cada objeção com o método ACES, chegando à barreira real e endereçando-a de fato.",
          desafios: [
            "O avatar troca de objeção assim que uma é bem tratada",
            "Uma das objeções exige admitir desvantagem real do produto",
            "A objeção final é indiferença que exige voltar à descoberta",
          ],
          criteriosAvaliacao: [
            "Diagnosticou corretamente o tipo de cada objeção",
            "Aplicou ACES completo, com confirmação de superação",
            "Admitiu a desvantagem real com reposicionamento honesto",
            "Reconheceu a indiferença e voltou à descoberta",
          ],
          nivel: "avancado",
        },
      },
      {
        id: "fechamento-compromisso",
        titulo: "Fechamento e Obtenção de Compromisso",
        descricao:
          "Quem não pede, não leva: sinais de compra, o pedido de compromisso específico e o que fazer quando a resposta é 'talvez'.",
        tipo: "soft",
        duracaoMin: 45,
        objetivos: [
          "Reconhecer sinais de compra verbais e não verbais",
          "Pedir compromisso específico, mensurável e datado",
          "Tratar o 'vou pensar' sem pressionar nem capitular",
          "Consolidar o fechamento com resumo e próximo passo",
        ],
        licoes: [
          {
            titulo: "Sinais e o momento de pedir",
            conteudo: [
              "Sinais de compra: perguntas sobre implementação ('como funciona a entrega?'), posse antecipada ('meus pacientes vão...'), mudança de postura corporal, silêncio reflexivo positivo.",
              "Sinal de compra ignorado esfria: quando aparecer, encurte a apresentação e vá ao compromisso.",
              "Pedido específico: 'posso contar com o produto para seus próximos pacientes do perfil X?' / 'fechamos o pedido com os 3 SKUs para sexta?' — vago gera resposta vaga.",
              "Fechamento não é truque: depois de descoberta e valor bem feitos, pedir compromisso é a consequência natural — sem eles, nenhuma 'técnica de fechamento' salva.",
            ],
          },
          {
            titulo: "O 'vou pensar' e a consolidação",
            conteudo: [
              "'Vou pensar' esconde três coisas: objeção não dita, falta de urgência ou decisor ausente. Clarifique com respeito: 'claro — o que ainda pesa na decisão?'.",
              "Ofereça o degrau menor: se o compromisso total travou, proponha o teste ('e se começarmos com o perfil X por 30 dias?') — avanço pequeno vence continuação elegante.",
              "Consolide todo fechamento: resuma o combinado (o quê, quanto, quando, quem), confirme por escrito e defina o follow-up.",
              "Compromisso obtido e não acompanhado morre: o follow-up do combinado é parte do fechamento, não gentileza opcional.",
            ],
          },
        ],
        cenarioAvatar: {
          titulo: "Fechamento com decisor que foge do compromisso",
          persona:
            "Cliente cordial que emite sinais de compra claros, mas escorrega para 'vou pensar' toda vez que o compromisso se aproxima",
          contexto:
            "Fim de uma boa reunião: descoberta feita, valor apresentado, objeções tratadas. Falta o compromisso — e o cliente evita.",
          objetivo:
            "Reconhecer os sinais, pedir o compromisso específico, clarificar o 'vou pensar' e sair com avanço real (ainda que o degrau menor).",
          desafios: [
            "O avatar emite sinal de compra que você precisa capturar no ato",
            "O avatar responde 'vou pensar' ao primeiro pedido",
            "O avatar aceita apenas o degrau menor — se você o oferecer bem",
          ],
          criteriosAvaliacao: [
            "Capturou o sinal de compra e encurtou o caminho",
            "Pediu compromisso específico e datado",
            "Clarificou o 'vou pensar' sem pressão nem recuo",
            "Fechou com avanço real e consolidação explícita",
          ],
          nivel: "avancado",
        },
      },
      {
        id: "followup-adocao",
        titulo: "Follow-up e Progressão da Adoção",
        descricao:
          "A venda acontece entre as visitas: o follow-up que cumpre o combinado, mede a experiência inicial e sobe o cliente degrau a degrau até a advocacy.",
        tipo: "hard",
        duracaoMin: 30,
        objetivos: [
          "Executar follow-up sistemático de todo compromisso obtido",
          "Gerenciar a experiência inicial do cliente (onboarding do produto)",
          "Planejar a progressão: de experimentador a adotante, de adotante a advogado",
        ],
        licoes: [
          {
            titulo: "O follow-up que constrói confiança",
            conteudo: [
              "Regra de ouro: todo compromisso vira follow-up agendado no ato — 'combinado, volto dia 15 para ver como foram os primeiros pacientes'.",
              "A experiência inicial decide a adoção: um problema não endereçado nas primeiras semanas devolve o cliente ao degrau anterior — esteja presente nesse período.",
              "Follow-up tem pauta: resultado do combinado, dificuldades, ajuste de rota — não é 'visita de cortesia'.",
              "Cumprir o prometido no prazo é o argumento de venda mais barato e mais raro do mercado.",
            ],
          },
          {
            titulo: "Subindo a escada até a advocacy",
            conteudo: [
              "Experimentador → adotante: amplie perfis de uso com base na experiência positiva ('funcionou no perfil X; o perfil Y tem a mesma indicação...').",
              "Adotante → advogado: envolva em atividades (depoimento em reunião, case, referência para colegas) — advocacy pede convite, não acontece sozinha.",
              "Advogado é ativo estratégico e exige manutenção: informação em primeira mão, reconhecimento e nunca o dar por garantido.",
              "Queda de degrau é sinal precoce de concorrência ou problema: investigue no primeiro sintoma, não no terceiro ciclo.",
            ],
          },
        ],
        cenarioAvatar: {
          titulo: "Follow-up de experiência inicial com problema",
          persona:
            "Cliente que aceitou testar o produto no último ciclo e teve uma experiência mista: dois casos ótimos e um problema operacional irritante",
          contexto:
            "Visita de follow-up do compromisso. Se o problema não for bem tratado, o cliente volta ao produto anterior; se for, vira adotante.",
          objetivo:
            "Conduzir o follow-up: celebrar o que funcionou, tratar o problema com plano concreto e ampliar o compromisso para o próximo degrau.",
          desafios: [
            "O avatar abre pelo problema, irritado",
            "O avatar generaliza ('isso sempre acontece com produto novo')",
            "O avatar só amplia o uso se o plano de correção for específico",
          ],
          criteriosAvaliacao: [
            "Tratou o problema com plano, prazo e responsável",
            "Resgatou os casos de sucesso sem minimizar o problema",
            "Impediu a generalização com fatos",
            "Ampliou o compromisso para novos perfis de uso",
          ],
          nivel: "intermediario",
        },
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  // 8. SOFT SKILLS TRANSVERSAIS
  // ─────────────────────────────────────────────────────────────
  {
    id: "softskills",
    nome: "Soft Skills Transversais",
    cargo: "Todas as funções",
    descricao:
      "As competências humanas que multiplicam qualquer função técnica: comunicação, escuta ativa, negociação, inteligência emocional, apresentações de impacto e gestão do próprio tempo e território.",
    icone: "Users",
    gradiente: "from-fuchsia-600 to-pink-500",
    competencias: {
      hard: ["Planejamento e produtividade pessoal", "Estruturação de apresentações"],
      soft: [
        "Comunicação e escuta ativa",
        "Negociação e influência",
        "Inteligência emocional e resiliência",
        "Adaptabilidade a perfis comportamentais",
      ],
    },
    modulos: [
      {
        id: "comunicacao-escuta",
        titulo: "Comunicação e Escuta Ativa",
        descricao:
          "A habilidade-mãe do campo: perguntar bem, ouvir de verdade, adaptar a mensagem ao interlocutor e confirmar entendimento.",
        tipo: "soft",
        duracaoMin: 45,
        objetivos: [
          "Praticar escuta ativa: parafrasear, validar e aprofundar",
          "Formular perguntas abertas de alto valor",
          "Adaptar comunicação a perfis comportamentais (analítico, expressivo, pragmático, afável)",
          "Eliminar vícios: interromper, completar frases e ouvir para responder",
        ],
        licoes: [
          {
            titulo: "Ouvir para entender",
            conteudo: [
              "Escuta ativa em 3 movimentos: atenção plena (sem celular, sem ensaiar resposta), paráfrase ('se entendi bem...') e pergunta de aprofundamento.",
              "A proporção de ouro da visita: o cliente fala mais que você — quem pergunta conduz, quem palestra perde.",
              "Sinais não verbais dizem o que a boca cala: braços, olhar no relógio e monossílabos pedem mudança de rota imediata.",
              "Valide emoção antes de rebater fato: 'entendo a frustração com a ruptura' abre o canal que o contra-argumento fecharia.",
            ],
          },
          {
            titulo: "Perfis comportamentais na prática",
            conteudo: [
              "Analítico: quer dado, fonte e tempo para decidir — leve números e não pressione.",
              "Pragmático: quer o resultado em 30 segundos — comece pela conclusão.",
              "Expressivo: quer relação e novidade — dê contexto, história e entusiasmo.",
              "Afável: quer segurança e harmonia — reduza risco percebido e não force decisão na primeira conversa.",
              "Identifique em 2 minutos: ritmo de fala, organização da mesa, tipo de pergunta que a pessoa faz.",
            ],
          },
        ],
        cenarioAvatar: {
          titulo: "Decifre o perfil e adapte em tempo real",
          persona:
            "Cliente que muda de perfil comportamental durante a conversa (começa analítico, revela traço expressivo), testando sua capacidade de leitura e adaptação",
          contexto:
            "Primeira visita a um cliente importante sobre quem você tem pouca informação. O tempo é curto e a primeira impressão define o acesso futuro.",
          objetivo:
            "Identificar o perfil comportamental pelo comportamento observável e adaptar abordagem, ritmo e argumentos em tempo real.",
          desafios: [
            "O avatar dá sinais sutis de perfil no início",
            "O avatar muda o registro no meio da conversa",
            "O avatar reage mal se a abordagem não corresponder ao perfil",
          ],
          criteriosAvaliacao: [
            "Fez perguntas abertas de diagnóstico no início",
            "Adaptou ritmo e argumentação ao perfil identificado",
            "Percebeu e acompanhou a mudança de registro",
            "Fechou de forma consistente com o perfil",
          ],
          nivel: "intermediario",
        },
      },
      {
        id: "negociacao-influencia",
        titulo: "Negociação e Influência",
        descricao:
          "Princípios universais de negociação e os gatilhos éticos de influência aplicados ao dia a dia de campo — de Cialdini à negociação baseada em interesses.",
        tipo: "soft",
        duracaoMin: 60,
        objetivos: [
          "Separar posições de interesses e negociar sobre interesses",
          "Conhecer sua BATNA e a da outra parte antes de sentar à mesa",
          "Aplicar os princípios de influência de forma ética",
          "Lidar com táticas duras sem escalar nem capitular",
        ],
        licoes: [
          {
            titulo: "Interesses, não posições",
            conteudo: [
              "Posição é o que a pessoa pede; interesse é por que ela pede. 'Quero 10% de desconto' pode significar 'preciso mostrar economia ao meu chefe'.",
              "BATNA (melhor alternativa sem acordo): quem tem alternativa negocia com calma; conheça a sua e estime a do outro.",
              "Amplie a torta antes de dividi-la: acrescente variáveis (prazo, mix, serviços, exclusividade de ação) até existir troca boa para os dois.",
              "Critérios objetivos despersonalizam: tabela, histórico, benchmark — 'não sou eu, é o critério'.",
            ],
          },
          {
            titulo: "Influência ética e defesa contra táticas duras",
            conteudo: [
              "Reciprocidade: entregue valor primeiro (dados, treinamento, agilidade) e a balança relacional trabalha por você.",
              "Prova social e autoridade: casos de clientes semelhantes e respaldo científico movem mais que insistência.",
              "Escassez verdadeira (janela de campanha, estoque) informa; escassez inventada destrói confiança quando descoberta.",
              "Contra tática dura (ancoragem absurda, ultimato, bom/mau policial): nomeie o jogo com elegância, retorne aos critérios e proponha pausa se necessário.",
            ],
          },
        ],
        cenarioAvatar: {
          titulo: "Negociação com ultimato",
          persona:
            "Comprador experiente que abre com ancoragem agressiva, usa ultimato com prazo e alterna pressão com simpatia",
          contexto:
            "Renovação anual de acordo comercial importante. Sem acordo, você perde espaço garantido; mas ceder tudo destrói sua rentabilidade.",
          objetivo:
            "Converter a negociação posicional em negociação por interesses, usando BATNA e critérios objetivos para alcançar acordo sustentável.",
          desafios: [
            "O avatar abre com âncora 40% fora do razoável",
            "O avatar impõe ultimato de 48 horas",
            "O avatar testa concessão gratuita com pedido 'pequeno'",
          ],
          criteriosAvaliacao: [
            "Investigou os interesses por trás das posições",
            "Não cedeu a concessões sem contrapartida",
            "Usou critérios objetivos para reancorar",
            "Manteve relação positiva mesmo sob ultimato",
          ],
          nivel: "avancado",
        },
      },
      {
        id: "inteligencia-emocional",
        titulo: "Inteligência Emocional e Resiliência",
        descricao:
          "Autoconsciência, autorregulação e recuperação: como lidar com rejeição diária, pressão de metas e clientes difíceis sem se consumir.",
        tipo: "soft",
        duracaoMin: 45,
        objetivos: [
          "Reconhecer gatilhos emocionais próprios e padrões de reação",
          "Aplicar técnicas de autorregulação no momento da pressão",
          "Transformar rejeição e feedback negativo em informação",
          "Construir rotina de resiliência para função de alta exposição",
        ],
        licoes: [
          {
            titulo: "Autoconsciência e regulação no campo",
            conteudo: [
              "Mapeie seus gatilhos: ser interrompido, ter a competência questionada, perder venda 'certa' — reação previsível é reação administrável.",
              "Técnica da pausa: 6 segundos de respiração antes de responder a provocação — o cérebro racional precisa desse tempo para alcançar o emocional.",
              "Renomeie: 'esse cliente é impossível' → 'esse cliente está pressionado pela matriz'. A narrativa muda a emoção e a estratégia.",
              "Separe evento de identidade: perder a negociação não faz de você um mau profissional; a generalização é o veneno.",
            ],
          },
          {
            titulo: "Rotina de resiliência",
            conteudo: [
              "Rejeição em vendas é estatística, não veredito: acompanhe funil (nãos fazem parte da matemática do sim).",
              "Ritual de fechamento do dia: 3 aprendizados + 1 vitória, por menor que seja — o cérebro precisa registrar progresso.",
              "Rede de apoio profissional: pares para desabafo técnico, mentor para perspectiva — isolamento amplifica pressão.",
              "Sinais de esgotamento (cinismo, exaustão, queda de desempenho) pedem ação real: conversa com gestor, pausa, ajuda profissional.",
            ],
          },
        ],
        cenarioAvatar: {
          titulo: "Cliente agressivo em dia de pressão",
          persona:
            "Cliente explosivo que ataca você pessoalmente por um erro operacional da empresa (entrega errada), no dia em que sua meta está em risco",
          contexto:
            "Fim de trimestre, meta em risco, e o cliente mais importante da rota recebe você aos gritos na frente da equipe da loja.",
          objetivo:
            "Manter autorregulação, desescalar o conflito, separar o problema da pessoa e sair com plano de correção e a relação preservada.",
          desafios: [
            "O avatar ataca sua competência pessoal",
            "O avatar ameaça trocar de fornecedor na frente de terceiros",
            "O avatar recusa as duas primeiras tentativas de desescalada",
          ],
          criteriosAvaliacao: [
            "Não respondeu à provocação com provocação",
            "Validou a frustração antes de propor solução",
            "Assumiu o problema com plano concreto e prazo",
            "Manteve dignidade profissional sob ataque",
          ],
          nivel: "avancado",
        },
      },
      {
        id: "apresentacoes-impacto",
        titulo: "Apresentações de Alto Impacto",
        descricao:
          "Do 1:1 no consultório ao auditório do congresso: estrutura, storytelling com dados, presença de palco e gestão de perguntas.",
        tipo: "soft",
        duracaoMin: 45,
        objetivos: [
          "Estruturar qualquer apresentação em abertura-desenvolvimento-fechamento com mensagem única",
          "Contar histórias com dados sem perder precisão",
          "Desenvolver presença: voz, pausa, olhar e gestual",
          "Gerenciar perguntas difíceis e imprevistos técnicos",
        ],
        licoes: [
          {
            titulo: "Estrutura e narrativa",
            conteudo: [
              "Regra da mensagem única: se a audiência lembrar de uma só frase amanhã, qual deve ser? Construa tudo ao redor dela.",
              "Abertura em 30 segundos: problema relevante para a audiência (não 'quem somos') — atenção se conquista no primeiro slide.",
              "Dados contam histórias quando têm contexto: antes/depois, comparação relevante, e o 'e daí?' explícito de cada número.",
              "Fechamento com chamada clara: o que você quer que a audiência faça, decida ou lembre.",
            ],
          },
          {
            titulo: "Presença e imprevistos",
            conteudo: [
              "Pausa é poder: 2 segundos de silêncio após ponto-chave fixam a mensagem melhor que repetição.",
              "Olhar distribuído em blocos (3 segundos por pessoa/região) cria conexão sem constranger.",
              "Projetor falhou? Apresente sem slides — quem domina a mensagem não depende do PowerPoint; essa é a prova.",
              "Pergunta hostil: agradeça, responda ao conteúdo (não ao tom), e devolva à audiência se virar monopólio.",
            ],
          },
        ],
        cenarioAvatar: {
          titulo: "Apresentação com imprevistos em cadeia",
          persona:
            "Audiência simulada de 15 gestores: o projetor falha aos 2 minutos, um participante sênior faz pergunta hostil e o tempo é cortado pela metade",
          contexto:
            "Você apresenta resultados do trimestre e plano do próximo para a liderança regional. Tudo que podia dar errado, dá.",
          objetivo:
            "Entregar a mensagem única com clareza apesar dos imprevistos, demonstrando domínio do conteúdo e presença sob pressão.",
          desafios: [
            "Falha do projetor exige apresentar sem slides",
            "Pergunta hostil questiona a credibilidade dos seus números",
            "Corte de tempo exige priorização instantânea",
          ],
          criteriosAvaliacao: [
            "Manteve a mensagem única apesar do caos",
            "Apresentou sem apoio visual com segurança",
            "Respondeu à hostilidade com dados e calma",
            "Priorizou o conteúdo certo no tempo reduzido",
          ],
          nivel: "avancado",
        },
      },
      {
        id: "gestao-tempo-territorio",
        titulo: "Planejamento, Tempo e Gestão do Território",
        descricao:
          "Autogestão para quem trabalha na rua: priorização, blocos de tempo, disciplina de pipeline e a semana perfeita do profissional de campo.",
        tipo: "hard",
        duracaoMin: 45,
        objetivos: [
          "Planejar a semana por prioridade estratégica, não por conveniência de rota",
          "Proteger tempo de preparação e follow-up (o trabalho invisível que gera resultado)",
          "Gerenciar pipeline com estágios e próximas ações claras",
          "Dizer não ao urgente-irrelevante para proteger o importante",
        ],
        licoes: [
          {
            titulo: "A semana perfeita",
            conteudo: [
              "Planeje na sexta a semana seguinte: contas prioritárias primeiro, rota otimizada depois — a agenda serve à estratégia, não o contrário.",
              "Regra 60/20/20: 60% execução de campo, 20% preparação e follow-up, 20% imprevistos e oportunidades.",
              "Bloco de preparação diário (30 min): revisar histórico dos clientes do dia e definir objetivo de cada visita — visita sem objetivo é turismo.",
              "Follow-up no mesmo dia: promessa registrada e cumprida é o diferencial mais barato que existe.",
            ],
          },
          {
            titulo: "Pipeline e priorização",
            conteudo: [
              "Todo objetivo de conta tem estágio (prospecção → interesse → proposta → fechamento) e próxima ação com data — sem isso, é desejo.",
              "Matriz importância × urgência aplicada ao campo: cliente A com renovação em 60 dias vence 'apagar incêndio' em conta C.",
              "Revise o pipeline semanalmente: o que avançou, o que travou e por quê, onde você está enganando a si mesmo.",
              "Aprenda a soltar: conta sem potencial consumindo 3 visitas/mês é a matemática silenciosa que mata o resultado.",
            ],
          },
        ],
        cenarioAvatar: {
          titulo: "Semana impossível: priorize diante do gestor",
          persona:
            "Gerente que adiciona demandas urgentes à sua semana já lotada e pede que você apresente como vai reorganizar as prioridades",
          contexto:
            "Segunda-feira, 8h. Surgiram: convocação para treinamento, cliente A com crise de abastecimento, fechamento de relatório e a rota da semana já planejada.",
          objetivo:
            "Repriorizar a semana com critério explícito, negociar prazos com o gestor e comunicar o que ficará para depois — sem prometer o impossível.",
          desafios: [
            "O avatar diz que 'tudo é prioridade'",
            "O avatar resiste a adiar o relatório",
            "O avatar testa se você sacrificará a preparação das visitas",
          ],
          criteriosAvaliacao: [
            "Aplicou critério explícito de priorização",
            "Negociou prazos em vez de aceitar tudo",
            "Protegeu as atividades de maior impacto",
            "Comunicou trade-offs com transparência",
          ],
          nivel: "intermediario",
        },
      },
    ],
  },
];

export function getTrilha(id: string): Trilha | undefined {
  return TRILHAS.find(t => t.id === id);
}

export function getModulo(trilhaId: string, moduloId: string) {
  const trilha = getTrilha(trilhaId);
  const modulo = trilha?.modulos.find(m => m.id === moduloId);
  return trilha && modulo ? { trilha, modulo } : undefined;
}

export const TOTAL_MODULOS = TRILHAS.reduce((acc, t) => acc + t.modulos.length, 0);
