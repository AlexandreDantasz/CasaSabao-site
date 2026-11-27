/**
 * Casa do Sabão Artesanal (CSA) — Base de Dados Modularizada do Catálogo
 * ----------------------------------------------------------------------
 * Edite preços, referências, descrições, notas olfativas e URLs de imagens
 * diretamente neste arquivo. Todas as seções da página são renderizadas
 * dinamicamente a partir desta estrutura.
 */

window.CSA_WHATSAPP_NUMBER = '5561981621075';

window.CSA_HERO_PERFUME = {
  id: 'perf-1974',
  category: 'perfumes',
  name: 'Si Giorge Harmonia',
  ref: 'Ref. 1974',
  volume: '50ml',
  price: 50.00,
  headline: 'A elegância de dizer "Sim" à vida — Ref. 1974 (50ml)',
  shortDesc:
    'Fragrância chipre floral envolvente, produzida artesanalmente com alta concentração de essência e maceração lenta.',
  description:
    'Inspirado na sofisticação atemporal, o Si Giorge Harmonia (Ref. 1974) combina a intensidade frutada do cassis com um coração floral luminoso de Rosa de Maio e Frésia, repousando sobre uma base cremosa de baunilha, patchouli e madeiras nobres.',
  pyramid: [
    {
      stage: 'Topo',
      notes: 'Cassis e Groselha Preta',
      detail: 'Saída frutada, licorosa e marcante.'
    },
    {
      stage: 'Corpo',
      notes: 'Rosa de Maio e Frésia',
      detail: 'Coração floral delicado e refinado.'
    },
    {
      stage: 'Fundo',
      notes: 'Baunilha, Patchouli, Ambroxan e Notas Amadeiradas',
      detail: 'Base cremosa e aconchegante.'
    }
  ],
  occasions: 'Reuniões importantes, encontros românticos e eventos formais.',
  images: [
    './FirstVideo/frame_0156.webp',
    './FirstVideo/frame_0001.webp',
    './FirstVideo/frame_0080.webp'
  ]
};

window.CSA_CATEGORIES = [
  {
    id: 'perfumes',
    navLabel: 'Perfumes',
    eyebrow: 'Alta Perfumaria Artesanal',
    title: 'Coleção de Perfumes CSA',
    subtitle:
      'Criações autorais e inspirações olfativas com fixação prolongada, envase artesanal e matérias-primas selecionadas.',
    ctaLabel: 'Confira nossos produtos de higiene!',
    ctaTarget: '#sabao',
    // O Hero principal de Perfumes usa o motor de scroll-scrubbing em ./FirstVideo/
    heroConfig: {
      type: 'scroll-frames',
      framesDir: './FirstVideo',
      framePrefix: 'frame_',
      frameExt: '.webp',
      totalFrames: 156
    },
    products: [
      window.CSA_HERO_PERFUME,
      {
        id: 'perf-1978',
        category: 'perfumes',
        name: 'Oud Imperial Reserva',
        ref: 'Ref. 1978',
        volume: '50ml',
        price: 98.90,
        shortDesc: 'Amadeirado intenso com açafrão, couro suave e âmbar dourado.',
        description:
          'Uma assinatura olfativa imponente e quente. O Oud Imperial Reserva equilibra especiarias nobres com madeiras resinosas, ideal para noites frias e ocasiões de destaque.',
        pyramid: [
          { stage: 'Topo', notes: 'Açafrão e Bergamota', detail: 'Abertura especiada e luminosa.' },
          { stage: 'Corpo', notes: 'Oud e Rosa Damascena', detail: 'Centro profundo e aveludado.' },
          { stage: 'Fundo', notes: 'Âmbar, Couro e Sândalo', detail: 'Rastro quente de longa duração.' }
        ],
        occasions: 'Eventos noturnos, jantares e clima ameno.',
        images: [
          'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=80'
        ]
      },
      {
        id: 'perf-1982',
        category: 'perfumes',
        name: 'Jardim de Neroli',
        ref: 'Ref. 1982',
        volume: '50ml',
        price: 79.90,
        shortDesc: 'Cítrico floral fresco com flor de laranjeira e chá branco.',
        description:
          'Leveza solar engarrafada. Jardim de Neroli traz o frescor imediato da bergamota italiana unido à delicadeza das flores brancas e almíscar limpo.',
        pyramid: [
          { stage: 'Topo', notes: 'Bergamota e Mandarina', detail: 'Frescor cítrico vibrante.' },
          { stage: 'Corpo', notes: 'Neroli, Flor de Laranjeira e Chá Branco', detail: 'Floral limpo e elegante.' },
          { stage: 'Fundo', notes: 'Almíscar Branco e Cedro', detail: 'Conforto suave na pele.' }
        ],
        occasions: 'Uso diário, trabalho, dias quentes e pós-banho.',
        images: [
          'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?auto=format&fit=crop&w=800&q=80'
        ]
      },
      {
        id: 'perf-1986',
        category: 'perfumes',
        name: 'Âmbar & Baunilha Noir',
        ref: 'Ref. 1986',
        volume: '50ml',
        price: 94.90,
        shortDesc: 'Oriental gourmand envolvente com fava tonka e café torrado.',
        description:
          'Sensualidade equilibrada sem excessos. A cremosidade da baunilha de Madagascar encontra notas sutis de café e flores brancas sobre âmbar quente.',
        pyramid: [
          { stage: 'Topo', notes: 'Pera e Pimenta Rosa', detail: 'Entrada adocicada com toque vibrante.' },
          { stage: 'Corpo', notes: 'Jasmim Sambac e Café', detail: 'Contraste aromático marcante.' },
          { stage: 'Fundo', notes: 'Baunilha, Fava Tonka e Patchouli', detail: 'Final envolvente e sedutor.' }
        ],
        occasions: 'Encontros românticos, festas e noites especiais.',
        images: [
          'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1547887538-e3a2f32cb1cc?auto=format&fit=crop&w=800&q=80'
        ]
      },
      {
        id: 'perf-1991',
        category: 'perfumes',
        name: 'Vetiver Terracotta',
        ref: 'Ref. 1991',
        volume: '50ml',
        price: 86.90,
        shortDesc: 'Amadeirado aromático terroso com toranja e pimenta preta.',
        description:
          'Elegância clássica com alma natural. Vetiver Terracotta une o frescor mineral da toranja com raízes de vetiver e cedro seco.',
        pyramid: [
          { stage: 'Topo', notes: 'Toranja e Laranja Amarga', detail: 'Cítrico seco e sofisticado.' },
          { stage: 'Corpo', notes: 'Pimenta Preta e Gerânio', detail: 'Coração aromático estruturado.' },
          { stage: 'Fundo', notes: 'Vetiver, Cedro e Benjoim', detail: 'Assinatura terrosa e limpa.' }
        ],
        occasions: 'Reuniões corporativas, dia a dia e meia-estação.',
        images: [
          'https://images.unsplash.com/photo-1587017539504-67cfbddac569?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?auto=format&fit=crop&w=800&q=80'
        ]
      },
      {
        id: 'perf-1995',
        category: 'perfumes',
        name: 'Lavanda Provençal CSA',
        ref: 'Ref. 1995',
        volume: '50ml',
        price: 74.90,
        shortDesc: 'Aromático relaxante com lavanda francesa, sálvia e musk.',
        description:
          'Um clássico da Casa do Sabão Artesanal. Lavanda pura de alta altitude combinada com ervas frescas e um fundo confortável de sândalo branco.',
        pyramid: [
          { stage: 'Topo', notes: 'Lavanda Francesa e Alecrim', detail: 'Abertura herbal calmante.' },
          { stage: 'Corpo', notes: 'Sálvia Esclareia e Lírio', detail: 'Coração limpo e equilibrado.' },
          { stage: 'Fundo', notes: 'Sândalo Branco e Musk', detail: 'Sensação duradoura de bem-estar.' }
        ],
        occasions: 'Uso diário, momentos de relaxamento e presentes.',
        images: [
          'https://images.unsplash.com/photo-1615634260167-c8cdede054de?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1590736704728-f4730bb30770?auto=format&fit=crop&w=800&q=80'
        ]
      }
    ]
  },

  {
    id: 'sabao',
    navLabel: 'Sabão Artesanal',
    eyebrow: 'Higiene & Cuidado Botânico',
    title: 'Sabão Artesanal & Banho',
    subtitle:
      'Barras glicerinadas e sabonetes líquidos formulados em pequenos lotes com óleos vegetais, argilas e extratos naturais.',
    ctaLabel: 'Explorar Produtos de Limpeza',
    ctaTarget: '#limpeza',
    heroConfig: {
      type: 'static-ready',
      // Pronto para receber futuros frames de scroll-scrubbing (ex: ./SabaoVideo/)
      framesDir: null,
      totalFrames: 0,
      badge: 'Saponificação Artesanal',
      headline: 'Nutrição pura para a pele — Linha Botânica CSA',
      description:
        'Espuma cremosa e hidratante sem parabenos agressivos. Ideal para peles sensíveis e rituais diários de autocuidado.',
      image:
        'https://images.unsplash.com/photo-1600857062241-98e5dba7f214?auto=format&fit=crop&w=1200&q=80',
      featuredProductId: 'sab-201'
    },
    products: [
      {
        id: 'sab-201',
        category: 'sabao',
        name: 'Sabonete Barra Alecrim & Argila Verde',
        ref: 'Ref. 201',
        volume: '120g',
        price: 24.90,
        shortDesc: 'Purificante facial e corporal com óleo essencial de alecrim.',
        description:
          'Elaborado a frio com azeite de oliva, manteiga de karité e argila verde mineral. Limpa profundamente equilibrando a oleosidade sem ressecar.',
        specs: ['100% Base Vegetal', 'Argila Verde Mineral', 'Sem Lauril Sulfato'],
        occasions: 'Banho revigorante e limpeza facial diária.',
        images: [
          'https://images.unsplash.com/photo-1600857062241-98e5dba7f214?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1607006344380-b6775a0824a7?auto=format&fit=crop&w=800&q=80'
        ]
      },
      {
        id: 'sab-202',
        category: 'sabao',
        name: 'Sabonete Líquido Lavanda & Camomila',
        ref: 'Ref. 202',
        volume: '300ml',
        price: 38.90,
        shortDesc: 'Toque sedoso e aroma calmante para mãos e corpo.',
        description:
          'Fórmula suave com extrato glicólico de camomila e óleo essencial de lavanda. Deixa a pele macia, perfumada e protegida.',
        specs: ['pH Fisiológico', 'Extrato de Camomila', 'Frasco Âmbar Reutilizável'],
        occasions: 'Lavabo, banho noturno e peles delicadas.',
        images: [
          'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=800&q=80'
        ]
      },
      {
        id: 'sab-203',
        category: 'sabao',
        name: 'Barra Esfoliante Aveia & Mel Silvestre',
        ref: 'Ref. 203',
        volume: '130g',
        price: 26.90,
        shortDesc: 'Esfoliação gentil com flocos de aveia e mel puro.',
        description:
          'Renova a textura da pele com suavidade, combinando o poder umectante do mel silvestre com a ação calmante da aveia coloidal.',
        specs: ['Aveia em Flocos Finos', 'Mel Puro de Florada Silvestre', 'Alta Hidratação'],
        occasions: 'Esfoliação semanal e peles secas.',
        images: [
          'https://images.unsplash.com/photo-1584305574647-0cc949a2bb9f?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1600857062241-98e5dba7f214?auto=format&fit=crop&w=800&q=80'
        ]
      },
      {
        id: 'sab-204',
        category: 'sabao',
        name: 'Kit Trio Sabonetes CSA Clássicos',
        ref: 'Ref. 204',
        volume: '3x 100g',
        price: 64.90,
        shortDesc: 'Caixa presenteável com Lavanda, Capim-Limão e Rosa Branca.',
        description:
          'Seleção especial da Casa do Sabão Artesanal em embalagem de papel kraft e fita de algodão. Perfeito para presentear com elegância.',
        specs: ['3 Fragrâncias Exclusivas', 'Embalagem Presenteável', 'Produção Artesanal'],
        occasions: 'Presentes, datas comemorativas e enxoval.',
        images: [
          'https://images.unsplash.com/photo-1607006344380-b6775a0824a7?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1584305574647-0cc949a2bb9f?auto=format&fit=crop&w=800&q=80'
        ]
      }
    ]
  },

  {
    id: 'limpeza',
    navLabel: 'Produtos de Limpeza',
    eyebrow: 'Casa Perfumada & Eficiente',
    title: 'Produtos de Limpeza Concentrados',
    subtitle:
      'Alto rendimento, poder desengordurante e fragrâncias botânicas exclusivas que deixam sua casa limpa e acolhedora.',
    ctaLabel: 'Ver Linha Limpeza Automotiva',
    ctaTarget: '#automotiva',
    heroConfig: {
      type: 'static-ready',
      framesDir: null,
      totalFrames: 0,
      badge: 'Rendimento Profissional',
      headline: 'Limpeza profunda com assinatura aromática CSA',
      description:
        'Fórmulas concentradas desenvolvidas para render até 5x mais, unindo eficiência máxima contra sujeiras difíceis e perfume duradouro.',
      image:
        'https://images.unsplash.com/photo-1585421514738-01798e348b17?auto=format&fit=crop&w=1200&q=80',
      featuredProductId: 'limp-301'
    },
    products: [
      {
        id: 'limp-301',
        category: 'limpeza',
        name: 'Multiuso Concentrado Capim-Limão',
        ref: 'Ref. 301',
        volume: '1 Litro',
        price: 29.90,
        shortDesc: 'Limpeza diária de bancadas, pisos e vidros sem manchas.',
        description:
          'Remove gorduras leves e poeira com secagem rápida e brilho natural, deixando um aroma fresco e cítrico de capim-limão verdadeiro.',
        specs: ['Diluição até 1:10', 'Secagem Rápida', 'Biodegradável'],
        occasions: 'Cozinha, sala, bancadas de pedra e pisos frios.',
        images: [
          'https://images.unsplash.com/photo-1585421514738-01798e348b17?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1563453392212-326f5e854473?auto=format&fit=crop&w=800&q=80'
        ]
      },
      {
        id: 'limp-302',
        category: 'limpeza',
        name: 'Sabão Líquido Roupas Flor de Algodão',
        ref: 'Ref. 302',
        volume: '2 Litros',
        price: 44.90,
        shortDesc: 'Preserva as fibras e perfuma tecidos por dias.',
        description:
          'Limpeza eficaz mesmo em água fria. Protege as cores das roupas e dispensa amaciante em tecidos leves graças aos agentes condicionantes.',
        specs: ['Rende até 40 lavagens', 'Baixa Espuma (Lavadoras)', 'Toque Macio'],
        occasions: 'Roupas do dia a dia, roupas de cama e banho.',
        images: [
          'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1585421514738-01798e348b17?auto=format&fit=crop&w=800&q=80'
        ]
      },
      {
        id: 'limp-303',
        category: 'limpeza',
        name: 'Desinfetante Perfumado Bambu & Cedro',
        ref: 'Ref. 303',
        volume: '2 Litros',
        price: 32.90,
        shortDesc: 'Ação bactericida com perfume sofisticado de spa.',
        description:
          'Higieniza banheiros, quintais e áreas de serviço eliminando odores e deixando uma fragrância amadeirada limpa de alta fixação.',
        specs: ['Ação Bactericida', 'Perfume de Longa Duração', 'Uso Puro ou Diluído'],
        occasions: 'Banheiros, varandas e áreas com pets.',
        images: [
          'https://images.unsplash.com/photo-1563453392212-326f5e854473?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?auto=format&fit=crop&w=800&q=80'
        ]
      },
      {
        id: 'limp-304',
        category: 'limpeza',
        name: 'Água Perfumada para Tecidos Casa CSA',
        ref: 'Ref. 304',
        volume: '500ml',
        price: 36.90,
        shortDesc: 'Borrifador fino para lençóis, cortinas e estofados.',
        description:
          'Não mancha tecidos claros. Ideal para aplicar ao passar roupas ou finalizar a arrumação da cama com aroma de linho fresco.',
        specs: ['Válvula Spray Névoa Fina', 'Não Mancha Tecidos', 'Secagem Instantânea'],
        occasions: 'Roupas de cama, cortinas, sofás e toalhas.',
        images: [
          'https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?auto=format&fit=crop&w=800&q=80'
        ]
      }
    ]
  },

  {
    id: 'automotiva',
    navLabel: 'Limpeza Automotiva',
    eyebrow: 'Estética & Proteção Automotiva',
    title: 'Linha Limpeza Automotiva CSA',
    subtitle:
      'Produtos de pH neutro e acabamento de vitrine para cuidar da pintura, rodas e interior do seu veículo sem agredir.',
    ctaLabel: 'Voltar ao Topo',
    ctaTarget: '#perfumes',
    heroConfig: {
      type: 'static-ready',
      framesDir: null,
      totalFrames: 0,
      badge: 'Cuidado Automotivo Premium',
      headline: 'Brilho espelhado e proteção de pH neutro',
      description:
        'Desenvolvida para entusiastas e lava-jatos exigentes: alta lubrificação contra micro-riscos e acabamento acetinado no interior.',
      image:
        'https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=1200&q=80',
      featuredProductId: 'auto-401'
    },
    products: [
      {
        id: 'auto-401',
        category: 'automotiva',
        name: 'Shampoo Automotivo Neutro com Carnaúba',
        ref: 'Ref. 401',
        volume: '1 Litro',
        price: 39.90,
        shortDesc: 'Espuma densa, alta lubrificação e brilho imediato.',
        description:
          'Lava sem remover ceras ou vitrificadores existentes. Sua fórmula com cera de carnaúba brasileira cria uma película hidrorrepelente durante a lavagem.',
        specs: ['pH 7.0 Neutro', 'Com Cera de Carnaúba', 'Diluição 1:100'],
        occasions: 'Lavagem manual ou com Snow Foam.',
        images: [
          'https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=800&q=80'
        ]
      },
      {
        id: 'auto-402',
        category: 'automotiva',
        name: 'Pretinho Gel Pneus Longa Duração',
        ref: 'Ref. 402',
        volume: '500ml',
        price: 34.90,
        shortDesc: 'Acabamento acetinado que não escorre e repele poeira.',
        description:
          'Condicionador em gel para borrachas e pneus. Nutre contra o ressecamento solar e mantém o aspecto escuro uniforme mesmo após chuvas leves.',
        specs: ['Não Gruda Poeira', 'Proteção UV', 'Acabamento Acetinado'],
        occasions: 'Pneus, frisos e borrachas externas.',
        images: [
          'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&w=800&q=80'
        ]
      },
      {
        id: 'auto-403',
        category: 'automotiva',
        name: 'Limpador Interno Multissuperfícies APC',
        ref: 'Ref. 403',
        volume: '500ml',
        price: 31.90,
        shortDesc: 'Seguro para painéis, couro, plásticos e estofados.',
        description:
          'Remove marcas de dedos, poeira e manchas leves no interior do carro sem deixar brilho gorduroso nem odor químico forte.',
        specs: ['Toque Seco Original', 'Seguro para Telas e Couro', 'Aroma Suave'],
        occasions: 'Painel, portas, bancos e console central.',
        images: [
          'https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=800&q=80'
        ]
      },
      {
        id: 'auto-404',
        category: 'automotiva',
        name: 'Cera Líquida Finalizadora Express',
        ref: 'Ref. 404',
        volume: '500ml',
        price: 45.90,
        shortDesc: 'Brilho espelhado em minutos com proteção UV.',
        description:
          'Borrife e lustre com flanela de microfibra após a secagem. Proporciona toque liso, profundidade de cor e repelência à água.',
        specs: ['Aplicação Fácil', 'Toque Ultra Liso', 'Proteção Solar'],
        occasions: 'Pós-lavagem e manutenção semanal do brilho.',
        images: [
          'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=800&q=80'
        ]
      }
    ]
  }
];
