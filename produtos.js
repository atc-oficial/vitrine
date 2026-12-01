// =========================================================================
// CADASTRO DE PRODUTOS DA VITRINE
// -------------------------------------------------------------------------
// Para adicionar ou editar um item:
// 1. Substitua o campo "link" pelo seu link oficial de afiliado.
// 2. (Opcional) Coloque uma imagem na pasta /img e informe ex: "./img/livro.jpg".
//    Se deixar "", aparece automaticamente um ícone temático da categoria.
// 3. Evite colocar preços fixos na descrição (regra da Amazon Associados).
// =========================================================================

const PRODUTOS = [
  {
    nome: "Drone DJI Mini 4 Pro Standard (Com tela) BR - DJI042",
    categoria: "Drones",
    loja: "Amazon",
    descricao: "Tecnologia profissional em um design ultracompacto: O drone mini mais avançado da DJI, combinando recursos de ponta com portabilidade, ideal tanto para iniciantes quanto para criadores experientes.",
    imagem: "img/drone1.jpg",
    link: "https://link.amazon/B0ecsezMA",
    textoBotao: "Conferir preço na Amazon"
  },
  {
    nome: "DJI Neo 2 Fly More Combo (com controle RC-N3)",
    categoria: "Drones",
    loja: "Amazon",
    descricao: "Drone de 151 g com proteção total nas hélices, decolagem e pouso na palma da mão, controle por gestos e ActiveTrack. O combo já vem com controle remoto e baterias extras.",
    imagem: "img/drone-dji-neo-2-fly-more.jpg",
    link: "https://www.amazon.com.br/dp/B0FJ1STVP4?tag=atcoficial-20",
    textoBotao: "Conferir preço na Amazon"
  },
  {
    nome: "Potensic ATOM 2 Fly More Combo — 4K, gimbal 3 eixos",
    categoria: "Drones",
    loja: "Amazon",
    descricao: "Abaixo de 249 g, vídeo 4K HDR estabilizado por gimbal de 3 eixos, transmissão de até 10 km e três baterias (cerca de 96 min de voo). Alternativa mais em conta ao Mini 4 Pro.",
    imagem: "img/drone-potensic-atom-2.jpg",
    link: "https://www.amazon.com.br/dp/B0GT8T8XB1?tag=atcoficial-20",
    textoBotao: "Conferir preço na Amazon"
  },
  {
    nome: "Regulamento de Tráfego Aéreo VFR e IFR (ICA 100-12) — Denis Bianchini",
    categoria: "Livros ANAC",
    loja: "Amazon",
    descricao: "Todo o conteúdo de Regulamento exigido pela ANAC para Piloto Privado e Comercial: regras VFR e IFR, espaço aéreo, serviço de controle de tráfego aéreo, plano de voo e fraseologia.",
    imagem: "img/livro-regulamento-trafego-aereo.jpg",
    link: "https://www.amazon.com.br/dp/8590131491?tag=atcoficial-20",
    textoBotao: "Conferir preço na Amazon"
  },
  {
    nome: "Simulado de Provas para Piloto Privado — Denis Bianchini",
    categoria: "Livros ANAC",
    loja: "Amazon",
    descricao: "Provas no mesmo formato da prova teórica da ANAC, para treinar todas as matérias de Piloto Privado e chegar no dia da prova sem surpresa.",
    imagem: "img/livro-simulado-piloto-privado.jpg",
    link: "https://www.amazon.com.br/dp/8590131440?tag=atcoficial-20",
    textoBotao: "Conferir preço na Amazon"
  },
  {
    nome: "Teoria de Voo — Aviões (Piloto Privado e Comercial)",
    categoria: "Livros ANAC",
    loja: "Amazon",
    descricao: "Conteúdo programático da ANAC explicado de forma simples: estrutura do avião, forças que atuam em voo, controles, estabilidade, subida, cruzeiro e descida.",
    imagem: "img/livro-teoria-de-voo.jpg",
    link: "https://www.amazon.com.br/dp/8590131459?tag=atcoficial-20",
    textoBotao: "Conferir preço na Amazon"
  },
  {
    nome: "Navegação Visual para Piloto Privado — Denis Bianchini",
    categoria: "Livros ANAC",
    loja: "Amazon",
    descricao: "A matéria que mais assusta no Piloto Privado, explicada com muitas figuras: cartas, proas e rumos, computador de voo e aplicação prática da navegação visual.",
    imagem: "img/livro-navegacao-visual.jpg",
    link: "https://www.amazon.com.br/dp/8590131467?tag=atcoficial-20",
    textoBotao: "Conferir preço na Amazon"
  },
  {
    nome: "Meteorologia para Piloto — Piloto Privado e Comercial (eBook Kindle)",
    categoria: "Livros ANAC",
    loja: "Amazon",
    descricao: "Meteorologia aeronáutica de forma prática, cobrindo os pontos exigidos pela ANAC para Piloto Privado e Comercial. Versão digital para ler no Kindle ou no celular.",
    imagem: "img/livro-meteorologia-piloto.jpg",
    link: "https://www.amazon.com.br/dp/B079H3GDMH?tag=atcoficial-20",
    textoBotao: "Conferir preço na Amazon"
  },
  {
    nome: "Aviation English — Student's Book (Macmillan)",
    categoria: "Inglês Aeronáutico",
    loja: "Amazon",
    descricao: "Curso de comunicação em inglês para pilotos e controladores de voo, pensado para atingir e manter o nível 4 de proficiência da ICAO. Acompanha CD-ROM.",
    imagem: "img/livro-aviation-english.jpg",
    link: "https://www.amazon.com.br/dp/0230027571?tag=atcoficial-20",
    textoBotao: "Conferir preço na Amazon"
  },
  {
    nome: "Inglês para Aviação — guia de estudos (manutenção de aeronaves)",
    categoria: "Inglês Aeronáutico",
    loja: "Amazon",
    descricao: "Guia de inglês técnico para estudantes e profissionais de manutenção: leitura de manuais, relato de panes e registro das ações de manutenção na aeronave.",
    imagem: "img/livro-ingles-para-aviacao.jpg",
    link: "https://www.amazon.com.br/dp/8544413080?tag=atcoficial-20",
    textoBotao: "Conferir preço na Amazon"
  },

  // ---------------- SIMULAÇÃO DE VOO ----------------
  {
    nome: "Thrustmaster T.Flight Hotas X — manche + manete",
    categoria: "Simulação de Voo",
    loja: "Amazon",
    descricao: "O kit de entrada mais vendido para simulador: manche com 5 eixos, 12 botões programáveis e manete de potência destacável. Ótimo para começar no MSFS e no X-Plane.",
    imagem: "img/sim-thrustmaster-hotas-x.jpg",
    link: "https://www.amazon.com.br/dp/B001CXYMFS?tag=atcoficial-20",
    textoBotao: "Conferir preço na Amazon"
  },
  {
    nome: "Logitech G Extreme 3D Pro — joystick",
    categoria: "Simulação de Voo",
    loja: "Amazon",
    descricao: "Joystick clássico com torção para o leme, chapéu de 8 direções e acelerador na base. Simples, resistente e com milhares de avaliações positivas.",
    imagem: "img/sim-logitech-extreme-3d-pro.jpg",
    link: "https://www.amazon.com.br/dp/B00009OY9U?tag=atcoficial-20",
    textoBotao: "Conferir preço na Amazon"
  },
  {
    nome: "Thrustmaster TCA Sidestick Airbus Edition",
    categoria: "Simulação de Voo",
    loja: "Amazon",
    descricao: "Réplica do sidestick do Airbus A320neo. Para quem quer voar a linha aérea no simulador com a mesma lógica de comandos da cabine real.",
    imagem: "img/sim-tca-sidestick-airbus.jpg",
    link: "https://www.amazon.com.br/dp/B086J5Y814?tag=atcoficial-20",
    textoBotao: "Conferir preço na Amazon"
  },
  {
    nome: "Honeycomb Alpha Flight Controls — Yoke & Switch Panel",
    categoria: "Simulação de Voo",
    loja: "Amazon",
    descricao: "Manche tipo yoke com eixo de aço e 180° de giro, botão PTT, chapéu de 8 vias e painel de magnetos, luzes e trem. Referência para quem voa aviação geral.",
    imagem: "img/sim-honeycomb-alpha-yoke.jpg",
    link: "https://www.amazon.com.br/dp/B07GX539NC?tag=atcoficial-20",
    textoBotao: "Conferir preço na Amazon"
  },
  {
    nome: "Logitech G Pro Flight Rudder Pedals — pedais de leme",
    categoria: "Simulação de Voo",
    loja: "Amazon",
    descricao: "Pedais de leme autocentralizados com freio diferencial nos dedos e tensão ajustável. Deixa decolagem, pouso com vento cruzado e táxi muito mais realistas.",
    imagem: "img/sim-logitech-pedais-leme.jpg",
    link: "https://www.amazon.com.br/dp/B07R21FJD8?tag=atcoficial-20",
    textoBotao: "Conferir preço na Amazon"
  },
  {
    nome: "Flight Multi Panel — painel de piloto automático",
    categoria: "Simulação de Voo",
    loja: "Amazon",
    descricao: "Painel físico de piloto automático com seletores de altitude, velocidade, proa e razão de subida, além de flaps e compensador. Ideal para treinar procedimentos IFR.",
    imagem: "img/sim-flight-multi-panel.jpg",
    link: "https://www.amazon.com.br/dp/B01LWRNBI0?tag=atcoficial-20",
    textoBotao: "Conferir preço na Amazon"
  },

  // ---------------- PERIFÉRICOS / SETUP DE ESTUDO ----------------
  {
    nome: "Headset Havit H2002d com microfone",
    categoria: "Headsets",
    loja: "Amazon",
    descricao: "Um dos headsets mais bem avaliados da Amazon, com quase 28 mil avaliações. Bom para ouvir fraseologia, treinar a escuta de inglês e usar no VATSIM/IVAO.",
    imagem: "img/headset-havit-h2002d.jpg",
    link: "https://www.amazon.com.br/dp/B07Y2G7VX5?tag=atcoficial-20",
    textoBotao: "Conferir preço na Amazon"
  },
  {
    nome: "Headset sem fio Redragon Zeus Pro (H510-PRO)",
    categoria: "Headsets",
    loja: "Amazon",
    descricao: "Sem fio, com som surround 7.1 virtual e microfone removível. Leve e confortável para longas sessões de voo no simulador ou de estudo.",
    imagem: "img/headset-redragon-zeus-pro.jpg",
    link: "https://www.amazon.com.br/dp/B0CNKVYLF5?tag=atcoficial-20",
    textoBotao: "Conferir preço na Amazon"
  },
  {
    nome: "Mouse sem fio Logitech G305 LIGHTSPEED",
    categoria: "Periféricos",
    loja: "Amazon",
    descricao: "Sensor HERO preciso, conexão sem atraso e pilha que dura meses. Compacto, bom para levar com o notebook para o curso ou para o órgão.",
    imagem: "img/mouse-logitech-g305.jpg",
    link: "https://www.amazon.com.br/dp/B07GPRWFC5?tag=atcoficial-20",
    textoBotao: "Conferir preço na Amazon"
  },
  {
    nome: "Mouse sem fio Logitech M330 SILENT",
    categoria: "Periféricos",
    loja: "Amazon",
    descricao: "Clique cerca de 90% mais silencioso e bateria de até 18 meses. Perfeito para estudar à noite ou em biblioteca sem incomodar ninguém.",
    imagem: "img/mouse-logitech-m330.jpg",
    link: "https://www.amazon.com.br/dp/B01JPOLKDW?tag=atcoficial-20",
    textoBotao: "Conferir preço na Amazon"
  },
  {
    nome: "Teclado mecânico Redragon Kumara ABNT2",
    categoria: "Periféricos",
    loja: "Amazon",
    descricao: "Teclado mecânico compacto (sem teclado numérico) no padrão brasileiro ABNT2, com ç e acentos no lugar certo. Sobra espaço na mesa para o manche.",
    imagem: "img/teclado-redragon-kumara.jpg",
    link: "https://www.amazon.com.br/dp/B08F2XPY3W?tag=atcoficial-20",
    textoBotao: "Conferir preço na Amazon"
  },
  {
    nome: "Mousepad HyperX Pulsefire XL (90 × 42 cm)",
    categoria: "Periféricos",
    loja: "Amazon",
    descricao: "Mousepad extra grande que cobre a mesa: cabe teclado, mouse e ainda a base do joystick sem escorregar.",
    imagem: "img/mousepad-hyperx-xl.jpg",
    link: "https://www.amazon.com.br/dp/B09TZTSX68?tag=atcoficial-20",
    textoBotao: "Conferir preço na Amazon"
  },
  {
    nome: "Monitor LG 27\" IPS Full HD 100 Hz (27MS500)",
    categoria: "Monitores",
    loja: "Amazon",
    descricao: "Tela grande de 27\" com painel IPS e cores fiéis. Boa para estudar cartas e PDFs lado a lado e para voar no simulador sem gastar muito.",
    imagem: "img/monitor-lg-27ms500.jpg",
    link: "https://www.amazon.com.br/dp/B0D8DBW4NW?tag=atcoficial-20",
    textoBotao: "Conferir preço na Amazon"
  },
  {
    nome: "Monitor LG UltraGear 27\" IPS 180 Hz (27GS60F)",
    categoria: "Monitores",
    loja: "Amazon",
    descricao: "180 Hz, 1 ms e compatível com G-SYNC/FreeSync: imagem muito mais fluida nas curvas e no pouso dentro do simulador.",
    imagem: "img/monitor-lg-ultragear-27gs60f.jpg",
    link: "https://www.amazon.com.br/dp/B0DB6DF87Y?tag=atcoficial-20",
    textoBotao: "Conferir preço na Amazon"
  }
];
