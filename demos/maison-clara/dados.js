// DEMONSTRAÇÃO com dados fictícios: doces finos, visual sóbrio.
window.CONFEITARIA = {
  nome: "Maison Clara Doces Finos",
  marca: { antes: "Maison", destaque: "Clara", slogan: "doces finos" },
  saudacao: "Olá, Clara!",
  whatsapp: "5531900000002",
  telefone: "(31) 90000-0002",
  cidade: "Belo Horizonte, MG",
  tituloPagina: "Maison Clara | Doces finos e bolos para eventos",
  descricao: "Doces finos, bolos e mesas para casamentos, aniversários e eventos. Orçamento pelo WhatsApp.",
  cores: {
    fundo: "#faf7f2", fundoEscuro: "#e8e0d2", principal: "#d9c7a3", principalClaro: "#f1ebe0",
    destaque: "#9c7a3c", destaqueEscuro: "#7a5d2a", titulos: "#2f3a2f", texto: "#444a44"
  },
  fontes: { logo: "Great Vibes", titulos: "Playfair Display", texto: "Raleway" },
  inicio: {
    selo: "Doces finos · casamentos e eventos",
    titulo: "Doces que fazem parte",
    tituloDestaque: "da memória do seu evento",
    texto: "Bombons, macarons e bolos feitos à mão com chocolate nobre e acabamento delicado, para casamentos, aniversários e celebrações especiais.",
    botao: "Solicitar orçamento",
    nota: "Atendemos Belo Horizonte e região",
    imagem: { arquivo: "../../modelo/img/mesa-festa", alt: "Mesa com bolo decorado com flores, macarons, trufas e doces finos" }
  },
  sobre: {
    titulo: "Sobre a Maison,",
    tituloDestaque: "feita à mão, peça por peça",
    texto: "A Clara é confeiteira formada em gastronomia e há dez anos assina mesas de doces para eventos. Cada peça é feita sob encomenda, em pequenas quantidades.",
    vantagens: [
      { icone: "🍫", texto: "Chocolate belga" },
      { icone: "🎀", texto: "Na paleta do evento" },
      { icone: "🥂", texto: "Degustação para noivos" }
    ],
    imagem: { arquivo: "../../modelo/img/bolo-velas", alt: "Bolo decorado ao lado de macarons e trufas" }
  },
  cardapio: {
    titulo: "Bolos para eventos",
    subtitulo: "Preços por quilo. Decoração personalizada sob consulta.",
    unidade: "/kg",
    bolos: [
      { nome: "Pistache com frutas vermelhas", descricao: "Massa de pistache, creme de mascarpone e geleia artesanal.", preco: 185, destaque: "Assinatura da casa",
        imagem: { arquivo: "../../modelo/img/mesa-festa", alt: "Bolo decorado com flores e frutas vermelhas" } },
      { nome: "Chocolate 70%", descricao: "Massa úmida de cacau, ganache meio amargo e crocante de avelã.", preco: 165, destaque: "", icone: "🍫" },
      { nome: "Limão siciliano", descricao: "Massa leve, curd de limão e merengue maçaricado.", preco: 155, destaque: "", icone: "🍋" }
    ],
    extrasTitulo: "Doces finos (cento)",
    extras: [
      { nome: "Bombons de licor e frutas", preco: 420 },
      { nome: "Macarons sortidos", preco: 380 },
      { nome: "Camafeus de nozes", preco: 360 },
      { nome: "Trufas de champanhe", preco: 340 }
    ]
  },
  depoimentos: {
    titulo: "Quem celebrou com a Maison",
    lista: [
      { texto: "A mesa de doces do nosso casamento foi elogiada por todos os convidados. Sabor e beleza impecáveis.", nome: "Fernanda e André", detalhe: "casamento" },
      { texto: "Os bombons para o evento da empresa chegaram embalados um a um, perfeitos.", nome: "Luciana", detalhe: "evento corporativo" },
      { texto: "O bolo de pistache foi o assunto da festa de 15 anos.", nome: "Regina", detalhe: "mãe da Isabela" }
    ]
  },
  encomendar: {
    titulo: "Como solicitar",
    passos: [
      { titulo: "Envie a data", texto: "e o número de convidados pelo WhatsApp." },
      { titulo: "Receba a proposta", texto: "com sugestões de cardápio e valores." },
      { titulo: "Agende a degustação", texto: "e confirme a reserva da data." }
    ],
    botao: "Falar com a Maison"
  },
  rodape: "Doces finos para eventos"
};
