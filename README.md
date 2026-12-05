# Doces&Bolos: site modelo para confeiteiras

Site de uma página para confeitarias que vendem por encomenda no WhatsApp. O mesmo modelo serve para qualquer confeiteira: basta trocar os dados de um arquivo.

## Pastas
- `index.html` (raiz) e `vendas/`: a **página de venda** do serviço, com os exemplos, planos e dúvidas. Preços e WhatsApp são fictícios: troque no `index.html` (planos no meio do arquivo, `MEU_WHATSAPP` no final).
- `modelo/`: o site modelo, com os dados da **Doces da Jacy Figueiredo**, idealizadora do projeto (sabores, preços e depoimentos ainda de exemplo).
  - `dados.js`: **o único arquivo que se edita** (nome, WhatsApp, cores, fontes, textos, cardápio, depoimentos, fotos).
  - `index.html`, `style.css`, `site.js`: estrutura, visual e montagem da página. No `index.html` só se ajustam as linhas de prévia de link (passo 5 do guia).
  - `img/`: fotos em WebP com JPG de reserva, em 800 e 1600 px.
- `ferramentas/preparar_fotos.py`: cria as 4 versões de cada foto que o site usa.
- `ferramentas/gerar_arquivo_unico.py`: junta tudo (visual, dados e fotos) num só `.html` para mandar por WhatsApp ou e-mail. Mandar só o `index.html` não funciona, porque ele depende dos outros arquivos da pasta.
- `demos/`: três confeitarias fictícias com estilos diferentes, para mostrar a clientes (veja `demos/README.md`).

## Criar o site de uma nova cliente
Siga o [passo a passo completo](NOVO-CLIENTE.md): o que pedir à cliente, como preparar as fotos, preencher o `dados.js`, conferir, publicar grátis no GitHub Pages e ligar um domínio próprio.

Resumo: copie a pasta `modelo/`, rode `ferramentas/preparar_fotos.py` nas fotos dela, edite o `dados.js` e publique.

## Como ver
Abra `modelo/index.html` ou `demos/<nome>/index.html` no navegador. Não precisa de servidor nem de instalação.
