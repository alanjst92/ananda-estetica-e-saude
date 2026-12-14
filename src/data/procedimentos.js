/**
 * ============================================================================
 * ANANDA ESTÉTICA E SAÚDE — CONFIGURAÇÃO CENTRALIZADA DE PROCEDIMENTOS E FOTOS
 * ============================================================================
 * Para substituir qualquer foto no futuro sem alterar o código do site,
 * basta trocar o arquivo correspondente dentro da pasta:
 *   public/images/procedimentos/
 * mantendo o mesmo nome (ou atualizando o campo `image` abaixo).
 */

window.ANANDA_CONFIG = {
  clinicName: "Ananda Estética e Saúde",
  whatsappNumber: "5548996230329",
  phoneDisplay: "(48) 99623-0329",
  instagramHandle: "@anandaesteticaesaude",
  instagramUrl: "https://www.instagram.com/anandaesteticaesaude/",
  facebookHandle: "@anandaesteticaesaude",
  facebookUrl: "https://www.facebook.com/anandaesteticaesaude/",
  address: "Avenida das Tipuanas, 531 - Sala 2 - Bairro Madri - Palhoça/SC",
  mapsDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Avenida+das+Tipuanas+531+Madri+Palhoca+SC",
  heroImages: {
    primary: "public/images/procedimentos/limpeza-de-pele.jpg",
    secondary: "public/images/procedimentos/massagem-relaxante-completa.jpg",
    tertiary: "public/images/procedimentos/revitalizacao-facial.jpg",
    consultation: "public/images/procedimentos/consulta-inicial.jpg",
  },
  consultation: {
    title: "Consulta Inicial Estética",
    price: "R$ 38,00",
    image: "public/images/procedimentos/consulta-inicial.jpg",
    description:
      "Avaliação individualizada da pele e do corpo para explicar os procedimentos, sanar todas as dúvidas e montar um orçamento preciso e personalizado para o seu objetivo.",
  },
};

window.ANANDA_CATEGORIES = [
  {
    id: "facial",
    label: "Estética Facial & Sobrancelhas",
    shortLabel: "Facial & Sobrancelhas",
    description:
      "Limpeza profunda, revitalização, peelings naturais, drenagem facial, cera egípcia e design harmonioso de sobrancelhas.",
    icon: "sparkles",
  },
  {
    id: "corporal",
    label: "Estética Corporal & Massagens",
    shortLabel: "Corporal & Massagens",
    description:
      "Massagens relaxantes e terapêuticas, modelagem corporal, tecnologias estéticas e planos para gordura localizada.",
    icon: "feather",
  },
  {
    id: "saude",
    label: "Saúde, Fototerapia & Drenagem",
    shortLabel: "Saúde & Drenagem",
    description:
      "Fototerapia Laser/LED, Terapia ILIB, linfoterapia avulsa ou em planos mensais e tratamento para lipedema e linfedema.",
    icon: "heartPulse",
  },
  {
    id: "pos-operatorio",
    label: "Pós-Cirúrgico, Pós-Parto & Domicílio",
    shortLabel: "Pós-Cirúrgico & Pós-Parto",
    description:
      "Protocolos especializados em pós-operatório corporal e facial, taping pós-parto e atendimento domiciliar.",
    icon: "shieldCheck",
  },
];

window.ANANDA_QUICK_FILTERS = [
  { label: "Acne & Manchas", query: "acne" },
  { label: "Drenagem", query: "drenagem" },
  { label: "Gordura Localizada", query: "gordura" },
  { label: "Pós-Parto", query: "pós-parto" },
  { label: "Dor & Relaxamento", query: "dor" },
  { label: "Pós-Cirúrgico", query: "pós-cirúrgico" },
  { label: "Sobrancelhas", query: "sobrancelhas" },
];

window.ANANDA_PROCEDURES = [
  // =========================================================================
  // 1. ESTÉTICA FACIAL & SOBRANCELHAS
  // =========================================================================
  {
    id: "limpeza-de-pele",
    category: "facial",
    icon: "sparkles",
    image: "public/images/procedimentos/limpeza-de-pele.jpg",
    imageAlt: "Procedimento de Limpeza de Pele profunda na Ananda Estética e Saúde",
    imagePosition: "center 35%",
    name: "Limpeza de Pele",
    subtitle: "Todos os tipos de pele",
    duration: "Aprox. 2 horas",
    shortDescription:
      "Higienização, esfoliação, extração de impurezas e hidratação em uma limpeza profunda para todos os tipos de pele.",
    description:
      "Higienização, esfoliação, extração de impurezas e hidratação. Indicada para todos os tipos de pele. Por ser uma limpeza mais profunda e cuidadosa, a duração do procedimento é de aproximadamente 2 horas.",
    highlights: [
      "Higienização e esfoliação preparatória",
      "Extração cuidadosa de impurezas e cravos",
      "Hidratação calmante e restauradora",
      "Indicada para todos os tipos de pele",
    ],
    options: [
      {
        label: "Sessão completa (~2h)",
        cash: "R$ 130,00",
        card: "R$ 135,00",
      },
    ],
    keywords: "limpeza pele cravos espinhas acne extração facial hidratação esfoliação impurezas rosto",
  },
  {
    id: "revitalizacao-facial",
    category: "facial",
    icon: "droplets",
    image: "public/images/procedimentos/revitalizacao-facial.jpg",
    imageAlt: "Procedimento de Revitalização Facial sem extração",
    imagePosition: "center 30%",
    name: "Revitalização Facial",
    subtitle: "Sem extração",
    shortDescription:
      "Higienização, esfoliação, revitalização e hidratação com eletroterapia para renovar, nutrir e equilibrar a pele.",
    description:
      "Higienização, esfoliação, revitalização e hidratação (sem extração). É utilizada eletroterapia ou acessórios de acordo com a necessidade da sua pele para revitalizar, hidratar e nutrir profundamente.",
    highlights: [
      "Renovação celular suave (sem extração)",
      "Estímulo natural de colágeno",
      "Equilíbrio de oleosidade e do pH da pele",
      "Eletroterapia personalizada conforme necessidade",
    ],
    options: [
      {
        label: "Sessão individual",
        cash: "R$ 100,00",
        card: "R$ 105,00",
      },
    ],
    keywords: "revitalização facial sem extração colágeno oleosidade ph eletroterapia nutrição hidratação rosto",
  },
  {
    id: "revitalizacao-vitamina-c",
    category: "facial",
    icon: "sun",
    image: "public/images/procedimentos/revitalizacao-vitamina-c.jpg",
    imageAlt: "Resultado de Revitalização Pele Nova com Vitamina C",
    imagePosition: "center center",
    featured: true,
    name: "Revitalização Pele Nova — Vitamina C",
    subtitle: "Vitamina C pura + Peeling químico",
    shortDescription:
      "Sessão à base de vitamina C pura e peeling químico com ação clareadora, uniformizadora, rejuvenescedora e anti-inflamatória.",
    description:
      "Sessão à base de vitamina C pura associada à utilização de peeling químico. Excelente protocolo para uniformizar o tom da pele, suavizar manchas, controlar inflamações e devolver luminosidade.",
    highlights: [
      "Ação clareadora e uniformizadora",
      "Efeito rejuvenescedor e iluminador",
      "Ação anti-inflamatória",
      "Disponível em sessão avulsa ou plano de 4 sessões (1x/semana)",
    ],
    options: [
      {
        label: "Sessão Avulsa",
        cash: "R$ 150,00",
        card: "R$ 155,00",
      },
      {
        label: "Plano 4 sessões (1x/semana)",
        cash: "R$ 440,00",
        card: "R$ 480,00",
        installment: "3x R$ 160,00",
      },
    ],
    keywords: "revitalização pele nova vitamina c peeling químico manchas clareadora acne rejuvenescimento facial plano",
  },
  {
    id: "peeling-rose-de-mer",
    category: "facial",
    icon: "layers",
    image: "public/images/procedimentos/peeling-mar-morto.jpg",
    imageAlt: "Aplicação de Peeling do Mar Morto Rose de Mer",
    imagePosition: "center 30%",
    featured: true,
    name: "Peeling do Mar Morto — Rose de Mer",
    subtitle: "Corporal e Facial",
    duration: "Processo de 10 dias",
    shortDescription:
      "Peeling físico 100% natural que trata acne, manchas, marcas, poros abertos e linhas de expressão, incluindo retorno de Vitamina C pura.",
    description:
      "Peeling físico 100% natural, corporal e facial, que trata acne, manchas, marcas, poros abertos e linhas de expressão através da renovação celular ocasionada por uma descamação proporcionada por peeling mecânico. Processo de 10 dias para o resultado de uma sessão.",
    highlights: [
      "Peeling físico 100% natural — Corporal e Facial",
      "Trata acne, manchas, marcas, poros abertos e linhas de expressão",
      "Processo de 10 dias para resultado completo da sessão",
      "Incluso: 1 peeling + 1 retorno com sessão de Vitamina C pura",
    ],
    options: [
      {
        label: "1 Peeling + 1 Retorno (Vitamina C pura)",
        cash: "R$ 450,00",
        card: "R$ 480,00",
        installment: "2x R$ 240,00",
      },
    ],
    keywords: "peeling mar morto rose de mer acne manchas marcas poros abertos linhas expressão descamação renovação celular vitamina c corporal facial",
  },
  {
    id: "drenagem-linfatica-facial",
    category: "facial",
    icon: "wind",
    image: "public/images/procedimentos/drenagem-facial.jpg",
    imageAlt: "Drenagem Linfática Facial relaxante",
    imagePosition: "center 35%",
    name: "Drenagem Linfática Facial",
    subtitle: "Desinchaço e modelagem facial",
    shortDescription:
      "Estimula o sistema linfático para eliminar excesso de líquidos, reduzir inchaços e proporcionar relaxamento e modelagem facial.",
    description:
      "Estimula suavemente o sistema linfático facial para eliminar o excesso de líquidos retidos. Diminui inchaços (incluindo olheiras e contornos faciais) e ainda proporciona relaxamento, bem-estar e modelagem facial.",
    highlights: [
      "Elimina excesso de líquidos e diminui inchaços",
      "Promove relaxamento e bem-estar imediato",
      "Auxilia na definição e modelagem facial",
    ],
    options: [
      {
        label: "Sessão individual",
        cash: "R$ 75,00",
        card: "R$ 80,00",
      },
    ],
    keywords: "drenagem linfática facial inchaço retenção líquido rosto modelagem relaxamento",
  },
  {
    id: "depilacao-facial-egipcia",
    category: "facial",
    icon: "feather",
    image: "public/images/procedimentos/depilacao-facial.jpg",
    imageAlt: "Depilação Facial com Cera Egípcia",
    imagePosition: "center 35%",
    name: "Depilação Facial — Cera Egípcia",
    subtitle: "Remoção suave desde a raiz",
    shortDescription:
      "Remove o pelo desde a raiz, enfraquecendo o crescimento futuro e deixando a pele mais lisa e clara.",
    description:
      "Depilação facial delicada com cera egípcia: remove o pelo desde a raiz, enfraquecendo o crescimento futuro e deixando a pele mais lisa, uniforme e clara onde é feita a remoção.",
    highlights: [
      "Remove o pelo desde a raiz com suavidade",
      "Enfraquece o crescimento futuro dos pelos",
      "Deixa a pele mais lisa e clara na região aplicada",
    ],
    options: [
      {
        label: "Rosto todo (exceto nariz)",
        cash: "R$ 50,00",
        card: "R$ 55,00",
      },
      {
        label: "Buço",
        cash: "R$ 12,00",
        card: "R$ 15,00",
      },
    ],
    keywords: "depilação facial cera egípcia buço rosto pelos pele lisa",
  },
  {
    id: "design-sobrancelhas",
    category: "facial",
    icon: "eye",
    image: "public/images/procedimentos/design-sobrancelhas.jpg",
    imageAlt: "Design de Sobrancelhas com mapeamento facial",
    imagePosition: "center 25%",
    name: "Design de Sobrancelhas",
    subtitle: "Mapeamento harmonioso",
    shortDescription:
      "Mede e desenha as sobrancelhas de maneira harmoniosa, respeitando a simetria natural do rosto.",
    description:
      "Mede e desenha as sobrancelhas de uma maneira harmoniosa através do mapeamento facial, valorizando a expressão e respeitando a estrutura natural do seu rosto.",
    highlights: [
      "Mapeamento personalizado da simetria facial",
      "Alinhamento natural e delicado dos fios",
    ],
    options: [
      {
        label: "Sessão",
        cash: "R$ 39,00",
        card: "R$ 44,00",
      },
    ],
    keywords: "design sobrancelhas pinça mapeamento olhar rosto",
  },
  {
    id: "design-henna",
    category: "facial",
    icon: "eye",
    image: "public/images/procedimentos/design-henna.jpg",
    imageAlt: "Design de Sobrancelhas com aplicação de Henna",
    imagePosition: "center 35%",
    name: "Design + Aplicação de Henna",
    subtitle: "Definição natural por ~15 dias",
    shortDescription:
      "Correção de pequenas falhas e desenho mais definido utilizando pigmento na cor do seu pelo, mantendo a naturalidade.",
    description:
      "Correção de pequenas falhas, além de contribuir para um desenho mais definido utilizando pigmento na cor do seu pelo, mantendo a naturalidade do olhar.",
    highlights: [
      "Correção de pequenas falhas com acabamento natural",
      "Pigmento escolhido no tom do seu pelo",
      "Durabilidade aproximada de 15 dias (conforme tipo de pele)",
    ],
    note: "Pigmentação com durabilidade de aproximadamente 15 dias, variando de acordo com cada tipo de pele.",
    options: [
      {
        label: "Design + Henna",
        cash: "R$ 57,00",
        card: "R$ 63,00",
      },
    ],
    keywords: "design sobrancelhas henna pigmentação falhas olhar definição",
  },

  // =========================================================================
  // 2. ESTÉTICA CORPORAL & MASSAGENS
  // =========================================================================
  {
    id: "massagem-completa",
    category: "corporal",
    icon: "hand",
    image: "public/images/procedimentos/massagem-relaxante-completa.jpg",
    imageAlt: "Massagem para Relaxamento e Dor Completa",
    imagePosition: "center 35%",
    featured: true,
    name: "Massagem para Relaxamento e Dor — Completa",
    subtitle: "Corpo e Rosto",
    duration: "1h a 1h30",
    shortDescription:
      "Sessão completa (corpo e rosto) combinando técnicas como relaxante, terapêutica, bambuterapia, ventosa, pedras quentes e liberação miofascial.",
    description:
      "Com duração aproximada de 1h a 1h30, essa massagem completa (corpo e rosto) tem como objetivo melhorar a circulação sanguínea, aliviar tensão e dor muscular e liberar pontos-gatilho, além de proporcionar profundos benefícios psicológicos.",
    highlights: [
      "Relaxante e Terapêutica",
      "Bambuterapia e Ventosaterapia",
      "Pedras Quentes e Liberação Miofascial",
      "Alívio de dor muscular, tensão e pontos-gatilho",
    ],
    options: [
      {
        label: "Completa — Corpo e Rosto (1h a 1h30)",
        cash: "R$ 130,00",
        card: "R$ 135,00",
      },
    ],
    keywords: "massagem relaxamento dor completa corpo rosto terapêutica bambuterapia ventosaterapia pedras quentes liberação miofascial tensão muscular pontos gatilho estresse",
  },
  {
    id: "massagem-localizada",
    category: "corporal",
    icon: "hand",
    image: "public/images/procedimentos/massagem-relaxante-localizada.jpg",
    imageAlt: "Massagem para Relaxamento e Dor Localizada",
    imagePosition: "center center",
    name: "Massagem para Relaxamento e Dor — Localizada",
    subtitle: "Região de maior tensão",
    duration: "Aprox. 30 min",
    shortDescription:
      "Aplicada diretamente na região de maior tensão (costas, ombros ou pernas) para alívio rápido de dor e rigidez muscular.",
    description:
      "Com duração aproximada de 30 minutos e aplicada na região de maior tensão, combina técnicas conforme sua necessidade para melhorar a circulação sanguínea, aliviar dor muscular, liberar pontos-gatilho e promover bem-estar.",
    highlights: [
      "Focada na região de maior tensão muscular",
      "Relaxante, Terapêutica e Liberação Miofascial",
      "Bambuterapia, Ventosaterapia e Pedras Quentes",
    ],
    options: [
      {
        label: "Localizada (30 min)",
        cash: "R$ 90,00",
        card: "R$ 95,00",
      },
    ],
    keywords: "massagem relaxamento dor localizada 30 minutos costas ombros pescoço lombar terapêutica bambuterapia ventosaterapia pedras quentes miofascial tensão",
  },
  {
    id: "termoterapia",
    category: "corporal",
    icon: "flame",
    image: "public/images/procedimentos/termoterapia.jpg",
    imageAlt: "Sessão de Termoterapia com manta térmica",
    imagePosition: "center center",
    name: "Termoterapia",
    subtitle: "Terapêutica e Estética",
    shortDescription:
      "Alivia dores, conforta, acalma e reduz espasmos musculares, aumentando a oxigenação e nutrição tecidual.",
    description:
      "Utilizada para tratamentos terapêuticos e estéticos. Alivia a dor, conforta e acalma, reduz espasmos musculares e aumenta o volume sanguíneo (oxigenação e nutrição). Pode ser feita individualmente ou associada a outros tratamentos.",
    highlights: [
      "Alivia dor, conforta e acalma a musculatura",
      "Reduz espasmos musculares",
      "Aumenta oxigenação e nutrição sanguínea",
      "Realizada individualmente ou associada a protocolos",
    ],
    note: "Pode ser feita individualmente ou associada a outros tratamentos.",
    options: [
      {
        label: "Sessão",
        cash: "R$ 70,00",
        card: "R$ 75,00",
      },
    ],
    keywords: "termoterapia manta térmica calor dor espasmos musculares circulação relaxamento corporal",
  },
  {
    id: "esfoliacao-hidratacao-corporal",
    category: "corporal",
    icon: "droplets",
    image: "public/images/procedimentos/esfoliacao-hidratacao.jpg",
    imageAlt: "Esfoliação e Hidratação Corporal",
    imagePosition: "center center",
    name: "Esfoliação + Hidratação Corporal",
    subtitle: "Renovação celular e toque macio",
    shortDescription:
      "Elimina células mortas e prepara a pele para uma hidratação mais profunda, estimulando a renovação celular.",
    description:
      "A esfoliação prepara a pele para receber uma hidratação mais profunda; com ela, as células mortas são eliminadas, estimulando a renovação celular e devolvendo maciez e viço ao corpo todo.",
    highlights: [
      "Eliminação suave de células mortas",
      "Estímulo à renovação celular",
      "Hidratação corporal profunda",
    ],
    options: [
      {
        label: "Sessão corporal",
        cash: "R$ 70,00",
        card: "R$ 75,00",
      },
    ],
    keywords: "esfoliação hidratação corporal pele seca renovação celular células mortas spa",
  },
  {
    id: "massagem-modeladora",
    category: "corporal",
    icon: "activity",
    image: "public/images/procedimentos/massagem-modeladora.jpg",
    imageAlt: "Massagem Modeladora corporal",
    imagePosition: "center center",
    name: "Massagem Modeladora",
    subtitle: "Por região",
    shortDescription:
      "Ativa a circulação, estimula o metabolismo e tonifica a pele e a musculatura, auxiliando na redução de medidas.",
    description:
      "Ativa a circulação, estimula o metabolismo, tonifica a pele e a musculatura. Auxilia na remodelagem do corpo e na redução de medidas, sendo aplicada nas regiões com maior acúmulo de gordura: braços, abdômen, coxas e glúteos.",
    highlights: [
      "Ativa circulação e estimula o metabolismo local",
      "Tonifica pele e musculatura",
      "Aplicação por região: braços, abdômen, coxas ou glúteos",
    ],
    options: [
      {
        label: "Cada região",
        cash: "R$ 75,00",
        card: "R$ 80,00",
      },
    ],
    keywords: "massagem modeladora gordura localizada redução medidas braços abdômen coxas glúteos remodelagem",
  },
  {
    id: "ultrassom-estetico",
    category: "corporal",
    icon: "waves",
    image: "public/images/procedimentos/ultrassom-estetico.jpg",
    imageAlt: "Aplicação de Ultrassom Estético Sonopulse",
    imagePosition: "center center",
    name: "Ultrassom Estético (Sonopulse)",
    subtitle: "Por região",
    shortDescription:
      "Potencializa protocolos para celulite, gordura localizada, flacidez e pós-operatório acelerando resultados.",
    description:
      "Ótimo recurso para auxiliar e associar em vários tratamentos, pois proporciona benefícios mais rápidos como quebra de gordura, produção de colágeno, melhora da circulação linfática e aumento da atividade metabólica celular.",
    highlights: [
      "Auxilia na quebra de gordura e produção de colágeno",
      "Melhora circulação linfática e metabolismo celular",
      "Indicações: celulite, gordura localizada, flacidez e pós-operatório",
    ],
    options: [
      {
        label: "Por região",
        cash: "R$ 40,00",
        card: "R$ 45,00",
      },
    ],
    keywords: "ultrassom estético sonopulse celulite gordura localizada flacidez pós-operatório colágeno circulação linfática",
  },
  {
    id: "endermologia-vacuoterapia",
    category: "corporal",
    icon: "waves",
    image: "public/images/procedimentos/endermologia.jpg",
    imageAlt: "Sessão de Endermologia e Vacuoterapia",
    imagePosition: "center center",
    name: "Endermologia / Vacuoterapia",
    subtitle: "Por região",
    shortDescription:
      "Sucção controlada que aumenta a circulação e oxigenação dos tecidos, melhorando celulite, firmeza e aderências.",
    description:
      "Realiza sucção suave e controlada da pele, aumentando a circulação sanguínea e melhorando a oxigenação dos tecidos para remodelar o contorno corporal e suavizar cicatrizes.",
    highlights: [
      "Melhora visível da celulite",
      "Remodela o corpo e tonifica a pele",
      "Reduz aderência de cicatrizes",
    ],
    options: [
      {
        label: "Por região",
        cash: "R$ 75,00",
        card: "R$ 80,00",
      },
    ],
    keywords: "endermologia vacuoterapia sucção celulite remodelagem cicatriz aderência tonificação corporal",
  },
  {
    id: "taping-terapeutico",
    category: "corporal",
    icon: "bandage",
    image: "public/images/procedimentos/taping-terapeutico.jpg",
    imageAlt: "Fitas de Taping Bandagem Terapêutica",
    imagePosition: "center center",
    name: "Taping — Bandagem Terapêutica",
    subtitle: "Alívio de dores e reabilitação",
    shortDescription:
      "Fitas adesivas especiais aplicadas sobre a pele para aliviar dores, melhorar a circulação e auxiliar na reabilitação.",
    description:
      "Técnica que utiliza fitas adesivas especiais aplicadas estrategicamente sobre a pele para proporcionar alívio de dores, melhorar a circulação sanguínea/linfática e auxiliar na reabilitação muscular e articular.",
    highlights: [
      "Alívio de dores musculares e articulares",
      "Estímulo circulatório e suporte postural",
      "Auxílio eficaz na reabilitação",
    ],
    note: "O valor pode variar conforme a quantidade aplicada.",
    options: [
      {
        label: "Aplicação (valor base)",
        cash: "R$ 50,00",
        card: "R$ 55,00",
      },
    ],
    keywords: "taping bandagem terapêutica fita adesiva dor reabilitação circulação muscular lesão",
  },
  {
    id: "tratamento-estrias",
    category: "corporal",
    icon: "sparkles",
    image: "public/images/procedimentos/tratamento-estrias.jpg",
    imageAlt: "Tratamento personalizado para Estrias",
    imagePosition: "center center",
    name: "Tratamento para Estrias",
    subtitle: "Peelings mecânicos e químicos",
    shortDescription:
      "Protocolo personalizado com peelings mecânicos e químicos para estimular a regeneração da pele e suavizar estrias.",
    description:
      "Tratamento personalizado para estrias, com utilização de peelings mecânicos e químicos voltados à renovação tecidual. O valor do tratamento pode variar de acordo com cada caso e será personalizado após consulta inicial e avaliação física.",
    highlights: [
      "Associação de peelings mecânicos e químicos",
      "Protocolo definido após consulta inicial e avaliação física",
    ],
    note: "Sessão avulsa como referência; o valor pode variar conforme extensão e avaliação física.",
    options: [
      {
        label: "Sessão Avulsa (personalizado após avaliação)",
        cash: "R$ 100,00",
        card: "R$ 105,00",
      },
    ],
    keywords: "estrias tratamento peeling mecânico químico marcas pele corporal avaliação",
  },
  {
    id: "tecarterapia-radiofrequencia",
    category: "corporal",
    icon: "zap",
    image: "public/images/procedimentos/tecarterapia.jpg",
    imageAlt: "Sessão de Tecarterapia e Radiofrequência",
    imagePosition: "center 35%",
    name: "Tecarterapia / Radiofrequência",
    subtitle: "Facial e Corporal",
    shortDescription:
      "Aquecimento profundo e superficial que estimula colágeno, reorganiza fibras e trata flacidez, gordura, fibrose e celulite.",
    description:
      "Através do aquecimento controlado nos tecidos profundos e superficiais, atua na destruição da célula de gordura, estímulo de colágeno e reorganização das fibras. Trata diversas disfunções faciais e corporais.",
    highlights: [
      "Gordura localizada, flacidez e celulite",
      "Rejuvenescimento facial e corporal",
      "Cicatriz, fibrose e estética íntima",
    ],
    options: [
      {
        label: "Facial",
        cash: "R$ 120,00",
        card: "R$ 125,00",
      },
      {
        label: "Corporal",
        cash: "R$ 160,00",
        card: "R$ 167,00",
      },
    ],
    keywords: "tecarterapia radiofrequência gordura localizada flacidez rejuvenescimento celulite cicatriz fibrose estética íntima colágeno facial corporal",
  },
  {
    id: "planos-gordura-localizada",
    category: "corporal",
    icon: "award",
    image: "public/images/procedimentos/gordura-localizada.jpg",
    imageAlt: "Planos de Tratamento para Gordura Localizada",
    imagePosition: "center center",
    featured: true,
    name: "Planos — Gordura Localizada",
    subtitle: "Massagem Modeladora ou Tecarterapia + Massagem",
    shortDescription:
      "Planos de 4 ou 8 sessões (1 região) combinando Massagem Modeladora ou Tecarterapia + Massagem, com opção de parcelamento.",
    description:
      "Os tratamentos de gordura localizada são personalizados de acordo com cada necessidade. Apresentamos abaixo nossas sugestões de planos para 1 região — não dispensa a avaliação inicial para verificar o protocolo ideal para você.",
    highlights: [
      "Opções de 4 sessões (1x/semana) ou 8 sessões",
      "Modalidade Massagem Modeladora ou Tecarterapia + Massagem",
      "Personalizável após avaliação inicial estética",
    ],
    note: "Sugestões de pacotes para 1 região. A avaliação inicial garante a escolha do melhor protocolo para o seu objetivo.",
    options: [
      {
        group: "Massagem Modeladora (1 região)",
        label: "4 sessões (1x/semana)",
        cash: "R$ 300,00",
        card: "R$ 305,00",
        installment: "1x cartão",
      },
      {
        group: "Massagem Modeladora (1 região)",
        label: "8 sessões (2x/semana)",
        cash: "R$ 560,00",
        card: "R$ 589,00",
        installment: "2x R$ 294,50",
      },
      {
        group: "Tecarterapia + Massagem (1 região)",
        label: "4 sessões (1x/semana)",
        cash: "R$ 548,00",
        card: "R$ 577,00",
        installment: "2x R$ 288,50",
      },
      {
        group: "Tecarterapia + Massagem (1 região)",
        label: "8 sessões (1x/semana)",
        cash: "R$ 1.080,00",
        card: "R$ 1.137,00",
        installment: "5x R$ 227,40",
      },
    ],
    keywords: "planos gordura localizada massagem modeladora tecarterapia radiofrequência pacote 4 sessões 8 sessões redução medidas abdômen",
  },

  // =========================================================================
  // 3. SAÚDE, FOTOTERAPIA & DRENAGEM
  // =========================================================================
  {
    id: "fototerapia-laser-led",
    category: "saude",
    icon: "sun",
    image: "public/images/procedimentos/fototerapia.jpg",
    imageAlt: "Aplicação de Fototerapia Laser e LED",
    imagePosition: "center center",
    name: "Fototerapia — Laser / LED",
    subtitle: "Aplicação local",
    shortDescription:
      "Tratamento não invasivo com luz terapêutica para alívio de dor, cicatrização de feridas, redução de inflamação, acne e rejuvenescimento.",
    description:
      "Tratamento não invasivo que utiliza luz terapêutica (Laser/LED) em aplicação local para tratar diversas condições de saúde e estética de forma indolor e segura.",
    highlights: [
      "Alívio de dor e redução de inflamação",
      "Aceleração da cicatrização de feridas",
      "Rejuvenescimento e tratamento de acne",
    ],
    note: "O valor pode alterar dependendo da área aplicada.",
    options: [
      {
        label: "Aplicação local",
        cash: "R$ 50,00",
        card: "R$ 55,00",
      },
    ],
    keywords: "fototerapia laser led luz dor cicatrização feridas inflamação rejuvenescimento acne saúde",
  },
  {
    id: "terapia-ilib",
    category: "saude",
    icon: "heartPulse",
    image: "public/images/procedimentos/terapia-ilib.jpg",
    imageAlt: "Aplicação de Terapia ILIB com pulseira de laser",
    imagePosition: "center center",
    name: "Terapia ILIB",
    subtitle: "Laser sistêmico não invasivo",
    shortDescription:
      "Irradiação a laser sobre a veia via pulseira, fortalecendo a imunidade, melhorando a circulação e reduzindo inflamações e dores.",
    description:
      "Técnica terapêutica que irradia a luz do laser diretamente no sistema circulatório através de uma pulseira posicionada sobre a veia, distribuindo os benefícios pelo corpo todo (intravenosa, não invasiva e indolor).",
    highlights: [
      "Melhora a circulação sanguínea e reduz inflamações",
      "Fortalece o sistema imunológico",
      "Alivia dores e auxilia em doenças metabólicas e infecciosas",
    ],
    options: [
      {
        label: "Sessão",
        cash: "R$ 90,00",
        card: "R$ 95,00",
      },
    ],
    keywords: "terapia ilib laser pulseira imunidade circulação inflamação dor doenças metabólicas infecciosas saúde sistêmica",
  },
  {
    id: "drenagem-linfoterapia-avulsa",
    category: "saude",
    icon: "wind",
    image: "public/images/procedimentos/drenagem-linfatica.jpg",
    imageAlt: "Sessão de Drenagem Linfática e Linfoterapia",
    imagePosition: "center 35%",
    featured: true,
    name: "Drenagem Linfática / Linfoterapia",
    subtitle: "Sessão avulsa",
    shortDescription:
      "Terapia suave que estimula o sistema linfático para eliminar toxinas, reduzir inchaços, melhorar a circulação e promover bem-estar.",
    description:
      "Terapia suave e eficaz, com junção de técnicas de drenagem que estimulam o sistema linfático, auxiliando a eliminar toxinas, reduzir inchaço e melhorar a circulação, proporcionando relaxamento e bem-estar.",
    highlights: [
      "Retenção de líquido, circulação e celulite",
      "Gestação, pós-parto e pós-operatório",
      "Auxílio em quadros de linfedema e lipedema",
    ],
    options: [
      {
        label: "Sessão Avulsa",
        cash: "R$ 130,00",
        card: "R$ 135,00",
      },
    ],
    keywords: "drenagem linfática linfoterapia retenção líquido inchaço circulação gestação gestante grávida pós-parto pós-operatório linfedema lipedema celulite",
  },
  {
    id: "planos-mensais-drenagem",
    category: "saude",
    icon: "calendar",
    image: "public/images/procedimentos/planos-drenagem.jpg",
    imageAlt: "Planos Mensais de Drenagem e Linfoterapia",
    imagePosition: "center center",
    name: "Planos Mensais — Drenagem / Linfoterapia",
    subtitle: "Tradicional e Pré-Operatório",
    shortDescription:
      "Pacotes mensais de 4 ou 8 sessões nas opções Corporal, Facial ou Corporal + Facial (além de sessão combinada avulsa).",
    description:
      "Planos mensais ideais para cuidado contínuo contra retenção de líquidos, melhora circulatória e preparo pré-operatório, com modalidades Corporal, Facial ou Corporal + Facial.",
    highlights: [
      "Modalidade Corporal: 4 sessões (1x/sem) ou 8 sessões (2x/sem)",
      "Modalidade Facial: 4 sessões (1x/sem) ou 8 sessões (2x/sem)",
      "Modalidade Corporal + Facial: 1 sessão avulsa, 4 ou 8 sessões",
    ],
    options: [
      {
        group: "Corporal (Tradicional e Pré-Operatório)",
        label: "4 sessões (1x/semana)",
        cash: "R$ 400,00",
        card: "R$ 421,00",
        installment: "2x R$ 210,50",
      },
      {
        group: "Corporal (Tradicional e Pré-Operatório)",
        label: "8 sessões (2x/semana)",
        cash: "R$ 760,00",
        card: "R$ 799,00",
        installment: "3x R$ 266,35",
      },
      {
        group: "Facial",
        label: "4 sessões (1x/semana)",
        cash: "R$ 280,00",
        card: "R$ 291,00",
        installment: "1x cartão",
      },
      {
        group: "Facial",
        label: "8 sessões (2x/semana)",
        cash: "R$ 520,00",
        card: "R$ 546,00",
        installment: "2x R$ 273,00",
      },
      {
        group: "Corporal + Facial",
        label: "1 sessão avulsa",
        cash: "R$ 155,00",
        card: "R$ 161,00",
        installment: "1x cartão",
      },
      {
        group: "Corporal + Facial",
        label: "4 sessões (1x/semana)",
        cash: "R$ 600,00",
        card: "R$ 631,00",
        installment: "3x R$ 210,35",
      },
      {
        group: "Corporal + Facial",
        label: "8 sessões (2x/semana)",
        cash: "R$ 1.160,00",
        card: "R$ 1.209,00",
        installment: "5x R$ 241,80",
      },
    ],
    keywords: "planos mensais drenagem linfática linfoterapia pré-operatório corporal facial pacote 4 sessões 8 sessões inchaço retenção",
  },
  {
    id: "tratamento-lipedema-linfedema",
    category: "saude",
    icon: "heartPulse",
    image: "public/images/procedimentos/lipedema-linfedema.jpg",
    imageAlt: "Tratamento especializado para Lipedema e Linfedema",
    imagePosition: "center center",
    featured: true,
    name: "Tratamento Lipedema / Linfedema",
    subtitle: "Linfoterapia + Eletroterapia + Terapia ILIB",
    shortDescription:
      "Protocolo focado em reduzir inflamação, excesso de líquidos e desconforto, trazendo mais mobilidade e bem-estar.",
    description:
      "Tratamento com foco em diminuir o processo inflamatório, reduzindo o acúmulo de gordura e o excesso de líquido. Alivia a dor e o desconforto, trazendo mais mobilidade, bem-estar e melhora na aparência da região.",
    highlights: [
      "Tratamento incluso: Linfoterapia",
      "Tratamento incluso: Eletroterapia",
      "Tratamento incluso: Terapia ILIB",
      "Sessão avulsa ou Plano Mensal (4 sessões, 1x/semana)",
    ],
    note: "Tratamento realizado de acordo com orientação médica, podendo variar o valor após a avaliação do caso.",
    options: [
      {
        label: "Sessão Avulsa",
        cash: "R$ 200,00",
        card: "R$ 207,00",
      },
      {
        label: "Plano Mensal — 4 sessões (1x/semana)",
        cash: "R$ 700,00",
        card: "R$ 740,00",
        installment: "3x R$ 246,67",
      },
    ],
    keywords: "lipedema linfedema inflamação pernas dor inchaço mobilidade linfoterapia eletroterapia ilib plano mensal saúde",
  },

  // =========================================================================
  // 4. PÓS-CIRÚRGICO, PÓS-PARTO & DOMICÍLIO
  // =========================================================================
  {
    id: "pos-cirurgico-corporal",
    category: "pos-operatorio",
    icon: "shieldCheck",
    image: "public/images/procedimentos/pos-cirurgico-corporal.jpg",
    imageAlt: "Recuperação em Planos Pós-Cirúrgicos Corporais",
    imagePosition: "center center",
    badge: "Somente após autorização médica",
    featured: true,
    name: "Planos Pós-Cirúrgicos Corporais",
    subtitle: "Atendimento em consultório",
    shortDescription:
      "Drenagem pós-operatória corporal com eletroterapias, bandagens e taping (quando necessário) para acelerar a cicatrização.",
    description:
      "Plano focado em drenar o acúmulo de líquidos ocasionado por procedimento cirúrgico/invasivo, diminuindo o inchaço e melhorando a circulação. Traz sensação de bem-estar e alívio da dor, auxiliando na cicatrização e prevenindo alterações inestéticas.",
    highlights: [
      "Somente após autorização médica",
      "Incluso: eletroterapias, bandagens e taping (se necessário)",
      "Acelera a recuperação e previne fibroses e alterações inestéticas",
    ],
    note: "Orçamento para atendimento em consultório. Caso seja necessário atendimento em domicílio, haverá alteração do valor e cobrança de deslocamento.",
    options: [
      {
        label: "10 sessões",
        cash: "R$ 1.700,00",
        card: "R$ 1.788,00",
        installment: "6x R$ 298,00",
      },
      {
        label: "20 sessões",
        cash: "R$ 3.350,00",
        card: "R$ 3.522,00",
        installment: "11x R$ 320,19",
      },
    ],
    keywords: "pós-cirúrgico pós-operatório corporal cirurgia plástica lipo abdominoplastia drenagem fibrose cicatriz eletroterapia bandagem taping 10 sessões 20 sessões",
  },
  {
    id: "pos-cirurgico-facial",
    category: "pos-operatorio",
    icon: "shieldCheck",
    image: "public/images/procedimentos/pos-cirurgico-facial.jpg",
    imageAlt: "Planos Pós-Cirúrgicos Faciais",
    imagePosition: "center 25%",
    badge: "Somente após autorização médica",
    name: "Planos Pós-Cirúrgicos Faciais",
    subtitle: "Atendimento em consultório",
    shortDescription:
      "Recuperação facial pós-cirúrgica com redução de edema, alívio da dor e suporte com eletroterapias, bandagens e taping.",
    description:
      "Plano focado em drenar o acúmulo de líquidos após procedimento cirúrgico/invasivo facial, diminuindo o inchaço e melhorando a circulação. Traz bem-estar, alívio da dor, auxilia na cicatrização correta e previne alterações inestéticas.",
    highlights: [
      "Somente após autorização médica",
      "Incluso: eletroterapias, bandagens e taping (se necessário)",
      "Protocolos de 10 ou 15 sessões em consultório",
    ],
    note: "Orçamento para atendimento em consultório. Caso seja necessário atendimento em domicílio, haverá alteração do valor e cobrança de deslocamento.",
    options: [
      {
        label: "10 sessões",
        cash: "R$ 999,00",
        card: "R$ 1.051,00",
        installment: "4x R$ 262,75",
      },
      {
        label: "15 sessões",
        cash: "R$ 1.417,50",
        card: "R$ 1.490,00",
        installment: "7x R$ 212,86",
      },
    ],
    keywords: "pós-cirúrgico pós-operatório facial rosto rinoplastia bichectomia lifting drenagem cicatrização eletroterapia taping 10 sessões 15 sessões",
  },
  {
    id: "plano-pos-parto-taping",
    category: "pos-operatorio",
    icon: "heart",
    image: "public/images/procedimentos/pos-parto-taping.jpg",
    imageAlt: "Aplicação de Taping Pós-Parto",
    imagePosition: "center center",
    featured: true,
    name: "Plano Pós-Parto — Taping Pós-Parto",
    subtitle: "Consultório, Maternidade e Domicílio",
    shortDescription:
      "Sustentação muscular e redução de inchaço nos primeiros dias após o parto, com acompanhamento completo pré e pós-parto.",
    description:
      "A aplicação do taping pós-parto é feita nos primeiros dias após o parto para dar sustentação à musculatura e ajudar a reduzir o inchaço, sendo retirado após 5 ou 7 dias, dependendo da aceitação da pele.",
    highlights: [
      "Drenagem antes do parto e teste alérgico do taping (em consultório)",
      "Aplicação do taping na maternidade ou em domicílio",
      "Retirada do taping em domicílio (orçado na região de Palhoça)",
      "Incluso: hidratação, laser, Terapia ILIB, drenagem e taping extra conforme necessário",
      "Preço especial disponível para reaplicação de Taping",
    ],
    note: "Orçado para a região de Palhoça, podendo sofrer alteração conforme localização.",
    options: [
      {
        group: "Plano Completo",
        label: "Plano Pós-Parto Completo",
        cash: "R$ 950,00",
        card: "R$ 999,00",
        installment: "3x R$ 333,00",
      },
      {
        group: "Reaplicação Especial de Taping",
        label: "Em consultório",
        cash: "R$ 290,00",
        card: "R$ 300,00",
      },
      {
        group: "Reaplicação Especial de Taping",
        label: "Em domicílio + deslocamento",
        cash: "R$ 390,00",
        card: "R$ 415,00",
      },
    ],
    keywords: "pós-parto taping maternidade parto cesárea gestante gestação domicílio drenagem laser ilib reaplicação palhoça sustentação abdômen",
  },
  {
    id: "plano-domicilio-laser",
    category: "pos-operatorio",
    icon: "home",
    image: "public/images/procedimentos/plano-domicilio-laser.jpg",
    imageAlt: "Plano Domicílio Laser Pós-Parto e Pós-Cirúrgico",
    imagePosition: "center 30%",
    name: "Plano Domicílio — Laser Pós-Parto / Pós-Cirúrgico",
    subtitle: "Atendimento no conforto do lar",
    shortDescription:
      "Laserterapia local + Terapia ILIB (ou com Taping) em domicílio para alívio de dor, cicatrização e redução de inflamação.",
    description:
      "Aplicação de laserterapia em domicílio para auxiliar na recuperação pós-parto ou pós-cirúrgica: alívio de dor, cicatrização de feridas, redução de inflamação e fortalecimento do sistema imunológico.",
    highlights: [
      "Laser Pós-Parto / Pós-Cirúrgico: inclui Laser local + Terapia ILIB",
      "Laser + Taping: fitas adesivas especiais para alívio de dores, circulação e reabilitação",
      "Conforto e segurança no atendimento domiciliar",
    ],
    note: "Aos valores indicados é acrescida a taxa de deslocamento conforme a região.",
    options: [
      {
        label: "Laser Local + Terapia ILIB (+ deslocamento)",
        cash: "R$ 150,00",
        card: "R$ 155,00",
      },
      {
        label: "Laser + Taping (+ deslocamento)",
        cash: "R$ 200,00",
        card: "R$ 207,00",
      },
    ],
    keywords: "domicílio home care laser pós-parto pós-cirúrgico ilib taping cicatrização feridas dor inflamação imunidade amamentação casa",
  },
];
