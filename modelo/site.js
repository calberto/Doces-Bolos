/*
  Monta a página a partir de dados.js.
  Não precisa editar este arquivo para criar o site de uma nova cliente.
*/
(function () {
  var D = window.CONFEITARIA;
  if (!D) {
    document.body.insertAdjacentHTML('afterbegin',
      '<p style="padding:1rem;background:#fee;color:#900">Não encontrei os dados da confeitaria. Confira se o arquivo dados.js está na mesma pasta e sem erros de digitação (vírgulas, aspas e chaves).</p>');
    return;
  }

  // Lê um caminho como "inicio.titulo" dentro dos dados
  function pegar(caminho) {
    return caminho.split('.').reduce(function (obj, chave) {
      return obj == null ? undefined : obj[chave];
    }, D);
  }

  // Cria um elemento com classe e texto (sempre como texto puro, nunca HTML)
  function el(tag, classe, texto) {
    var e = document.createElement(tag);
    if (classe) e.className = classe;
    if (texto != null) e.textContent = texto;
    return e;
  }

  function reais(valor) {
    var n = Number(valor);
    return 'R$ ' + n.toLocaleString('pt-BR', {
      minimumFractionDigits: n % 1 ? 2 : 0,
      maximumFractionDigits: 2
    });
  }

  function linkWhats(mensagem) {
    var texto = (D.saudacao ? D.saudacao + ' ' : '') + mensagem;
    return 'https://wa.me/' + String(D.whatsapp).replace(/\D/g, '') + '?text=' + encodeURIComponent(texto);
  }

  function meta(seletor, valor) {
    var m = document.querySelector(seletor);
    if (m && valor) m.setAttribute('content', valor);
  }

  // ---------- Página, Google e compartilhamento ----------
  document.title = D.tituloPagina || D.nome;
  meta('meta[name="description"]', D.descricao);
  meta('meta[property="og:title"]', D.nome);
  meta('meta[property="og:description"]', D.descricao);
  if (D.inicio && D.inicio.imagem) meta('meta[property="og:image"]', D.inicio.imagem.arquivo + '-1600.jpg');

  // ---------- Cores ----------
  var c = D.cores || {};
  var raiz = document.documentElement.style;
  var mapaCores = {
    fundo: '--creme', fundoEscuro: '--creme-escuro', principal: '--rosa',
    principalClaro: '--rosa-claro', destaque: '--rosa-forte', destaqueEscuro: '--rosa-fundo',
    titulos: '--chocolate', texto: '--texto'
  };
  Object.keys(mapaCores).forEach(function (k) { if (c[k]) raiz.setProperty(mapaCores[k], c[k]); });
  if (c.principal) meta('meta[name="theme-color"]', c.principal);

  // ---------- Fontes ----------
  var f = D.fontes || {};
  if (f.titulos || f.texto || f.logo) {
    var familias = [];
    if (f.logo) familias.push('family=' + encodeURIComponent(f.logo));
    if (f.titulos) familias.push('family=' + encodeURIComponent(f.titulos) + ':wght@500;600;700');
    if (f.texto && f.texto !== f.titulos) familias.push('family=' + encodeURIComponent(f.texto) + ':wght@400;600;700');
    var link = el('link');
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?' + familias.join('&') + '&display=swap';
    document.head.appendChild(link);
    if (f.titulos) raiz.setProperty('--fonte-titulos', '"' + f.titulos + '"');
    if (f.texto) raiz.setProperty('--fonte-texto', '"' + f.texto + '"');
    if (f.logo) raiz.setProperty('--fonte-logo', '"' + f.logo + '"');
  }

  // ---------- Textos simples ----------
  document.querySelectorAll('[data-campo]').forEach(function (e) {
    var campo = e.getAttribute('data-campo');
    if (campo === 'marca') {
      var m = D.marca || { antes: D.nome, destaque: '' };
      e.textContent = m.antes + ' ';
      e.appendChild(el('span', null, m.destaque));
      return;
    }
    var v = pegar(campo);
    if (v != null && v !== '') { e.textContent = v; return; }
    // Campo vazio: some com o elemento (ou com a linha inteira, no caso da nota)
    var bloco = e.closest('.nota') || e;
    bloco.hidden = true;
  });

  // ---------- Telefone ----------
  document.querySelectorAll('.js-tel').forEach(function (a) {
    a.textContent = D.telefone;
    a.href = 'tel:+' + String(D.whatsapp).replace(/\D/g, '');
  });

  // ---------- Fotos (WebP com JPG de reserva, 800 e 1600 px) ----------
  function montarFoto(pic, img, sizes, lazy) {
    var a = img.arquivo;
    // Versão em arquivo único (fotos embutidas): usa só a foto de 800 px em WebP
    var embutidas = window.FOTOS_EMBUTIDAS;
    if (embutidas) {
      var unica = el('img');
      unica.src = embutidas[a + '-800.webp'] || (a + '-800.webp');
      unica.width = 1600; unica.height = 1200;
      unica.alt = img.alt || '';
      pic.appendChild(unica);
      return;
    }
    var source = el('source');
    source.type = 'image/webp';
    source.srcset = a + '-800.webp 800w, ' + a + '-1600.webp 1600w';
    source.sizes = sizes;
    var i = el('img');
    i.src = a + '-1600.jpg';
    i.srcset = a + '-800.jpg 800w, ' + a + '-1600.jpg 1600w';
    i.sizes = sizes;
    i.width = 1600; i.height = 1200;
    i.alt = img.alt || '';
    if (lazy) i.loading = 'lazy';
    pic.appendChild(source);
    pic.appendChild(i);
  }
  document.querySelectorAll('[data-imagem]').forEach(function (pic) {
    var img = pegar(pic.getAttribute('data-imagem'));
    if (!img || !img.arquivo) { (pic.parentElement.classList.contains('sobre-foto') ? pic.parentElement : pic).remove(); return; }
    montarFoto(pic, img, pic.getAttribute('data-sizes'), pic.hasAttribute('data-lazy'));
  });

  // ---------- Vantagens ----------
  var ulV = document.getElementById('lista-vantagens');
  ((D.sobre && D.sobre.vantagens) || []).forEach(function (v) {
    var li = el('li');
    var ic = el('span', 'vantagem-icone', v.icone);
    ic.setAttribute('aria-hidden', 'true');
    li.appendChild(ic);
    li.appendChild(el('span', 'vantagem-texto', v.texto));
    ulV.appendChild(li);
  });

  // ---------- Cardápio ----------
  var card = D.cardapio || {};
  var ulB = document.getElementById('lista-bolos');
  (card.bolos || []).forEach(function (b) {
    var li = el('li', 'bolo' + (b.destaque ? ' destaque' : ''));
    if (b.destaque) li.appendChild(el('span', 'tag', b.destaque));
    var foto = el('div', 'bolo-foto');
    if (b.imagem && b.imagem.arquivo) {
      var pic = el('picture');
      montarFoto(pic, b.imagem, '(min-width: 900px) 30vw, (min-width: 640px) 45vw, 90vw', true);
      foto.appendChild(pic);
    } else {
      // Sem foto: mostra um ícone até a confeiteira mandar a foto
      foto.classList.add('sem-foto');
      var ico = el('span', null, b.icone || '🎂');
      ico.setAttribute('aria-hidden', 'true');
      foto.appendChild(ico);
    }
    li.appendChild(foto);
    var info = el('div', 'bolo-info');
    info.appendChild(el('h3', null, b.nome));
    if (b.descricao) info.appendChild(el('p', null, b.descricao));
    li.appendChild(info);
    var linha = el('div', 'preco-linha');
    info.appendChild(linha);
    var preco = el('span', 'preco', reais(b.preco));
    if (card.unidade) preco.appendChild(el('small', null, card.unidade));
    linha.appendChild(preco);
    var pedir = el('a', 'pedir js-whats', 'Quero este');
    pedir.setAttribute('data-msg', 'Quero encomendar o bolo ' + b.nome + '.');
    linha.appendChild(pedir);
    ulB.appendChild(li);
  });

  var ulE = document.getElementById('lista-extras');
  var extras = card.extras || [];
  if (!extras.length) document.querySelector('.extras-caixa').remove();
  extras.forEach(function (x) {
    var li = el('li');
    li.appendChild(el('span', null, x.nome));
    li.appendChild(el('b', null, reais(x.preco)));
    ulE.appendChild(li);
  });

  // ---------- Depoimentos ----------
  var dep = (D.depoimentos && D.depoimentos.lista) || [];
  var boxD = document.getElementById('lista-depoimentos');
  if (!dep.length) {
    document.getElementById('depoimentos').remove();
    var navDep = document.querySelector('.topo nav a[href="#depoimentos"]');
    if (navDep) navDep.remove();
  }
  dep.forEach(function (d) {
    var fig = el('figure', 'cartao');
    fig.appendChild(el('blockquote', null, '"' + d.texto + '"'));
    var cap = el('figcaption');
    cap.appendChild(el('b', null, d.nome));
    if (d.detalhe) cap.appendChild(document.createTextNode(', ' + d.detalhe));
    fig.appendChild(cap);
    boxD.appendChild(fig);
  });

  // ---------- Como encomendar ----------
  var olP = document.getElementById('lista-passos');
  ((D.encomendar && D.encomendar.passos) || []).forEach(function (p) {
    var li = el('li');
    var s = el('span');
    s.appendChild(el('b', null, p.titulo));
    s.appendChild(document.createTextNode(' ' + p.texto));
    li.appendChild(s);
    olP.appendChild(li);
  });

  // ---------- Menu do celular ----------
  var botaoMenu = document.querySelector('.menu-botao');
  var topo = document.querySelector('.topo');
  if (botaoMenu) {
    botaoMenu.addEventListener('click', function () {
      var aberto = topo.classList.toggle('menu-aberto');
      botaoMenu.setAttribute('aria-expanded', aberto);
      botaoMenu.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
    });
    document.querySelectorAll('#menu a').forEach(function (a) {
      a.addEventListener('click', function () {
        topo.classList.remove('menu-aberto');
        botaoMenu.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ---------- Links do WhatsApp (por último, para pegar os botões criados acima) ----------
  document.querySelectorAll('.js-whats').forEach(function (a) {
    a.href = linkWhats(a.getAttribute('data-msg') || '');
    a.target = '_blank';
    a.rel = 'noopener';
  });
})();
