/*
  DADOS DA CONFEITARIA
  ====================
  Este é o ÚNICO arquivo que você precisa editar para criar o site de uma nova cliente.
  Troque os textos entre aspas, mantendo as vírgulas e chaves no lugar.
  Exemplo: Doces da Jacy Figueiredo, que deu a ideia do projeto.
  Sabores, preços e depoimentos ainda são de exemplo: confirme antes de usar.

  Dicas:
  - whatsapp: só números, com 55 + DDD + número. Ex.: "5561983379485".
  - preco: número sem "R$". Ex.: 95 ou 9.5
  - destaque: deixe "" (vazio) para não mostrar a etiqueta no bolo.
  - Qualquer texto deixado "" (vazio) some do site.
  - Bolo sem foto: apague a linha "imagem" dele; aparece o "icone" no lugar.
  - imagem.arquivo: caminho SEM o final. O site procura 4 versões:
      arquivo-800.webp, arquivo-1600.webp, arquivo-800.jpg, arquivo-1600.jpg
*/
window.CONFEITARIA = {
  // Identidade
  nome: "Doces da Jacy Figueiredo",
  marca: { antes: "Doces", destaque: "da Jacy", slogan: "Jacy Figueiredo" },  // logo no topo (2 linhas)
  saudacao: "Olá, Jacy!",                               // início das mensagens no WhatsApp

  // Contato
  whatsapp: "5561983379485",
  telefone: "(61) 98337-9485",                          // como aparece escrito no site
  cidade: "Brasília, DF",

  // Google e compartilhamento
  tituloPagina: "Doces da Jacy Figueiredo | Bolos e doces para festas",
  descricao: "Bolos e doces artesanais feitos sob encomenda pela Jacy Figueiredo. Encomende pelo WhatsApp.",

  // Cores (use códigos de cor, ex.: "#f7c6d4")
  cores: {
    fundo: "#fff7f8",          // fundo geral da página
    fundoEscuro: "#f8dfe6",    // bordas suaves
    principal: "#f9c9d6",      // mancha atrás da foto, bordas
    principalClaro: "#fdebf0", // fundos claros de seção
    destaque: "#e5487d",       // botões, logo, corações, etiquetas
    destaqueEscuro: "#c5305f", // preços e links
    titulos: "#2a1c22",        // títulos e rodapé
    texto: "#5a4a50"           // texto comum
  },

  // Fontes do Google Fonts (nome exato da fonte)
  fontes: { logo: "Dancing Script", titulos: "Playfair Display", texto: "Nunito" },

  // Primeira dobra
  inicio: {
    selo: "Bolos e doces artesanais",
    titulo: "Momentos especiais",
    tituloDestaque: "merecem doces únicos!",          // parte do título em cor de destaque
    texto: "Bolos e doces feitos sob encomenda, com ingredientes frescos e muito carinho, para a sua festa ficar do jeitinho que você sonhou.",
    botao: "Peça pelo WhatsApp",
    nota: "Encomendas em Brasília, direto com a Jacy",  // linha pequena abaixo do botão
    imagem: {
      arquivo: "img/bolo-velas",
      alt: "Bolo de aniversário com cobertura creme, confeitos rosa e amarelos e velinhas acesas, ao lado de macarons e trufas"
    }
  },

  sobre: {
    titulo: "Muito mais que bolos,",
    tituloDestaque: "criamos memórias afetivas!",
    texto: "Sou a Jacy Figueiredo. Cada bolo é feito à mão, para a sua data, nada fica pronto na prateleira. Do primeiro aninho ao casamento, eu adoço os momentos mais importantes da sua família.",
    vantagens: [  // use textos curtos (até 4 palavras)
      { icone: "🎂", texto: "Feito sob encomenda" },
      { icone: "🎨", texto: "Decoração do seu tema" },
      { icone: "🍓", texto: "Ingredientes frescos" }
    ],
    imagem: {
      arquivo: "img/sobre-confeiteira",   // foto quadrada; em .webp pode ter fundo transparente
      alt: "A confeiteira sorrindo, de óculos escuros, camisa branca e jaqueta preta"
    }
  },

  cardapio: {
    titulo: "Nossos bolos mais pedidos",
    subtitulo: "Preços por quilo. Toque em \"Quero este\" para pedir direto pelo WhatsApp.",
    unidade: "/kg",
    bolos: [
      { nome: "Ninho com morango", descricao: "Massa branca, creme de leite Ninho e morangos frescos.", preco: 110, destaque: "Mais pedido",
        imagem: { arquivo: "img/bolo-velas", alt: "Bolo de aniversário confeitado com velinhas acesas" } },
      { nome: "Chantininho com frutas vermelhas", descricao: "Massa branca, creme de baunilha, morangos e mirtilos, com flores de chantininho coloridas.", preco: 115, destaque: "",
        imagem: { arquivo: "img/mesa-festa", alt: "Bolo com flores de chantininho, morangos e mirtilos" } },
      { nome: "Brigadeiro", descricao: "Massa de chocolate, recheio de brigadeiro cremoso e granulado belga.", preco: 95, destaque: "", icone: "🍫" },
      { nome: "Prestígio", descricao: "Massa de chocolate com recheio de coco cremoso e ganache.", preco: 100, destaque: "", icone: "🥥" },
      { nome: "Red velvet", descricao: "Massa aveludada vermelha com recheio de cream cheese.", preco: 120, destaque: "", icone: "❤️" },
      { nome: "Cenoura com chocolate", descricao: "O clássico da vovó, com cobertura generosa de chocolate.", preco: 85, destaque: "", icone: "🥕" }
    ],
    extrasTitulo: "Para completar a mesa",
    extras: [
      { nome: "Brigadeiros e beijinhos (cento)", preco: 140 },
      { nome: "Cupcakes decorados (unidade)", preco: 9 },
      { nome: "Macarons coloridos (unidade)", preco: 6 },
      { nome: "Trufas de chocolate (unidade)", preco: 4 }
    ]
  },

  depoimentos: {
    titulo: "Quem provou, amou",
    lista: [
      { texto: "O bolo de Ninho com morango sumiu em dez minutos! As crianças amaram e os adultos pediram o contato.", nome: "Mariana", detalhe: "mãe da Alice (5 anos)" },
      { texto: "Mandei a foto do tema e ela acertou nas cores. Entregou certinho no horário combinado.", nome: "Rafael", detalhe: "pai do Theo (3 anos)" },
      { texto: "Já é o terceiro aniversário que encomendo com ela. Bolo fofinho, recheio caprichado e atendimento um amor.", nome: "Patrícia", detalhe: "mãe do Lucas e da Bia" }
    ]
  },

  encomendar: {
    titulo: "Como encomendar",
    passos: [
      { titulo: "Escolha o sabor", texto: "e o tamanho, pensando em quantos convidados vão à festa." },
      { titulo: "Chame no WhatsApp", texto: "com a data da festa e o tema, se tiver." },
      { titulo: "Combinamos os detalhes", texto: "de decoração, pagamento e retirada ou entrega." }
    ],
    botao: "Chamar no WhatsApp"
  },

  rodape: "Bolos e doces para festas"
};
