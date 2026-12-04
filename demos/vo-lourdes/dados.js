// DEMONSTRAÇÃO com dados fictícios: bolos caseiros, visual aconchegante.
window.CONFEITARIA = {
  nome: "Bolos da Vó Lourdes",
  marca: { antes: "Bolos da", destaque: "Vó Lourdes", slogan: "desde 1985" },
  saudacao: "Olá, Vó Lourdes!",
  whatsapp: "5541900000003",
  telefone: "(41) 90000-0003",
  cidade: "Curitiba, PR",
  tituloPagina: "Bolos da Vó Lourdes | Bolos caseiros por encomenda",
  descricao: "Bolos caseiros com receita de família, para o café, o aniversário e a reunião de domingo.",
  cores: {
    fundo: "#fdf6ea", fundoEscuro: "#efdcc0", principal: "#f2c879", principalClaro: "#fbeed6",
    destaque: "#c0562b", destaqueEscuro: "#9a4120", titulos: "#5a3420", texto: "#4d3a2e"
  },
  fontes: { logo: "Satisfy", titulos: "Lora", texto: "Mulish" },
  inicio: {
    selo: "Receitas de família · desde 1985",
    titulo: "Bolo com gostinho",
    tituloDestaque: "de casa de vó",
    texto: "Bolos simples e caprichados, feitos com manteiga, ovos caipiras e receitas passadas de mãe para filha. Para o café da tarde ou para comemorar.",
    botao: "Encomendar pelo WhatsApp",
    nota: "Retirada no Água Verde ou entrega no bairro",
    imagem: { arquivo: "../../modelo/img/bolo-velas", alt: "Bolo caseiro com velinhas acesas" }
  },
  sobre: {
    titulo: "Nossa história",
    tituloDestaque: "começou na cozinha",
    texto: "Tudo começou na cozinha da Dona Lourdes, que vendia bolos para os vizinhos. Hoje a neta continua as mesmas receitas, do mesmo jeito.",
    vantagens: [
      { icone: "🥚", texto: "Ovos caipiras" },
      { icone: "☕", texto: "Para o café" },
      { icone: "🏡", texto: "Receita de família" }
    ],
    imagem: { arquivo: "../../modelo/img/mesa-festa", alt: "Mesa com bolo, salgadinhos e doces" }
  },
  cardapio: {
    titulo: "Nossos bolos",
    subtitulo: "Bolos de café por unidade (cerca de 1 kg). Bolos de festa sob consulta.",
    unidade: "",
    bolos: [
      { nome: "Fubá com goiabada", descricao: "Massa de fubá cremoso com pedaços de goiabada.", preco: 38, destaque: "Receita da vó", icone: "🌽" },
      { nome: "Cenoura com chocolate", descricao: "Massa fofinha e cobertura de chocolate que endurece.", preco: 42, destaque: "", icone: "🥕" },
      { nome: "Laranja com calda", descricao: "Feito com a laranja inteira e calda de açúcar.", preco: 36, destaque: "", icone: "🍊" },
      { nome: "Formigueiro", descricao: "Massa amanteigada com granulado de chocolate.", preco: 36, destaque: "", icone: "🐜" },
      { nome: "Banana com canela", descricao: "Banana caramelizada e farofinha crocante.", preco: 40, destaque: "", icone: "🍌" }
    ],
    extrasTitulo: "Para acompanhar",
    extras: [
      { nome: "Pão de mel (unidade)", preco: 6 },
      { nome: "Broa de milho (meia dúzia)", preco: 18 }
    ]
  },
  depoimentos: {
    titulo: "O que dizem da vó",
    lista: [
      { texto: "O bolo de fubá é igualzinho ao da minha avó. Encomendo toda semana.", nome: "Seu Antônio", detalhe: "cliente desde 2010" },
      { texto: "Pedi o de cenoura para o aniversário do escritório e acabou em minutos.", nome: "Daniela", detalhe: "vizinha do bairro" }
    ]
  },
  encomendar: {
    titulo: "Como encomendar",
    passos: [
      { titulo: "Escolha o bolo", texto: "no cardápio acima." },
      { titulo: "Mande uma mensagem", texto: "com o dia que você precisa." },
      { titulo: "Retire ou receba", texto: "quentinho, no horário combinado." }
    ],
    botao: "Pedir meu bolo"
  },
  rodape: "Bolos caseiros com receita de família"
};
