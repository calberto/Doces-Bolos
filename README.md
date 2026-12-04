# Doces&Bolos: site modelo para confeiteiras

Site de uma página para confeitarias que vendem por encomenda no WhatsApp. O mesmo modelo serve para qualquer confeiteira: basta trocar os dados de um arquivo.

## Pastas
- `modelo/`: o site modelo, com uma confeiteira **fictícia** (Ateliê da Bela Ramos).
  - `dados.js`: **o único arquivo que se edita** (nome, WhatsApp, cores, fontes, textos, cardápio, depoimentos, fotos).
  - `index.html`, `style.css`, `site.js`: estrutura, visual e montagem da página. Não precisam ser editados.
  - `img/`: fotos em WebP com JPG de reserva, em 800 e 1600 px.
- `demos/`: três confeitarias fictícias com estilos diferentes, para mostrar a clientes (veja `demos/README.md`).

## Criar o site de uma nova cliente (resumo)
1. Copie a pasta `modelo/` inteira com o nome da cliente.
2. Abra `dados.js` e troque os dados (os comentários no topo explicam cada campo).
3. Coloque as fotos da cliente em `img/` seguindo o padrão `nome-800.jpg`, `nome-1600.jpg` (e as versões `.webp`).
4. Abra o `index.html` no navegador para conferir.

Um passo a passo completo, com publicação no GitHub Pages, virá numa próxima etapa.

## Como ver
Abra `modelo/index.html` ou `demos/<nome>/index.html` no navegador. Não precisa de servidor nem de instalação.
