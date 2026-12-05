# Passo a passo: site para uma nova cliente

Do primeiro contato até o site no ar. Leva de 1 a 2 horas por cliente quando ela já mandou tudo.

---

## 1. Pedir as informações à cliente

Copie e mande pelo WhatsApp:

> Oi! Para montar o seu site, preciso de:
> 1. Nome da confeitaria, como você quer que apareça
> 2. Número de WhatsApp para receber os pedidos
> 3. Cidade e bairro (e se faz entrega ou só retirada)
> 4. Uma frase curta sobre você ou a sua história
> 5. Cardápio: nome de cada bolo, descrição curta e preço (por kg ou por unidade). Qual é o mais pedido?
> 6. Docinhos, kits ou extras, com preços (se tiver)
> 7. De 2 a 6 fotos dos seus bolos, bem iluminadas (pode ser do celular, mande como "documento" para não perder qualidade)
> 8. Duas ou três mensagens de clientes elogiando, com o primeiro nome (e a autorização delas)
> 9. Cores que você gosta ou que já usa (logo, embalagem, Instagram)
> 10. Como funciona o pedido: antecedência mínima, sinal, retirada ou entrega

Combine o plano e o pagamento antes de começar.

## 2. Criar a pasta da cliente

1. Copie a pasta `modelo/` inteira e dê o nome da cliente, sem espaços nem acentos. Ex.: `doces-da-maria/`.
2. Apague as fotos de exemplo de dentro de `img/` (ou deixe até chegarem as fotos dela).

## 3. Preparar as fotos

O site usa cada foto em 4 versões (pequena e grande, em JPG e WebP). O script faz isso sozinho:

```bash
pip install pillow
python ferramentas/preparar_fotos.py fotos-da-maria/ doces-da-maria/img
```

Ele corta na proporção 4:3 e mostra o nome de cada foto pronta (ex.: `img/bolo-ninho-morango`). Anote esses nomes para o próximo passo.

> Fotos de iPhone em HEIC: mandadas pelo WhatsApp elas já chegam em JPG. Se vierem em HEIC, converta antes (o app Fotos do computador exporta em JPG).

## 4. Preencher o `dados.js`

Abra `doces-da-maria/dados.js` num editor de texto (VS Code, Bloco de Notas) e troque tudo. Os comentários no topo do arquivo explicam cada campo. Cuidados:

- **whatsapp**: só números, com 55 + DDD. Ex.: `"5561983379485"`.
- **preco**: número sem "R$". Use ponto para centavos: `9.5`.
- **destaque**: escreva `"Mais pedido"` em um bolo só; nos outros, deixe `""`.
- **imagem.arquivo**: o nome que o script mostrou, sem o final. Ex.: `"img/bolo-ninho-morango"`.
- **cores**: escolha em <https://coolors.co> ou copie da logo dela. Dica: comece de uma demonstração parecida (`demos/`) e copie as cores e fontes de lá.
- **fontes**: qualquer fonte do <https://fonts.google.com> que tenha os pesos 500, 600 e 700 (para títulos) e 400, 600 e 700 (para texto).
- Lista vazia (ex.: `extras: []` ou `lista: []` nos depoimentos) faz a seção sumir do site.

Errou uma vírgula ou aspas? O site mostra um aviso vermelho no topo. Confira o trecho que você mexeu por último.

## 5. Ajustar a prévia de links (único ajuste fora do `dados.js`)

Quando alguém compartilha o link no WhatsApp ou no Instagram, a prévia (título, texto e foto) é lida direto do `index.html`. Depois de saber o endereço final do site (passo 7), abra `doces-da-maria/index.html` e preencha estas linhas no topo:

```html
<title>Doces da Maria | Bolos para festas</title>
<meta name="description" content="Bolos caseiros por encomenda em Taguatinga. Peça pelo WhatsApp.">
<meta property="og:title" content="Doces da Maria">
<meta property="og:description" content="Bolos caseiros por encomenda. Peça pelo WhatsApp.">
<meta property="og:image" content="https://ENDERECO-DO-SITE/img/bolo-ninho-morango-1600.jpg">
```

A imagem precisa do endereço completo, começando com `https://`.

## 6. Conferir antes de mostrar

Abra o `index.html` no navegador e confira:

- [ ] Nome, telefone e cidade corretos
- [ ] Todos os bolos e preços batem com o que ela mandou
- [ ] Clique em "Quero este" de um bolo: abre o WhatsApp **dela** com a mensagem certa
- [ ] Fotos aparecem e não estão cortadas em lugar ruim
- [ ] No celular (ou com a tela do navegador estreita) tudo cabe sem rolar para o lado
- [ ] Nenhum texto de exemplo esquecido ("Jacy", "Lu", "90000", "98337")

Para mostrar à cliente antes de publicar, gere um arquivo único e mande pelo WhatsApp (o `index.html` sozinho não leva o visual nem as fotos):

```bash
python ferramentas/gerar_arquivo_unico.py doces-da-maria/index.html previa-doces-da-maria.html
```

Faça os ajustes combinados no plano.

## 7. Publicar de graça no GitHub Pages

Cada cliente fica num repositório próprio, assim um site não interfere no outro.

1. No GitHub, clique em **New repository**. Nome: `doces-da-maria`. Marque **Public**. Crie.
2. Na página do repositório, clique em **uploading an existing file** e arraste **o conteúdo** da pasta `doces-da-maria/` (os arquivos `index.html`, `dados.js`, `site.js`, `style.css` e a pasta `img`), não a pasta em si. Clique em **Commit changes**.
3. Vá em **Settings > Pages**. Em *Source*, escolha **Deploy from a branch**, branch **main**, pasta **/ (root)**, e salve.
4. Em 1 ou 2 minutos o site fica no ar em `https://SEU-USUARIO.github.io/doces-da-maria/`.
5. Volte ao passo 5 e preencha o endereço na `og:image`, se ainda não tinha.

Para atualizar depois (preço novo, foto nova): abra o arquivo no GitHub, clique no lápis, edite e salve. Em 1 minuto o site atualiza.

## 8. Domínio próprio (plano Completo)

1. Registre o domínio no <https://registro.br> (ex.: `docesdamaria.com.br`), de preferência no CPF/CNPJ da cliente.
2. No Registro.br, em **DNS > Editar zona**, crie:
   - 4 registros **A** para o domínio sem www, apontando para `185.199.108.153`, `185.199.109.153`, `185.199.110.153` e `185.199.111.153`
   - 1 registro **CNAME** para `www`, apontando para `SEU-USUARIO.github.io`
3. No repositório, em **Settings > Pages > Custom domain**, digite `docesdamaria.com.br` e salve.
4. Quando o GitHub confirmar (pode levar algumas horas), marque **Enforce HTTPS**.
5. Atualize o endereço da `og:image` (passo 5) para o domínio novo.

## 9. Entregar

Mande para a cliente:

- O link do site
- Uma sugestão de texto para a bio do Instagram: "🎂 Encomendas: docesdamaria.com.br"
- O lembrete de colocar o link no perfil do WhatsApp Business
- Se ela tiver o plano de manutenção: como pedir as alterações (ex.: "me manda por aqui o que mudou")

E anote numa planilha: nome da cliente, endereço do site, plano, data de entrega e vencimento do domínio.
