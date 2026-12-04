// DEMONSTRAÇÃO com dados fictícios: festa infantil colorida.
window.CONFEITARIA = {
  nome: "Doce Festa da Lu",
  marca: { antes: "Doce Festa da", destaque: "Lu" },
  saudacao: "Oi, Lu!",
  whatsapp: "5521900000001",
  telefone: "(21) 90000-0001",
  cidade: "Rio de Janeiro, RJ",
  tituloPagina: "Doce Festa da Lu | Bolos temáticos para festas infantis",
  descricao: "Bolos temáticos e docinhos coloridos para a festa das crianças. Peça pelo WhatsApp.",
  cores: {
    fundo: "#fffdf5", fundoEscuro: "#ffeeb8", principal: "#ffd84d", principalClaro: "#e6f6ff",
    destaque: "#2b8fd6", destaqueEscuro: "#1c6fb0", titulos: "#21345c", texto: "#3a4560"
  },
  fontes: { titulos: "Baloo 2", texto: "Nunito" },
  inicio: {
    selo: "Bolos temáticos · festas infantis",
    titulo: "O tema que seu filho ama, em forma de bolo",
    texto: "Super-heróis, princesas, dinossauros ou o desenho do momento: a gente transforma o tema da festa em bolo e docinhos que as crianças não esquecem.",
    botao: "Pedir orçamento no WhatsApp",
    imagem: { arquivo: "../../modelo/img/bolo-velas", alt: "Bolo de aniversário com confeitos coloridos e velinhas acesas" }
  },
  sobre: {
    titulo: "Prazer, eu sou a Lu!",
    texto: "Mãe de dois e apaixonada por festa. Comecei fazendo os bolos dos meus filhos e hoje faço a alegria de muitas crianças da cidade.",
    vantagens: [
      { icone: "🦖", texto: "Qualquer tema, do clássico ao desenho mais novo" },
      { icone: "🧁", texto: "Kits de docinhos combinando com o bolo" },
      { icone: "🚗", texto: "Entrega no local da festa" }
    ],
    imagem: { arquivo: "../../modelo/img/mesa-festa", alt: "Mesa de festa com bolo, cupcakes, macarons e docinhos" }
  },
  cardapio: {
    titulo: "Bolos temáticos",
    subtitulo: "Preços por quilo, com decoração do tema inclusa.",
    unidade: "/kg",
    bolos: [
      { nome: "Chocolate com brigadeiro", descricao: "O preferido da criançada, com granulado colorido.", preco: 98, destaque: "Mais pedido" },
      { nome: "Baunilha com doce de leite", descricao: "Massa fofinha de baunilha com doce de leite cremoso.", preco: 98, destaque: "" },
      { nome: "Ninho com Nutella", descricao: "Creme de leite Ninho com camada de Nutella.", preco: 125, destaque: "" },
      { nome: "Morango com chantilly", descricao: "Massa branca, morangos frescos e chantilly.", preco: 112, destaque: "" }
    ],
    extrasTitulo: "Kits de festa",
    extras: [
      { nome: "Kit festa 20 pessoas (bolo 2 kg + 50 docinhos)", preco: 330 },
      { nome: "Docinhos temáticos (cento)", preco: 160 },
      { nome: "Pirulitos de chocolate (unidade)", preco: 5.5 }
    ]
  },
  depoimentos: {
    titulo: "Festas que já adoçamos",
    lista: [
      { texto: "O bolo do Homem-Aranha ficou perfeito, meu filho não parava de olhar!", nome: "Juliana", detalhe: "mãe do Pedro (6 anos)" },
      { texto: "Pedi o kit festa e foi a melhor decisão. Chegou tudo lindo e no horário.", nome: "Carla", detalhe: "mãe da Sofia (4 anos)" }
    ]
  },
  encomendar: {
    titulo: "Como pedir",
    passos: [
      { titulo: "Conte o tema", texto: "e a data da festa pelo WhatsApp." },
      { titulo: "Receba o orçamento", texto: "com o desenho do bolo." },
      { titulo: "Confirme com o sinal", texto: "e é só esperar o grande dia." }
    ],
    botao: "Chamar a Lu no WhatsApp"
  },
  rodape: "Bolos temáticos para festas infantis"
};
