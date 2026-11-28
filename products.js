/**
 * Casa do Sabão Artesanal (CSA) — Base de Dados Modularizada do Catálogo
 * ----------------------------------------------------------------------
 * Edite preços, referências, descrições, notas olfativas e URLs de imagens
 * diretamente neste arquivo. Todas as seções da página são renderizadas
 * dinamicamente a partir desta estrutura.
 */

window.CSA_WHATSAPP_NUMBER = '559681365181';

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
        id: 'perf-2016',
        category: 'perfumes',
        name: 'Good Girls (Inspiração Carolina Herrera)',
        ref: 'Ref. 2016',
        volume: '50ml',
        price: 50.00,
        shortDesc: 'O contraste entre café, flor branca e cacau em um rastro envolvente e noturno.',
        description:
          'Para noites em que você quer chegar antes mesmo de dizer uma palavra. O primeiro contato traz a energia do café torrado com amêndoa, que logo cede espaço ao jasmim sambac e à tuberosa cremosa. No fundo, a fava tonka e o cacau aquecem a pele com uma doçura madura, guardada no frasco azul safira de válvula dourada.',
        pyramid: [
          { stage: 'Topo', notes: 'Amêndoa e Café', detail: 'Abertura intensa e levemente torrada que desperta os sentidos.' },
          { stage: 'Corpo', notes: 'Jasmim Sambac e Tuberosa', detail: 'Coração floral branco, cremoso e cheio de feminilidade.' },
          { stage: 'Fundo', notes: 'Fava Tonka e Cacau', detail: 'Rastro quente, adocicado e envolvente que dura horas na pele.' }
        ],
        occasions: 'Jantares a dois, festas à noite e encontros em que a ideia é deixar lembrança.',
        images: ['./assets/products/good-girls-hd.jpg', './assets/products/2016-good-girls-real.jpg']
      },
      {
        id: 'perf-2012',
        category: 'perfumes',
        name: 'La Vie Est Belle (Inspiração Lancôme)',
        ref: 'Ref. 2012',
        volume: '30ml',
        price: 50.00,
        shortDesc: 'Doçura luminosa de íris, praliné e baunilha que abraça quem passa por perto.',
        description:
          'Um perfume solar e acolhedor, pensado para quem gosta de espalhar leveza com personalidade. A saída suculenta de pera e cassis abre caminho para a elegância atalcada da íris e das flores brancas. Quando assenta na pele, o praliné e a baunilha encontram o patchouli, criando um rastro doce na medida certa, sem pesar.',
        pyramid: [
          { stage: 'Topo', notes: 'Pera e Cassis', detail: 'Chegada frutada, alegre e suculenta logo na primeira borrifada.' },
          { stage: 'Corpo', notes: 'Íris, Jasmim e Flor de Laranjeira', detail: 'Buquê luminoso com toque aveludado e feminino.' },
          { stage: 'Fundo', notes: 'Praliné, Baunilha e Patchouli', detail: 'Base adocicada e cremosa com equilíbrio terroso elegante.' }
        ],
        occasions: 'Almoços especiais, dias de sol, eventos sociais e momentos de celebração.',
        images: ['./assets/products/2012-la-vie-est-belle.png', './assets/products/2012-la-vie-est-belle-real.jpg']
      },
      {
        id: 'perf-1976',
        category: 'perfumes',
        name: 'Olympéa (Inspiração Paco Rabanne)',
        ref: 'Ref. 1976',
        volume: '50ml',
        price: 50.00,
        shortDesc: 'Baunilha salgada e frescor aquático em um encontro inesperado sobre a pele.',
        description:
          'Feito para quem busca presença marcante mesmo nos dias de calor. A mandarina verde e o jasmim aquático trazem um frescor imediato, quase como brisa de fim de tarde à beira-mar. O grande charme aparece na secagem, quando a baunilha salgada se mistura ao âmbar e à caxemira, deixando um toque quente e viciante na pele.',
        pyramid: [
          { stage: 'Topo', notes: 'Mandarina Verde e Flor de Gengibre', detail: 'Frescor cítrico e vibrante com leve toque picante.' },
          { stage: 'Corpo', notes: 'Jasmim Aquático', detail: 'Coração leve, limpo e transparente que traz fluidez.' },
          { stage: 'Fundo', notes: 'Baunilha Salgada, Âmbar e Caxemira', detail: 'Assinatura quente com contraste salgado macio e envolvente.' }
        ],
        occasions: 'Dias quentes, viagens, eventos ao ar livre e saídas que atravessam a tarde até a noite.',
        images: ['./assets/products/1976-olympea.png', './assets/products/1976-olympea-real.jpg']
      },
      {
        id: 'perf-1921',
        category: 'perfumes',
        name: 'Chanel N° 5 (Inspiração Clássica)',
        ref: 'Ref. 1921',
        volume: '50ml',
        price: 50.00,
        shortDesc: 'O floral clássico atemporal com pele limpa, rosa de maio e sândalo macio.',
        description:
          'Há mais de um século, esse acorde traduz o que existe de mais refinado na perfumaria clássica. Os aldeídos abrem com aquela sensação nítida de linho recém-passado, enquanto a rosa de maio, o jasmim e o ylang-ylang florescem sem pressa. Na pele, o sândalo, o vetiver e um fio de baunilha sustentam um rastro sereno e inesquecivelmente elegante.',
        pyramid: [
          { stage: 'Topo', notes: 'Aldeídos, Néroli e Ylang-Ylang', detail: 'Abertura arejada, luminosa e com assinatura clássica imediata.' },
          { stage: 'Corpo', notes: 'Rosa de Maio e Jasmim', detail: 'Coração floral rico, equilibrado e sem excessos doces.' },
          { stage: 'Fundo', notes: 'Sândalo, Vetiver e Baunilha', detail: 'Secagem amadeirada suave e confortável rente à pele.' }
        ],
        occasions: 'Cerimônias formais, teatros, jantares clássicos ou sempre que você quiser vestir sobriedade e classe.',
        images: ['./assets/products/1921-chanel-5.png', './assets/products/1921-chanel-5-real.jpg']
      },
      {
        id: 'perf-2000',
        category: 'perfumes',
        name: '212 Men NYC (Inspiração Carolina Herrera)',
        ref: 'Ref. 2000',
        volume: '50ml',
        price: 50.00,
        shortDesc: 'Frescor verde urbano, gengibre e sândalo para acompanhar o ritmo do dia.',
        description:
          'Criado para a rotina dinâmica da cidade, com aquele cheiro limpo de camisa bem alinhada. Folhas cítricas, especiarias frias e gengibre dão uma sensação imediata de energia e organização logo pela manhã. Ao longo do dia, a gardênia suaviza o conjunto antes de descansar em uma base firme de sândalo e almíscar branco.',
        pyramid: [
          { stage: 'Topo', notes: 'Folhas Cítricas e Especiarias Frescas', detail: 'Saída verde, nítida e revigorante desde o primeiro instante.' },
          { stage: 'Corpo', notes: 'Gengibre e Gardênia', detail: 'Toque especiado limpo com suavidade floral discreta.' },
          { stage: 'Fundo', notes: 'Sândalo e Almíscar Branco', detail: 'Base amadeirada macia com sensação prolongada de pele limpa.' }
        ],
        occasions: 'Trabalho, reuniões, academia, compromissos diurnos e dias quentes na cidade.',
        images: ['./assets/products/2000-212-men.png', './assets/products/2000-212-men-real.jpg']
      },
      {
        id: 'perf-2004',
        category: 'perfumes',
        name: 'Malbec (Inspiração Clássica)',
        ref: 'Ref. 2004',
        volume: '50ml',
        price: 50.00,
        shortDesc: 'Madeira encorpada e acorde vínico em carvalho para presença firme e madura.',
        description:
          'Um perfume de personalidade densa, feito para quem aprecia aromas com corpo e história. O acorde vínico macerado em carvalho francês entrega profundidade logo na saída, acompanhado por madeiras secas e especiarias quentes. Com o passar das horas, o cedro, o patchouli e o âmbar firmam um rastro masculino seguro e acolhedor.',
        pyramid: [
          { stage: 'Topo', notes: 'Acorde Vínico e Notas Especiadas', detail: 'Entrada encorpada que remete a barris de carvalho e especiarias.' },
          { stage: 'Corpo', notes: 'Carvalho Francês e Cedro', detail: 'Madeira nobre, seca e estruturada no centro da fragrância.' },
          { stage: 'Fundo', notes: 'Patchouli e Âmbar', detail: 'Finalização quente, terrosa e de ótima fixação na pele.' }
        ],
        occasions: 'Noites mais frescas, jantares, encontros e momentos em que você quer transmitir segurança.',
        images: ['./assets/products/2004-malbec.png', './assets/products/2004-malbec-real.jpg']
      },
      {
        id: 'perf-1979',
        category: 'perfumes',
        name: 'Azzaro Tradicional (Inspiração Azzaro Pour Homme)',
        ref: 'Ref. 1979',
        volume: '50ml',
        price: 50.00,
        shortDesc: 'Fougère clássico de lavanda, anis e musgo de carvalho com assinatura viril.',
        description:
          'Carrega a elegância direta da velha escola, sem artifícios nem modismos passageiros. A lavanda fresca se junta ao anis estrelado e ao manjericão em uma abertura aromática limpa e cheia de caráter. No fundo, o musgo de carvalho, o couro e o vetiver entregam aquela presença clássica de homem bem cuidado.',
        pyramid: [
          { stage: 'Topo', notes: 'Lavanda, Anis Estrelado e Manjericão', detail: 'Abertura herbal e aromática com frescor de barbearia clássica.' },
          { stage: 'Corpo', notes: 'Vetiver e Sândalo', detail: 'Coração amadeirado limpo, seco e equilibrado.' },
          { stage: 'Fundo', notes: 'Musgo de Carvalho e Couro', detail: 'Base clássica, terrosa e firme com rastro inconfundível.' }
        ],
        occasions: 'Dia a dia profissional, eventos sociais tradicionais, pós-barba caprichado e noites amenas.',
        images: ['./assets/products/1979-azzaro.png', './assets/products/1979-azzaro-real.jpg']
      },
      {
        id: 'perf-1978-anais',
        category: 'perfumes',
        name: 'Anaïs Anaïs (Inspiração Cacharel)',
        ref: 'Ref. 1978',
        volume: '50ml',
        price: 50.00,
        shortDesc: 'Jardim delicado de lírio branco, rosa e jasmim em um toque suave de pele.',
        description:
          'Tem a ternura de um jardim pela manhã, quando as flores ainda guardam orvalho. O jacinto e a flor de laranjeira abrem com delicadeza, dando lugar a um buquê macio de lírio branco, rosa e jasmim. Quando assenta, o almíscar suave e o cedro envolvem o corpo como um abraço leve e nostálgico.',
        pyramid: [
          { stage: 'Topo', notes: 'Jacinto e Flor de Laranjeira', detail: 'Saída floral verde e gentil, sem agressividade.' },
          { stage: 'Corpo', notes: 'Lírio Branco, Rosa e Jasmim', detail: 'Coração romântico, puro e de feminilidade serena.' },
          { stage: 'Fundo', notes: 'Almíscar Suave e Cedro', detail: 'Fundo limpo e confortável que acompanha sem invadir o espaço.' }
        ],
        occasions: 'Manhãs tranquilas, passeios ao ar livre, trabalho e momentos em que você prefere suavidade.',
        images: ['./assets/products/1978-anais-anais.png', './assets/products/1978-anais-anais-real.jpg']
      },
      {
        id: 'perf-2001',
        category: 'perfumes',
        name: 'Coco Mademoiselle (Inspiração Chanel)',
        ref: 'Ref. 2001',
        volume: '30ml',
        price: 50.00,
        shortDesc: 'Cítricos radiantes, rosa turca e patchouli limpo com elegância natural.',
        description:
          'Equilibra frescor e sofisticação com uma naturalidade rara. A laranja siciliana e a bergamota iluminam o primeiro contato, logo abraçadas pela delicadeza da rosa turca e do jasmim. Na base, o patchouli limpo se une ao vetiver e à baunilha, deixando um rastro chique que funciona do escritório ao jantar.',
        pyramid: [
          { stage: 'Topo', notes: 'Laranja Siciliana e Bergamota', detail: 'Explosão cítrica vibrante, clara e cheia de frescor.' },
          { stage: 'Corpo', notes: 'Rosa Turca e Jasmim', detail: 'Coração floral refinado que suaviza a transição na pele.' },
          { stage: 'Fundo', notes: 'Patchouli, Vetiver e Baunilha', detail: 'Assinatura chipre moderna, seca e levemente adocicada.' }
        ],
        occasions: 'Reuniões importantes, jantares elegantes, eventos diurnos ou noturnos o ano inteiro.',
        images: ['./assets/products/2001-coco-mademoiselle.png', './assets/products/2001-coco-mademoiselle-real.jpg']
      },
      {
        id: 'perf-2010',
        category: 'perfumes',
        name: 'Creed Aventus (Inspiração Creed)',
        ref: 'Ref. 2010',
        volume: '30ml',
        price: 50.00,
        shortDesc: 'Abacaxi fresco sobre madeira defumada e âmbar para presença de destaque.',
        description:
          'Uma combinação contrastante que chama atenção pela segurança e pelo bom gosto. Abre com o brilho frutado do abacaxi, da bergamota e da groselha preta, trazendo vivacidade imediata. Logo em seguida, o vidoeiro defumado, o musgo de carvalho e o âmbar cinzento assumem o protagonismo com autoridade e longa duração.',
        pyramid: [
          { stage: 'Topo', notes: 'Abacaxi, Bergamota e Groselha Preta', detail: 'Saída frutada nítida, energética e nada enjoativa.' },
          { stage: 'Corpo', notes: 'Vidoeiro Defumado e Patchouli', detail: 'Coração amadeirado levemente esfumaçado e cheio de caráter.' },
          { stage: 'Fundo', notes: 'Musgo de Carvalho e Âmbar Cinzento', detail: 'Rastro nobre, profundo e de presença prolongada.' }
        ],
        occasions: 'Eventos marcantes, reuniões decisivas, noites especiais e ocasiões que pedem assinatura forte.',
        images: ['./assets/products/2010-creed-aventus.png', './assets/products/2010-creed-aventus-real.jpg']
      },
      {
        id: 'perf-2008',
        category: 'perfumes',
        name: 'One Million (Inspiração Paco Rabanne)',
        ref: 'Ref. 2008',
        volume: '30ml',
        price: 50.00,
        shortDesc: 'Canela quente, couro e mandarina para noites intensas e cheias de atitude.',
        description:
          'Feito para quem não passa despercebido quando a noite começa. A mandarina sanguínea e a hortelã dão um choque fresco na saída, preparando terreno para o calor envolvente da canela com toque de rosa. Na pele, o couro louro, o âmbar e as madeiras brancas deixam um rastro sedutor, quente e fácil de reconhecer.',
        pyramid: [
          { stage: 'Topo', notes: 'Mandarina Sanguínea e Hortelã', detail: 'Abertura cítrica doce com frescor picante imediato.' },
          { stage: 'Corpo', notes: 'Canela e Rosa', detail: 'Coração quente e especiado que dá personalidade ao perfume.' },
          { stage: 'Fundo', notes: 'Couro Louro, Âmbar e Madeiras Brancas', detail: 'Base densa, adocicada e marcante para durar a noite toda.' }
        ],
        occasions: 'Baladas, bares, festas noturnas, encontros e noites de clima ameno ou frio.',
        images: ['./assets/products/2008-one-million.png', './assets/products/2008-one-million-real.jpg']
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
      image: './assets/products/sabonete-cachos-225g.png',
      featuredProductId: 'sab-205'
    },
    products: [
      {
        id: 'sab-205',
        category: 'sabao',
        name: 'Sabonete de Cachos de Uva',
        ref: 'Ref. 205',
        volume: '225g',
        price: 25.00,
        shortDesc: 'Esculpido à mão com cordão de banho e perfume doce de uva madura.',
        description:
          'Parece colhido direto do parreiral para enfeitar o seu banheiro antes mesmo do primeiro banho. Os 225g rendem semanas de espuma cremosa e perfume frutado de uva, enquanto o cordão prático permite pendurar a peça no registro para secar com facilidade.',
        specs: ['Peça robusta de 225g de longa duração', 'Cordão integrado para pendurar no box', 'Perfume marcante de uva doce na pele'],
        occasions: 'Para deixar o lavabo das visitas mais charmoso ou dar um presente criativo e cheio de personalidade.',
        images: ['./assets/products/sabonete-cachos-225g.png']
      },
      {
        id: 'sab-206',
        category: 'sabao',
        name: 'Sabonete Líquido Artesanal CSA',
        ref: 'Ref. 206',
        volume: 'Frasco Individual',
        price: 10.00,
        shortDesc: 'Toque perolado e limpeza cremosa que cuida das mãos e do corpo.',
        description:
          'Sabe aquele sabonete que limpa bem sem deixar a pele repuxando depois que você enxágua? Nossa fórmula perolada envolve as mãos e o corpo em uma espuma macia, preservando a hidratação natural com um perfume discreto e agradável.',
        specs: ['Textura perolada que não resseca', 'Uso diário para mãos e corpo', 'Perfume suave com toque de limpeza'],
        occasions: 'Perfeito para a pia do banheiro, a bancada do lavabo ou o banho rápido do dia a dia.',
        images: ['./assets/products/sabonete-liquido-artesanal.png']
      },
      {
        id: 'sab-207',
        category: 'sabao',
        name: 'Geleia de Banho Morango, Uva e Maçã Verde',
        ref: 'Ref. 207',
        volume: '500ml',
        price: 8.00,
        shortDesc: 'Textura divertida que vira espuma farta nas versões Morango, Uva ou Maçã.',
        description:
          'Um convite para sair do banho comum com uma textura macia que desliza na pele e logo se desfaz em espuma generosa. Nos aromas de Morango, Uva ou Maçã Verde, deixa o corpo hidratado e perfumado com cheirinho fresco de fruta.',
        specs: ['Frasco generoso de 500ml com ótimo rendimento', 'Espuma hidratante de toque suave', 'Escolha entre Morango, Uva ou Maçã Verde'],
        occasions: 'Ideal para animar o banho da tarde, agradar crianças e adultos ou renovar a prateleira do box.',
        images: ['./assets/products/geleia-banho-350ml.png']
      },
      {
        id: 'sab-208',
        category: 'sabao',
        name: 'Geleia de Banho Compacta',
        ref: 'Ref. 208',
        volume: '200ml',
        price: 6.00,
        shortDesc: 'O mesmo banho espumante e frutado em frasco prático de 200ml.',
        description:
          'Traz toda a maciez e o perfume frutado da nossa geleia de banho em um tamanho pensado para ir com você a qualquer lugar. Cabe fácil na mala sem fazer volume e garante pele limpa, hidratada e perfumada em poucos minutos.',
        specs: ['Tamanho compacto de 200ml para nécessaire', 'Fórmula suave com espuma cremosa', 'Ótima opção para compor cestas e kits'],
        occasions: 'Feita para a bolsa da academia, viagens de fim de semana ou para montar kits de presente.',
        images: ['./assets/products/geleia-banho-200ml.png']
      },
      {
        id: 'sab-209',
        category: 'sabao',
        name: 'Sabonete Artesanal de Erva-Doce',
        ref: 'Ref. 209',
        volume: '90g',
        price: 5.00,
        shortDesc: 'Barra de glicerina vegetal com frescor clássico e calmante de erva-doce.',
        description:
          'Aquele cheiro limpo de casa cuidada e banho demorado antes de descansar. Feito com glicerina vegetal suave, limpa com delicadeza e acalma os sentidos com a nota fresca e tradicional da erva-doce.',
        specs: ['Glicerina vegetal que respeita a pele', 'Aroma clássico de erva-doce relaxante', 'Barra prática de 90g para o dia a dia'],
        occasions: 'Excelente para o banho noturno antes de dormir e para o uso diário de toda a família.',
        images: ['./assets/products/sabonetes-90g-erva-doce.png']
      },
      {
        id: 'sab-210',
        category: 'sabao',
        name: 'Sabonetinhos Artesanais Lembrancinha',
        ref: 'Ref. 210',
        volume: '10g / un.',
        price: 0.50,
        shortDesc: 'Minissabonetes perfumados de 10g para marcar datas especiais com carinho.',
        description:
          'Pequenos no tamanho, mas cheios de cuidado para receber quem você gosta em momentos importantes. Cada minissabonete entrega um perfume delicado assim que sai da embalagem, deixando uma lembrança útil e gostosa na memória dos convidados.',
        specs: ['R$ 1,00 avulso ou R$ 0,50 a partir de 50 un.', 'Formato compacto de 10g pronto para embalar', 'Perfume delicado que encanta convidados'],
        occasions: 'Pensado para chás de bebê, casamentos, batizados e brindes acolhedores de eventos.',
        images: ['./assets/products/sabonetinhos-10g.png']
      },
      {
        id: 'sab-211',
        category: 'sabao',
        name: 'Sabonete Líquido Perfumado Do Bem (Galão Refil)',
        ref: 'Ref. 211',
        volume: '5 Litros',
        price: 25.00,
        shortDesc: 'Galão econômico de 5 litros com aroma suave para abastecer dispensers.',
        description:
          'Praticidade para quem precisa manter banheiros e lavatórios sempre abastecidos sem abrir mão da qualidade artesanal. O galão de 5 litros rende dezenas de recargas, limpando bem as mãos com perfume leve e agradável para quem passa pelo espaço.',
        specs: ['Embalagem econômica de 5 litros', 'Alto rendimento para recarga de dispensers', 'Fragrância suave que agrada a todos'],
        occasions: 'Indispensável para clínicas, restaurantes, escritórios, comércios e famílias grandes.',
        images: ['./assets/products/sabonete-liquido-5l.png']
      },
      {
        id: 'sab-212',
        category: 'sabao',
        name: 'Kit Para Presente (Geleia de Banho + Sabonete)',
        ref: 'Ref. 212',
        volume: 'Kit 2 peças',
        price: 15.00,
        shortDesc: 'Caixa decorada com visor unindo Geleia de Banho e sabonete em barra.',
        description:
          'Um presente sem erro quando você quer demonstrar atenção com bom gosto e praticidade. Já chega montado na caixa com visor que valoriza as cores das peças, combinando o banho espumante da geleia com o carinho do sabonete em barra.',
        specs: ['Caixa presenteável decorada com visor', 'Combina 1 Geleia de Banho + 1 sabonete', 'Pronto para entregar sem precisar embalar'],
        occasions: 'Pronto para aniversários, amigo secreto, agradecimentos e visitas inesperadas.',
        images: ['./assets/products/kit-presente.png']
      },
      {
        id: 'sab-213',
        category: 'sabao',
        name: 'Kit Aconchego (Bandeja, Vaso e Vela)',
        ref: 'Ref. 213',
        volume: 'Kit 3 peças',
        price: 35.00,
        shortDesc: 'Trio artesanal com bandeja, mini vaso seco e vela para perfumar o lar.',
        description:
          'Mais do que um objeto decorativo, é um convite para desacelerar assim que você entra no ambiente. A bandeja artesanal organiza o conjunto com naturalidade, enquanto o arranjo seco e a vela aromática levam calor visual e perfume suave ao espaço.',
        specs: ['Conjunto coordenado de 3 peças artesanais', 'Decora e perfuma sem esforço', 'Presente marcante para inauguração ou datas'],
        occasions: 'Perfeito para mesinhas de cabeceira, aparadores, lavabos ou presentes de casa nova.',
        images: ['./assets/products/kit-aconchego.png']
      },
      {
        id: 'sab-214',
        category: 'sabao',
        name: 'Vela Perfumada Artesanal',
        ref: 'Ref. 214',
        volume: '120ml',
        price: 15.00,
        shortDesc: 'Vela feita em pequenos lotes em pote de vidro com queima limpa e suave.',
        description:
          'Acender essa vela no fim da tarde muda o clima do cômodo sem pesar no ar. Produzida em pequenos lotes no pote de vidro de 120ml com tampa, oferece queima uniforme e libera um perfume acolhedor que preenche o ambiente aos poucos.',
        specs: ['Pote de vidro 120ml reutilizável com tampa', 'Queima limpa e difusão gradual', 'Produção artesanal em pequenos lotes'],
        occasions: 'Ideal para acompanhar leituras, jantares tranquilos ou momentos de descanso no quarto.',
        images: ['./assets/products/vela-perfumada-120ml.png']
      },
      {
        id: 'sab-215',
        category: 'sabao',
        name: 'Base Glicerinada Vegetal CSA',
        ref: 'Ref. 215',
        volume: '1kg',
        price: 50.00,
        shortDesc: 'Barra de 1kg com derretimento uniforme, brilho e ótima fixação de aroma.',
        description:
          'A confiança da nossa bancada agora disponível para a sua produção artesanal ganhar acabamento profissional. Derrete por igual sem perder transparência ou brilho, segurando muito bem a essência para que suas barras saiam da forma macias e perfumadas.',
        specs: ['Barra de 1kg de base vegetal pura', 'Excelente retenção de corantes e essências', 'Acabamento liso e brilhante ao desenformar'],
        occasions: 'Feita para saboeiros artesanais, ateliês criativos e quem produz lembrancinhas em série.',
        images: ['./assets/products/base-glicerinada-1kg.png']
      },
      {
        id: 'sab-216',
        category: 'sabao',
        name: 'Glicerina Bidestilada Vegetal Pura',
        ref: 'Ref. 216',
        volume: '1 Litro',
        price: 60.00,
        shortDesc: 'Glicerina vegetal pura em frasco de 1L para cosméticos, sabões e extratos.',
        description:
          'Ingrediente limpo e confiável para dar umectação e toque sedoso às suas próprias criações. Por ser vegetal e bidestilada, entra com segurança em formulações de sabonetes, extratos glicólicos e hidratantes artesanais sem interferir no aroma final.',
        specs: ['Grau puro vegetal bidestilado de 1 litro', 'Alto poder umectante em formulações', 'Versátil para sabonetes, extratos e cremes'],
        occasions: 'Essencial para formuladores de cosmética natural, saboaria autoral e ateliês de insumos.',
        images: ['./assets/products/glicerina-bidestilada-1l.png']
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
      image: './assets/products/lava-roupas-5l.png',
      featuredProductId: 'limp-308'
    },
    products: [
      {
        id: 'limp-305',
        category: 'limpeza',
        name: 'Perfume para Casa Borrifador',
        ref: 'Ref. 305',
        volume: '500ml',
        price: 15.00,
        shortDesc: 'Perfume pronto para borrifar e deixar a casa acolhedora em segundos.',
        description:
          'Basta algumas borrifadas ao fim do dia para mudar o clima do ambiente. O aroma se espalha de forma leve pelas cortinas, sofás e roupas de cama, trazendo aquela sensação gostosa de casa arrumada e pronta para descansar.',
        specs: ['Pronto para usar em borrifador 500ml', 'Perfuma o ar e tecidos sem manchar', 'Aroma aconchegante e duradouro'],
        occasions: 'Depois da faxina, antes de receber visitas ou logo ao abrir o quarto para dormir.',
        images: ['./assets/products/perfume-casa-500ml.png']
      },
      {
        id: 'limp-306',
        category: 'limpeza',
        name: 'Flotador Multiuso Borrifador',
        ref: 'Ref. 306',
        volume: '500ml',
        price: 15.00,
        shortDesc: 'Limpa gordura e manchas difíceis sem esfregar, direto no borrifador.',
        description:
          'Sabe aquela marca de mão no estofado ou a gordura que insiste em ficar na bancada? Você borrifa, espera alguns instantes e passa o pano: a sujeira solta da superfície sem exigir força nem enxágue pesado.',
        specs: ['Solta gordura e manchas rapidamente', 'Seguro para estofados e plásticos', 'Frasco 500ml prático para ter à mão'],
        occasions: 'Para respingos na cozinha, manchas no sofá, plásticos, portas e limpeza rápida do dia.',
        images: ['./assets/products/flotador-multiuso-500ml.png']
      },
      {
        id: 'limp-307',
        category: 'limpeza',
        name: 'Perfume para Casa Desinfetante',
        ref: 'Ref. 307',
        volume: '5 Litros',
        price: 14.00,
        shortDesc: 'Higieniza pisos e banheiros com perfume de casa limpa que dura horas.',
        description:
          'Pensado para quem gosta de passar o pano e sentir o frescor tomando conta dos cômodos por muito mais tempo. No galão de 5 litros, ele entrega higienização firme para toda a casa com uma economia que você sente no fim do mês.',
        specs: ['Galão econômico de 5 litros', 'Desinfeta e neutraliza odores', 'Perfume prolongado após a secagem'],
        occasions: 'Na faxina pesada de pisos frios, banheiros, quintais e áreas com circulação da família.',
        images: ['./assets/products/perfume-casa-5l-desinfetante.png']
      },
      {
        id: 'limp-308',
        category: 'limpeza',
        name: 'Lava Roupas Artesanal CSA',
        ref: 'Ref. 308',
        volume: '5 Litros',
        price: 25.00,
        shortDesc: 'Lava fundo sem castigar o tecido, com o rendimento do galão de 5 litros.',
        description:
          'Feito para dar conta da pilha de roupas da semana sem desbotar nem endurecer as peças que você mais usa. Ele remove a sujeira do dia a dia respeitando as fibras do tecido e deixa tudo limpo com um perfume discreto e agradável.',
        specs: ['Limpeza profunda que preserva o tecido', 'Rende dezenas de máquinas em 5 litros', 'Tira sujeiras comuns sem agredir as cores'],
        occasions: 'Lavagens semanais de roupas de uso diário, uniformes, jeans e peças da família toda.',
        images: ['./assets/products/lava-roupas-5l.png']
      },
      {
        id: 'limp-309',
        category: 'limpeza',
        name: 'Amaciante Bem Fofo',
        ref: 'Ref. 309',
        volume: '1 Litro',
        price: 5.00,
        shortDesc: 'Toque macio e cheiro de roupa bem cuidada em versão prática de 1 litro.',
        description:
          'Para quem faz questão daquela toalha gostosa de usar e da camiseta que já sai do varal macia ao toque. Na medida certa de 1 litro — nas versões azul ou rosa —, perfuma com suavidade e facilita na hora de passar.',
        specs: ['Deixa as fibras soltas e macias', 'Disponível nas versões azul e rosa', 'Tamanho compacto de 1 litro'],
        occasions: 'No enxágue diário de roupas leves, enxoval infantil e peças que pedem maciez extra.',
        images: ['./assets/products/bem-fofo-1l.png']
      },
      {
        id: 'limp-310',
        category: 'limpeza',
        name: 'Bem Fofo Amaciante Galão',
        ref: 'Ref. 310',
        volume: '5 Litros',
        price: 20.00,
        shortDesc: 'Maciez e perfume duradouro em galão de 5 litros para o enxoval da casa.',
        description:
          'Quando a máquina não para, o galão de 5 litros garante que nunca falte aquele cuidado no último enxágue. Suas roupas de cama e banho ficam encorpadas, gostosas ao toque e com um cheirinho acolhedor que acompanha a semana inteira.',
        specs: ['Alto rendimento no galão de 5 litros', 'Perfume suave que permanece nos tecidos', 'Ajuda a reduzir o amassado no varal'],
        occasions: 'Lavagens volumosas de lençóis, toalhas de banho, edredons e roupas da família.',
        images: ['./assets/products/bem-fofo-5l.png']
      },
      {
        id: 'limp-311',
        category: 'limpeza',
        name: 'Sabão Neutro Líquido',
        ref: 'Ref. 311',
        volume: '1 Litro',
        price: 4.00,
        shortDesc: 'Corta a gordura da louça com eficiência e cuida das suas mãos.',
        description:
          'Aquele parceiro honesto da pia que não deixa gordura para trás e não castiga a pele mesmo quando a pilha de pratos é grande. Com fórmula neutra em frasco de 1 litro, também vai bem na limpeza leve de bancadas e superfícies.',
        specs: ['Alto poder desengordurante na louça', 'Fórmula neutra que não resseca as mãos', 'Ótimo custo-benefício em 1 litro'],
        occasions: 'Na lavagem diária de louças, panelas, talheres e limpeza rápida da cozinha.',
        images: ['./assets/products/sabao-neutro-1l.png']
      },
      {
        id: 'limp-312',
        category: 'limpeza',
        name: 'Detergente de Álcool',
        ref: 'Ref. 312',
        volume: '5 Litros',
        price: 15.00,
        shortDesc: 'Desengordura rápido e seca sem manchar vidros, inox e louças.',
        description:
          'A combinação com álcool acelera o trabalho pesado: a gordura dissolve na primeira passada e a superfície seca depressa, sem aquela película opaca. Ideal para deixar copos, talheres e bancadas de inox brilhando sem precisar enxugar tudo depois.',
        specs: ['Secagem rápida sem deixar manchas', 'Brilho imediato em vidros e inox', 'Galão econômico de 5 litros'],
        occasions: 'Limpeza de louças engorduradas, fogões, vidros, espelhos e superfícies de inox.',
        images: ['./assets/products/detergente-alcool-5l.png']
      },
      {
        id: 'limp-313',
        category: 'limpeza',
        name: 'Sabão em Barra Ecológico',
        ref: 'Ref. 313',
        volume: '100g',
        price: 2.00,
        shortDesc: 'Barra artesanal firme para tirar manchas difíceis com consciência.',
        description:
          'Feito do jeito tradicional, com massa firme que não derrete à toa na saboneteira. Ele encara golas encardidas, panos de prato engordurados e panelas difíceis com eficiência de verdade e menos impacto no dia a dia.',
        specs: ['Produção artesanal e ecológica', 'Não derrete fácil e rende muito', 'Potente contra manchas e gordura'],
        occasions: 'Pré-lavagem de roupas claras, panos de prato, meias e utensílios na área de serviço.',
        images: ['./assets/products/sabao-barra-100g.png']
      },
      {
        id: 'limp-314',
        category: 'limpeza',
        name: 'Flotador Multiuso Concentrado Bem Clean',
        ref: 'Ref. 314',
        volume: '5 Litros',
        price: 50.00,
        shortDesc: 'Concentrado industrial de 5 litros para limpeza a seco e desengraxe.',
        description:
          'Quando a limpeza pede rendimento profissional, a bombona de 5 litros do Bem Clean resolve sem desperdiçar produto. Diluído conforme a necessidade, ele solta sujeira impregnada de estofados, tapetes e superfícies sem encharcar.',
        specs: ['Fórmula concentrada de altíssimo rendimento', 'Ideal para limpeza a seco e extratoras', 'Remove gordura e sujeira incrustada'],
        occasions: 'Higienização a seco de sofás, carpetes, interiores automotivos e limpeza pesada comercial.',
        images: ['./assets/products/flotador-bem-clean-5l.png']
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
      image: './assets/products/lava-auto-5l.png',
      featuredProductId: 'auto-405'
    },
    products: [
      {
        id: 'auto-405',
        category: 'automotiva',
        name: 'Lava Auto Shampoo Automotivo',
        ref: 'Ref. 405',
        volume: '5 Litros',
        price: 25.00,
        shortDesc: 'Espuma densa com pH balanceado que limpa o carro protegendo o brilho.',
        description:
          'Para lavar o carro no fim de semana com gosto, vendo a espuma espessa deslizar pela lataria sem arranhar. O pH balanceado tira a poeira e a maresia do caminho preservando o verniz e a cera que você já aplicou.',
        specs: ['pH balanceado que não remove a cera', 'Espuma densa e lubrificada contra riscos', 'Bombona de 5 litros concentrada'],
        occasions: 'Lavagens semanais de carros e motos em casa, garagens ou lava-rápidos.',
        images: ['./assets/products/lava-auto-5l.png']
      },
      {
        id: 'auto-406',
        category: 'automotiva',
        name: 'Bem Mol Desincrustante Pesado',
        ref: 'Ref. 406',
        volume: '5 Litros',
        price: 40.00,
        shortDesc: 'Força bruta contra graxa, barro e sujeira mineral em chassis e pisos.',
        description:
          'Feito para onde sabão comum não dá conta. Em motores, rodas, chassis ou pisos de oficina, ele quebra a crosta de óleo, graxa e terra pesada com rapidez, devolvendo o aspecto limpo sem exigir horas de escovação.',
        specs: ['Remove graxa pesada e crostas minerais', 'Ação rápida que reduz o esforço manual', 'Galão de 5 litros para uso intenso'],
        occasions: 'Lavagem de motores, caixas de roda, caminhões, máquinas agrícolas e pisos industriais.',
        images: ['./assets/products/bem-mol-5l.png']
      }
    ]
  }
];
