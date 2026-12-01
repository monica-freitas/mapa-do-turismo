(function () {
  'use strict';

  var STORAGE_KEY = 'turismo-mapa.v2';

  var store = { marks: {}, dados: {}, fichas: {}, plano: {} };
  function load() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var obj = JSON.parse(raw);
        if (obj && typeof obj === 'object') {
          store.marks = obj.marks || {};
          store.dados = obj.dados || {};
          store.fichas = obj.fichas || {};
          store.plano = obj.plano || {};
        }
      }
    } catch (e) {}
  }
  function save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(store)); } catch (e) {}
  }
  load();

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function val(scope, id) {
    var v = store[scope] && store[scope][id];
    return (typeof v === 'string') ? v : '';
  }
  function dval(id) { return val('dados', id); }

  var ROUTES = ['/', '/plano', '/inventario', '/conselho', '/mapa', '/documentos', '/fontes'];
  function route() {
    var h = location.hash.replace(/^#/, '');
    if (h.indexOf('/doc/') === 0) return h;
    for (var i = 0; i < ROUTES.length; i++) if (ROUTES[i] === h) return h;
    return '/';
  }

  /* ---------- small shared pieces ---------- */

  function callout(title, tone, text) {
    var box = el('div', 'tm-callout ' + tone);
    box.appendChild(el('strong', 'tm-callout-title', title));
    box.appendChild(document.createTextNode(text));
    return box;
  }

  function progress(done, total, label) {
    var wrap = el('div', 'tm-progress');
    var head = el('div', 'tm-progress-head');
    head.appendChild(el('span', null, label || 'Progresso'));
    head.appendChild(el('span', null, done + ' de ' + total));
    var track = el('div', 'tm-progress-track');
    var fill = el('div', 'tm-progress-fill');
    fill.style.width = (total ? Math.round((done / total) * 100) : 0) + '%';
    track.appendChild(fill);
    wrap.appendChild(head);
    wrap.appendChild(track);
    return wrap;
  }

  function group(label, headingText) {
    var g = el('section', 'tm-group');
    if (label) g.appendChild(el('p', 'tm-group-label', label));
    if (headingText) g.appendChild(el('h2', 'tm-group-heading', headingText));
    return g;
  }

  function textArea(scope, id, label, hint, rows) {
    var wrap = el('div', 'tm-field');
    wrap.appendChild(el('label', 'tm-field-label', label));
    var ta = el('textarea', 'tm-field-input');
    ta.rows = rows || 3;
    if (hint) ta.placeholder = hint;
    ta.value = val(scope, id);
    ta.addEventListener('input', function () {
      store[scope][id] = ta.value;
      save();
    });
    wrap.appendChild(ta);
    return wrap;
  }

  function textLine(scope, id, label, ph) {
    var wrap = el('div', 'tm-field');
    wrap.appendChild(el('label', 'tm-field-label', label));
    var inp = el('input', 'tm-field-input');
    inp.type = 'text';
    if (ph) inp.placeholder = ph;
    inp.value = val(scope, id);
    inp.addEventListener('input', function () {
      store[scope][id] = inp.value;
      save();
    });
    wrap.appendChild(inp);
    return wrap;
  }

  function checkBtn(tid) {
    var on = !!store.marks[tid];
    var btn = el('button', 'tm-check');
    btn.type = 'button';
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    btn.appendChild(el('span', on ? 'tm-box is-on' : 'tm-box', on ? '✓' : ''));
    return btn;
  }

  /* ---------- generic checklist step list (plano, mapa, conselho) ---------- */

  function stepList(steps, scopeInputs) {
    var openId = steps.length ? steps[0].id : null;
    var container = el('div');

    function render() {
      container.innerHTML = '';
      steps.forEach(function (step) {
        var doneCount = step.tasks.filter(function (t) { return store.marks[t.id]; }).length;
        var allDone = doneCount === step.tasks.length;
        var open = openId === step.id;
        var section = el('section', allDone ? 'tm-step is-done' : 'tm-step');

        var headBtn = el('button', 'tm-step-head');
        headBtn.type = 'button';
        headBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
        headBtn.appendChild(el('span', 'tm-step-num', String(step.num)));
        var txt = el('span', 'tm-step-text');
        txt.appendChild(el('span', 'tm-step-title', step.title));
        txt.appendChild(el('span', 'tm-step-count', doneCount + ' de ' + step.tasks.length + (step.tasks.length === 1 ? ' item' : ' itens')));
        headBtn.appendChild(txt);
        headBtn.appendChild(el('span', open ? 'tm-chev is-open' : 'tm-chev', '▾'));
        headBtn.addEventListener('click', function () {
          openId = open ? null : step.id;
          render();
        });
        section.appendChild(headBtn);

        if (open) {
          var body = el('div', 'tm-step-body');
          body.appendChild(el('p', 'tm-p', step.intro));
          if (step.note) body.appendChild(callout('Bom saber', 'note', step.note));
          var ul = el('ul', 'tm-checks');
          step.tasks.forEach(function (t) {
            var li = el('li');
            var on = !!store.marks[t.id];
            var btn = checkBtn(t.id);
            var ct = el('span', 'tm-check-text');
            ct.appendChild(el('span', on ? 'tm-check-label is-on' : 'tm-check-label', t.label));
            if (t.detail) ct.appendChild(el('span', 'tm-check-detail', t.detail));
            btn.appendChild(ct);
            btn.addEventListener('click', function () {
              if (store.marks[t.id]) { delete store.marks[t.id]; } else { store.marks[t.id] = true; }
              save();
              renderPage();
            });
            li.appendChild(btn);
            ul.appendChild(li);
          });
          body.appendChild(ul);
          var inputs = scopeInputs && scopeInputs[step.id];
          if (inputs && inputs.length) {
            var inpBox = el('div', 'tm-inputs');
            inpBox.appendChild(el('p', 'tm-inputs-title', 'Anote aqui: alimenta o documento final'));
            inputs.forEach(function (f) {
              inpBox.appendChild(textArea('plano', step.id + '.' + f.id, f.label, f.hint, 3));
            });
            body.appendChild(inpBox);
          }
          section.appendChild(body);
        }
        container.appendChild(section);
      });
    }
    render();
    return container;
  }

  function allIdsOf(steps) {
    var ids = [];
    steps.forEach(function (s) { s.tasks.forEach(function (t) { ids.push(t.id); }); });
    return ids;
  }

  function resetButton(ids, what) {
    var wrap = el('div', 'tm-reset');
    var btn = el('button', 'tm-btn-ghost', what || 'Limpar marcações');
    btn.type = 'button';
    btn.addEventListener('click', function () {
      ids.forEach(function (id) { delete store.marks[id]; });
      save();
      renderPage();
    });
    wrap.appendChild(btn);
    return wrap;
  }

  function savedNote() {
    return el('p', 'tm-saved', 'Tudo fica salvo automaticamente neste aparelho.');
  }

  function bullets(items) {
    var ul = el('ul', 'tm-bullets');
    items.forEach(function (i) { ul.appendChild(el('li', null, i)); });
    return ul;
  }

  function numList(items) {
    var ol = el('ol', 'tm-numlist');
    items.forEach(function (i) { ol.appendChild(el('li', null, i)); });
    return ol;
  }

  function docButton(href, label) {
    var a = el('a', 'tm-btn', label || 'Abrir documento');
    a.href = href;
    return a;
  }

  /* ---------- fichas do inventário ---------- */

  function fichaState(tid) {
    var f = store.fichas[tid];
    if (!f) return { status: 'pendente', filled: 0 };
    var filled = 0;
    fichaFields.forEach(function (ff) { if (f[ff.id] && f[ff.id].trim()) filled++; });
    return { status: f.status || 'pendente', filled: filled };
  }

  function statusLabel(s) {
    for (var i = 0; i < fichaStatus.length; i++) if (fichaStatus[i].id === s) return fichaStatus[i].label;
    return s;
  }

  function fichaRow(t) {
    var li = el('li');
    var st = fichaState(t.id);
    var btn = el('button', 'tm-check tm-ficha-head');
    btn.type = 'button';
    btn.setAttribute('aria-expanded', 'false');
    var badgeText = st.status === 'naoaplica' ? 'Não se aplica' : statusLabel(st.status);
    var badge = el('span', 'tm-badge tm-badge-' + st.status, badgeText);
    var ct = el('span', 'tm-check-text');
    ct.appendChild(el('span', 'tm-check-label', t.label));
    if (t.detail) ct.appendChild(el('span', 'tm-check-detail', t.detail));
    btn.appendChild(badge);
    btn.appendChild(ct);
    btn.appendChild(el('span', 'tm-chev', '▾'));

    var form = el('div', 'tm-ficha-form');
    form.style.display = 'none';

    var sel = el('select', 'tm-field-input tm-status');
    fichaStatus.forEach(function (s) {
      var o = el('option', null, s.label);
      o.value = s.id;
      if (s.id === st.status) o.selected = true;
      sel.appendChild(o);
    });
    sel.addEventListener('change', function () {
      if (!store.fichas[t.id]) store.fichas[t.id] = {};
      store.fichas[t.id].status = sel.value;
      save();
      renderPage();
    });
    var selWrap = el('div', 'tm-field');
    selWrap.appendChild(el('label', 'tm-field-label', 'Situação da ficha'));
    selWrap.appendChild(sel);
    form.appendChild(selWrap);

    fichaFields.forEach(function (ff) {
      var wrap = el('div', 'tm-field');
      wrap.appendChild(el('label', 'tm-field-label', ff.label));
      var ta = el('textarea', 'tm-field-input');
      ta.rows = 2;
      ta.placeholder = ff.ph || '';
      var cur = store.fichas[t.id];
      ta.value = (cur && cur[ff.id]) || '';
      ta.addEventListener('input', function () {
        if (!store.fichas[t.id]) store.fichas[t.id] = {};
        store.fichas[t.id][ff.id] = ta.value;
        save();
      });
      wrap.appendChild(ta);
      form.appendChild(wrap);
    });

    btn.addEventListener('click', function () {
      var openF = form.style.display !== 'none';
      form.style.display = openF ? 'none' : 'block';
      btn.setAttribute('aria-expanded', openF ? 'false' : 'true');
      var ch = btn.querySelector('.tm-chev');
      if (ch) ch.className = openF ? 'tm-chev' : 'tm-chev is-open';
    });

    li.appendChild(btn);
    li.appendChild(form);
    return li;
  }

  function inventarioList() {
    var openId = inventarioBlocks[0].id;
    var container = el('div');

    function render() {
      container.innerHTML = '';
      inventarioBlocks.forEach(function (block) {
        var conc = block.tasks.filter(function (t) { return fichaState(t.id).status === 'concluida'; }).length;
        var open = openId === block.id;
        var section = el('section', 'tm-step');

        var headBtn = el('button', 'tm-step-head');
        headBtn.type = 'button';
        headBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
        headBtn.appendChild(el('span', 'tm-step-num', String(block.num)));
        var txt = el('span', 'tm-step-text');
        txt.appendChild(el('span', 'tm-step-title', block.title));
        txt.appendChild(el('span', 'tm-step-count', conc + ' de ' + block.tasks.length + ' fichas concluídas'));
        headBtn.appendChild(txt);
        headBtn.appendChild(el('span', open ? 'tm-chev is-open' : 'tm-chev', '▾'));
        headBtn.addEventListener('click', function () {
          openId = open ? null : block.id;
          render();
        });
        section.appendChild(headBtn);

        if (open) {
          var body = el('div', 'tm-step-body');
          body.appendChild(el('p', 'tm-p', block.intro));
          if (block.note) body.appendChild(callout('Bom saber', 'note', block.note));
          body.appendChild(el('p', 'tm-saved', 'Toque em uma ficha para preencher. Preenchidas ou não, as fichas entram no relatório do inventário.'));
          var ul = el('ul', 'tm-checks');
          block.tasks.forEach(function (t) { ul.appendChild(fichaRow(t)); });
          body.appendChild(ul);
          section.appendChild(body);
        }
        container.appendChild(section);
      });
    }
    render();
    return container;
  }

  function inventarioCounts() {
    var c = { concluida: 0, andamento: 0, naoaplica: 0, pendente: 0 };
    inventarioBlocks.forEach(function (b) {
      b.tasks.forEach(function (t) { c[fichaState(t.id).status]++; });
    });
    return c;
  }

  /* ---------- páginas ---------- */

  function moduleCard(title, desc, done, total, href, action) {
    var a = el('a', 'tm-card');
    a.href = href;
    a.appendChild(el('span', 'tm-card-title', title));
    a.appendChild(el('span', 'tm-card-desc', desc));
    if (total > 0) a.appendChild(progress(done, total));
    a.appendChild(el('span', 'tm-card-action', action || 'Abrir'));
    return a;
  }

  function pageInicio(root) {
    var planoIds = allIdsOf(planoSteps);
    var planoDone = planoIds.filter(function (id) { return store.marks[id]; }).length;
    var mapaIds = allIdsOf(mapaSteps);
    var mapaDone = mapaIds.filter(function (id) { return store.marks[id]; }).length;
    var inv = inventarioCounts();
    var dadosDone = dadosMunicipioFields.filter(function (f) { return dval(f.id).trim(); }).length;

    var g = group('O caminho completo, dentro do app', '');
    g.appendChild(el('p', 'tm-p', 'Comece pelos dados do município: eles alimentam todos os documentos. Depois percorra as trilhas na ordem: plano, inventário e conselho. Feche com o kit do Mapa. No fim, a seção Documentos gera o material pronto para usar.'));
    var grid = el('div', 'tm-cards');
    grid.appendChild(moduleCard('Documentos', 'Dados do município e geração do plano, do relatório do inventário, da minuta do conselho e do kit do Mapa.', dadosDone, dadosMunicipioFields.length, '#/documentos', 'Preencher dados'));
    grid.appendChild(moduleCard('1. Plano Municipal de Turismo', 'Os 9 passos guiados, com espaço para anotar diagnóstico, metas e projetos.', planoDone, planoIds.length, '#/plano'));
    grid.appendChild(moduleCard('2. Inventário da oferta turística', '43 fichas para preencher no celular ou no computador, em três blocos.', inv.concluida, 43, '#/inventario'));
    grid.appendChild(moduleCard('3. Conselho de turismo', 'O que o conselho precisa e as minutas para fundamentar a criação.', 0, 0, '#/conselho'));
    grid.appendChild(moduleCard('4. Mapa do Turismo Brasileiro', 'Os 5 critérios, os documentos e o passo a passo no SISMAPA.', mapaDone, mapaIds.length, '#/mapa'));
    g.appendChild(grid);
    root.appendChild(g);

    var g2 = group('Fontes oficiais', '');
    var p2 = el('p', 'tm-p');
    p2.appendChild(document.createTextNode('Todas as regras citadas neste guia vêm de documentos oficiais, listados e linkados em '));
    var lf = el('a', null, 'Fontes');
    lf.href = '#/fontes';
    p2.appendChild(lf);
    p2.appendChild(document.createTextNode('.'));
    g2.appendChild(p2);
    root.appendChild(g2);
  }

  function pagePlano(root) {
    var ids = allIdsOf(planoSteps);
    var done = ids.filter(function (id) { return store.marks[id]; }).length;

    var g1 = group('Planejamento do turismo municipal', 'Plano Municipal de Turismo');
    var p = el('p', 'tm-p');
    p.appendChild(document.createTextNode('O plano municipal é construção coletiva: pesquisa, diagnóstico, metas, aprovação e execução. Marque as etapas concluídas e anote o conteúdo de cada passo. Suas anotações montam o documento final na seção '));
    var lnk = el('a', null, 'Documentos');
    lnk.href = '#/documentos';
    p.appendChild(lnk);
    p.appendChild(document.createTextNode('. O passo 1 ganhou seção própria: '));
    var l2 = el('a', null, 'Inventário da oferta turística');
    l2.href = '#/inventario';
    p.appendChild(l2);
    p.appendChild(document.createTextNode(', com 43 fichas para preencher.'));
    g1.appendChild(p);
    g1.appendChild(progress(done, ids.length, 'Etapas concluídas'));
    g1.appendChild(stepList(planoSteps, planoInputs));
    g1.appendChild(savedNote());
    g1.appendChild(resetButton(ids));
    root.appendChild(g1);

    var g2 = group('Liga com o Mapa', '');
    var p2 = el('p', 'tm-p');
    p2.appendChild(document.createTextNode('O plano não é exigido para entrar no Mapa do Turismo, mas quem entra assume o compromisso de ter um planejamento municipal. Começar por aqui deixa o cadastro muito mais fácil. '));
    var l3 = el('a', null, 'Ver o caminho do Mapa');
    l3.href = '#/mapa';
    p2.appendChild(l3);
    g2.appendChild(p2);
    root.appendChild(g2);
  }

  function pageInventario(root) {
    var inv = inventarioCounts();

    var g1 = group('Passo 1 do plano municipal', 'Inventário da oferta turística');
    g1.appendChild(el('p', 'tm-p', 'Antes de planejar, é preciso saber o que já existe. Preencha as 43 fichas direto aqui, em campo ou no gabinete: cada uma guarda o que é, como chegar, estrutura, conservação e quem administra. No fim, a seção Documentos monta o relatório completo do inventário.'));
    g1.appendChild(progress(inv.concluida, 43, 'Fichas concluídas'));
    if (inv.andamento || inv.naoaplica) {
      g1.appendChild(el('p', 'tm-saved', inv.andamento + (inv.andamento === 1 ? ' em levantamento · ' : ' em levantamento · ') + inv.naoaplica + (inv.naoaplica === 1 ? ' não aplicável' : ' não aplicáveis')));
    }
    g1.appendChild(inventarioList());
    g1.appendChild(savedNote());
    var docRow = el('div', 'tm-reset');
    docRow.appendChild(docButton('#/doc/inventario', 'Gerar relatório do inventário'));
    g1.appendChild(docRow);
    root.appendChild(g1);

    var g2 = group('O que toda ficha pergunta', '');
    g2.appendChild(bullets(fichaComum));
    root.appendChild(g2);

    var g3 = group('Na prática', '');
    g3.appendChild(bullets(dicasInventario));
    var cap = el('p', 'tm-saved');
    cap.appendChild(document.createTextNode('A base metodológica deste roteiro está citada em '));
    var lf = el('a', null, 'Fontes');
    lf.href = '#/fontes';
    lf.style.color = 'var(--teal)';
    cap.appendChild(lf);
    cap.appendChild(document.createTextNode('.'));
    g3.appendChild(cap);
    root.appendChild(g3);
  }

  function pageConselho(root) {
    var ids = conselhoDocs.map(function (c) { return c.id; });
    var done = ids.filter(function (id) { return store.marks[id]; }).length;

    var g1 = group('Base do turismo municipal', 'Conselho Municipal de Turismo');
    g1.appendChild(el('p', 'tm-p', 'O conselho é o espaço onde poder público, trade e comunidade decidem juntos os rumos do turismo. Ele é exigido pelo Mapa do Turismo Brasileiro e dá sustentação política ao plano municipal. Este guia gera uma exposição de motivos e uma minuta de decreto, já com os dados do município, para a assessoria jurídica adaptar e publicar.'));
    g1.appendChild(callout('Atenção', 'note', 'As minutas são modelos originais de apoio. Antes de publicar, leve à assessoria jurídica da prefeitura para adaptar à legislação do município.'));
    var docRow = el('div', 'tm-reset');
    docRow.appendChild(docButton('#/doc/conselho', 'Gerar documentos do conselho'));
    g1.appendChild(docRow);
    root.appendChild(g1);

    var g2 = group('Para o Mapa, o conselho precisa de', '');
    g2.appendChild(progress(done, ids.length, 'Documentos reunidos'));
    var ul = el('ul', 'tm-checks');
    conselhoDocs.forEach(function (t) {
      var li = el('li');
      var on = !!store.marks[t.id];
      var btn = checkBtn(t.id);
      var ct = el('span', 'tm-check-text');
      ct.appendChild(el('span', on ? 'tm-check-label is-on' : 'tm-check-label', t.label));
      btn.appendChild(ct);
      btn.addEventListener('click', function () {
        if (store.marks[t.id]) { delete store.marks[t.id]; } else { store.marks[t.id] = true; }
        save();
        renderPage();
      });
      li.appendChild(btn);
      ul.appendChild(li);
    });
    g2.appendChild(ul);
    g2.appendChild(el('p', 'tm-saved', 'Conselho instituído no mesmo mês do cadastro no Mapa dispensa as atas de reunião e o plano de trabalho.'));
    g2.appendChild(savedNote());
    g2.appendChild(resetButton(ids));
    root.appendChild(g2);
  }

  function pageMapa(root) {
    var ids = allIdsOf(mapaSteps);
    var done = ids.filter(function (id) { return store.marks[id]; }).length;

    var g1 = group('Portaria MTur nº 1, de 30 de janeiro de 2026', 'Os 5 critérios de entrada');
    g1.appendChild(el('p', 'tm-p', 'O Mapa do Turismo Brasileiro é o instrumento que organiza as regiões turísticas do país e orienta as políticas públicas do Ministério do Turismo. Para entrar, o município precisa cumprir cinco critérios e reunir estes documentos.'));
    g1.appendChild(progress(done, ids.length, 'Documentos reunidos'));
    g1.appendChild(stepList(mapaSteps, null));
    g1.appendChild(savedNote());
    g1.appendChild(resetButton(ids));
    g1.appendChild(callout('Regra vigente', 'warning', 'Estes critérios vêm da Portaria MTur nº 1/2026, que revogou a Portaria MTur nº 9/2025. Estados e o DF podem acrescentar exigências próprias, então confirme sempre com o órgão estadual de turismo.'));
    var docRow = el('div', 'tm-reset');
    docRow.appendChild(docButton('#/doc/mapa', 'Gerar kit do Mapa'));
    g1.appendChild(docRow);
    root.appendChild(g1);

    var g2 = group('Passo a passo no sistema', '');
    g2.appendChild(numList(fluxoMapa));
    root.appendChild(g2);

    var g3 = group('Depois de entrar', '');
    g3.appendChild(el('p', 'tm-p', 'Ao entrar no Mapa, o município assume compromissos permanentes:'));
    g3.appendChild(bullets(compromissos));
    g3.appendChild(callout('Renovação', 'warning', 'O cadastro vale 1 ano e deve ser renovado com pelo menos 90 dias de antecedência. A participação ativa na IGR é comprovada com declaração do dirigente máximo da instância. Cadastro não renovado sai do Mapa automaticamente.'));
    root.appendChild(g3);

    var g4 = group('As três categorias', '');
    var rows = [
      { n: 1, name: 'Município turístico', detail: 'Concentra o maior fluxo de visitantes e os principais atrativos e serviços da região.' },
      { n: 2, name: 'Oferta turística complementar', detail: 'Tem atrativos e serviços que somam à oferta dos municípios turísticos vizinhos.' },
      { n: 3, name: 'Apoio ao turismo', detail: 'Fluxo pequeno ou inexistente, mas fornece mão de obra, serviços e produtos para a região turística.' }
    ];
    rows.forEach(function (r) {
      var row = el('div', 'tm-row');
      row.appendChild(el('span', 'tm-row-num', String(r.n)));
      var body = el('div');
      body.appendChild(el('span', 'tm-row-name', r.name));
      body.appendChild(el('span', 'tm-row-detail', r.detail));
      row.appendChild(body);
      g4.appendChild(row);
    });
    g4.appendChild(el('p', 'tm-saved', 'Nomenclatura adotada em março de 2025; antes as categorias eram as letras de A a E.'));
    root.appendChild(g4);
  }

  function pageFontes(root) {
    var g = group('Tudo oficial, conferido em 27 de novembro de 2026', 'Fontes');
    fontes.forEach(function (f, i) {
      var row = el('div', 'tm-src');
      row.appendChild(el('span', 'tm-src-num', String(i + 1)));
      var body = el('span', 'tm-src-body');
      var a = el('a', null, f.label);
      a.href = f.href;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      body.appendChild(a);
      body.appendChild(el('span', 'tm-src-desc', f.desc));
      row.appendChild(body);
      g.appendChild(row);
    });
    root.appendChild(g);
  }

  function docCompleteness() {
    var planoKeys = [];
    Object.keys(planoInputs).forEach(function (pid) {
      planoInputs[pid].forEach(function (f) { planoKeys.push(pid + '.' + f.id); });
    });
    var planoDone = planoKeys.filter(function (k) { return val('plano', k).trim(); }).length;
    var inv = inventarioCounts();
    var mapaIds = allIdsOf(mapaSteps);
    var mapaDone = mapaIds.filter(function (id) { return store.marks[id]; }).length;
    var dadosMin = ['municipio', 'uf', 'orgao', 'gestor', 'prefeito', 'dataDoc'];
    var dadosDone = dadosMin.filter(function (id) { return dval(id).trim(); }).length;
    return {
      plano: { done: planoDone, total: planoKeys.length },
      inventario: { done: inv.concluida, total: 43 },
      conselho: { done: dadosDone, total: dadosMin.length },
      mapa: { done: mapaDone, total: mapaIds.length }
    };
  }

  function pageDocumentos(root) {
    var comp = docCompleteness();

    var g1 = group('Base de todos os documentos', 'Dados do município');
    g1.appendChild(el('p', 'tm-p', 'Preencha uma vez; estes dados entram automaticamente no plano, no relatório do inventário, nas minutas do conselho e no kit do Mapa.'));
    dadosMunicipioFields.forEach(function (f) {
      g1.appendChild(textLine('dados', f.id, f.label, f.ph));
    });
    g1.appendChild(savedNote());
    root.appendChild(g1);

    var g2 = group('Gerar e baixar', 'Documentos prontos');
    g2.appendChild(el('p', 'tm-p', 'Cada documento abre em uma página própria. Use o botão imprimir do navegador para salvar em PDF, ou copie o texto para editar no Word. Campos ainda não preenchidos aparecem marcados no documento.'));

    var docs = [
      { href: '#/doc/plano', title: 'Plano Municipal de Turismo', desc: 'Documento completo do plano, montado com as anotações dos 9 passos e o resumo do inventário.', c: comp.plano, unit: 'anotações' },
      { href: '#/doc/inventario', title: 'Relatório do inventário da oferta turística', desc: 'Todas as 43 fichas com situação e conteúdo levantado.', c: comp.inventario, unit: 'fichas concluídas' },
      { href: '#/doc/conselho', title: 'Criação do conselho: exposição de motivos e minuta de decreto', desc: 'Fundamenta a criação do conselho e traz a minuta pronta para a assessoria jurídica adaptar.', c: comp.conselho, unit: 'dados usados' },
      { href: '#/doc/mapa', title: 'Kit de cadastro no Mapa do Turismo', desc: 'Situação dos 5 critérios, documentos para anexar, assinaturas do termo e o passo a passo no SISMAPA.', c: comp.mapa, unit: 'itens reunidos' }
    ];
    docs.forEach(function (d) {
      var card = el('div', 'tm-doccard');
      card.appendChild(el('span', 'tm-card-title', d.title));
      card.appendChild(el('span', 'tm-card-desc', d.desc));
      card.appendChild(progress(d.c.done, d.c.total, d.unit));
      var row = el('div', 'tm-reset');
      row.appendChild(docButton(d.href));
      card.appendChild(row);
      g2.appendChild(card);
    });
    root.appendChild(g2);
  }

  /* ---------- documentos gerados ---------- */

  function ph(label) {
    var s = el('span', 'tm-ph', '[' + label + ': preencher em Documentos]');
    return s;
  }
  function dv(id, label) {
    var v = dval(id).trim();
    return v ? document.createTextNode(v) : ph(label || id);
  }
  function pv(key, label) {
    var v = val('plano', key).trim();
    return v ? document.createTextNode(v) : ph(label || key);
  }

  function docShell(title) {
    var wrap = el('div', 'tm-docwrap');
    var bar = el('div', 'tm-toolbar no-print');
    var back = el('a', 'tm-btn-ghost', '← Voltar');
    back.href = '#/documentos';
    bar.appendChild(back);
    var printBtn = el('button', 'tm-btn', 'Imprimir / salvar em PDF');
    printBtn.type = 'button';
    printBtn.addEventListener('click', function () { window.print(); });
    bar.appendChild(printBtn);
    var copyBtn = el('button', 'tm-btn-ghost', 'Copiar texto');
    copyBtn.type = 'button';
    copyBtn.addEventListener('click', function () {
      var doc = wrap.querySelector('.tm-doc');
      var txt = doc ? doc.innerText : '';
      function done() { copyBtn.textContent = 'Texto copiado'; setTimeout(function () { copyBtn.textContent = 'Copiar texto'; }, 2000); }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(done, done);
      } else { done(); }
    });
    bar.appendChild(copyBtn);
    wrap.appendChild(bar);
    var doc = el('article', 'tm-doc');
    wrap.appendChild(doc);
    return { wrap: wrap, doc: doc };
  }

  function h1d(doc, text) { doc.appendChild(el('h1', 'tm-doc-title', text)); }
  function h2d(doc, text) { doc.appendChild(el('h2', 'tm-doc-h2', text)); }
  function h3d(doc, text) { doc.appendChild(el('h3', 'tm-doc-h3', text)); }
  function pd(doc, node) {
    var p = el('p', 'tm-doc-p');
    if (typeof node === 'string') p.appendChild(document.createTextNode(node));
    else p.appendChild(node);
    doc.appendChild(p);
  }
  function multiPd(doc, text) {
    text.split('\n').forEach(function (line) {
      if (line.trim()) pd(doc, line.trim());
    });
  }
  function fieldOrPh(doc, key, label) {
    var v = val('plano', key).trim();
    if (v) multiPd(doc, v);
    else { var p = el('p', 'tm-doc-p'); p.appendChild(ph(label)); doc.appendChild(p); }
  }
  function todayBR() {
    var d = new Date();
    var meses = ['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
    return d.getDate() + ' de ' + meses[d.getMonth()] + ' de ' + d.getFullYear();
  }

  function docPlano(doc) {
    var mun = dval('municipio').trim() || 'Município';
    var uf = dval('uf').trim();
    h1d(doc, 'Plano Municipal de Turismo de ' + mun + (uf ? ' (' + uf + ')' : ''));
    var meta = el('p', 'tm-doc-meta');
    meta.appendChild(dv('orgao', 'órgão de turismo'));
    meta.appendChild(document.createTextNode(' · '));
    meta.appendChild(dv('gestor', 'gestor responsável'));
    meta.appendChild(document.createTextNode(' · Documento gerado em ' + todayBR() + '.'));
    doc.appendChild(meta);

    h2d(doc, '1. Apresentação');
    pd(doc, 'Este plano organiza o desenvolvimento do turismo de ' + mun + ': parte do levantamento de tudo o que o município oferece ao visitante, cruza com quem é esse visitante e com a concorrência, e transforma o diagnóstico em metas, programas e projetos, com execução e avaliação contínuas. Foi construído de forma participativa e será aprovado pelo Conselho Municipal de Turismo e pela Câmara de Vereadores.');

    h2d(doc, '2. Diagnóstico do turismo');
    h3d(doc, '2.1 Inventário da oferta turística');
    var inv = inventarioCounts();
    pd(doc, 'O inventário do município está organizado em 43 fichas, em três blocos: o município e sua estrutura, quem recebe o visitante e o que atrai o turista. Situação do levantamento nesta data: ' + inv.concluida + ' fichas concluídas, ' + inv.andamento + ' em levantamento, ' + inv.naoaplica + (inv.naoaplica === 1 ? ' não aplicável e ' : ' não aplicáveis e ') + inv.pendente + ' não iniciadas. O relatório completo do inventário é gerado à parte, a partir das fichas preenchidas.');
    h3d(doc, '2.2 Perfil do visitante');
    fieldOrPh(doc, 'p2.perfil', 'Perfil do visitante');
    h3d(doc, '2.3 Concorrência e diferencial');
    fieldOrPh(doc, 'p3.concorrencia', 'Concorrência e diferencial');
    h3d(doc, '2.4 Matriz SWOT');
    var swot = [['Pontos fortes', 'p4.forcas'], ['Pontos fracos', 'p4.fraquezas'], ['Oportunidades', 'p4.oportunidades'], ['Ameaças', 'p4.ameacas']];
    swot.forEach(function (s) {
      var p = el('p', 'tm-doc-p');
      p.appendChild(el('strong', null, s[0] + ': '));
      var v = val('plano', s[1]).trim();
      if (v) p.appendChild(document.createTextNode(v)); else p.appendChild(ph(s[0]));
      doc.appendChild(p);
    });

    h2d(doc, '3. Cenários e metas');
    fieldOrPh(doc, 'p5.metas', 'Cenários e metas');

    h2d(doc, '4. Programas e projetos');
    fieldOrPh(doc, 'p6.projetos', 'Programas e projetos');

    h2d(doc, '5. Implantação e acompanhamento');
    h3d(doc, '5.1 Execução');
    fieldOrPh(doc, 'p8.execucao', 'Andamento da execução');
    h3d(doc, '5.2 Monitoramento e avaliação');
    fieldOrPh(doc, 'p9.indicadores', 'Indicadores e avaliação');

    h2d(doc, '6. Aprovação e participação social');
    function marca(id) { return store.marks[id] ? 'realizado' : 'pendente'; }
    pd(doc, 'Apresentação do plano em audiências públicas: ' + marca('p7a') + '. Aprovação no Conselho Municipal de Turismo: ' + marca('p7b') + '. Encaminhamento à Câmara de Vereadores: ' + marca('p7c') + '.');

    var sign = el('div', 'tm-doc-sign');
    var l1 = el('p', 'tm-doc-p');
    l1.appendChild(dv('dataDoc', 'cidade e data'));
    sign.appendChild(l1);
    var l2 = el('p', 'tm-doc-sign-line');
    l2.appendChild(dv('gestor', 'gestor responsável'));
    sign.appendChild(l2);
    sign.appendChild(el('p', 'tm-doc-sign-sub', 'Gestor(a) de turismo'));
    var l3 = el('p', 'tm-doc-sign-line');
    l3.appendChild(dv('prefeito', 'prefeito(a)'));
    sign.appendChild(l3);
    sign.appendChild(el('p', 'tm-doc-sign-sub', 'Prefeito(a) Municipal'));
    doc.appendChild(sign);
  }

  function docInventario(doc) {
    var mun = dval('municipio').trim() || 'Município';
    var uf = dval('uf').trim();
    h1d(doc, 'Relatório do inventário da oferta turística: ' + mun + (uf ? ' (' + uf + ')' : ''));
    var inv = inventarioCounts();
    var meta = el('p', 'tm-doc-meta', 'Gerado em ' + todayBR() + ' · ' + inv.concluida + ' de 43 fichas concluídas, ' + inv.andamento + ' em levantamento, ' + inv.naoaplica + ' não aplicáveis.');
    doc.appendChild(meta);

    inventarioBlocks.forEach(function (block) {
      h2d(doc, 'Bloco ' + block.num + ': ' + block.title);
      var any = false;
      block.tasks.forEach(function (t) {
        var f = store.fichas[t.id] || {};
        var st = f.status || 'pendente';
        var hasContent = fichaFields.some(function (ff) { return f[ff.id] && f[ff.id].trim(); });
        if (st === 'pendente' && !hasContent) return;
        any = true;
        h3d(doc, t.label + ' (' + statusLabel(st) + ')');
        if (t.detail) pd(doc, t.detail);
        fichaFields.forEach(function (ff) {
          var v = (f[ff.id] || '').trim();
          if (!v) return;
          var p = el('p', 'tm-doc-p');
          p.appendChild(el('strong', null, ff.label + ': '));
          p.appendChild(document.createTextNode(v));
          doc.appendChild(p);
        });
      });
      if (!any) pd(doc, 'Nenhuma ficha deste bloco foi iniciada.');
    });
  }

  function docConselho(doc) {
    var mun = dval('municipio').trim() || 'Município';
    var uf = dval('uf').trim() || 'UF';

    h1d(doc, 'Criação do Conselho Municipal de Turismo: ' + mun + ' (' + uf + ')');
    var note = callout('Atenção', 'note', 'Minutas originais de apoio, redigidas para este guia. Antes de publicar, leve à assessoria jurídica da prefeitura para adaptar à legislação do município.');
    doc.appendChild(note);

    h2d(doc, 'Peça 1: exposição de motivos');
    pd(doc, 'O turismo, quando planejado e bem gerido, está entre as atividades que mais geram emprego e renda para os municípios brasileiros, movimentando comércio, serviços, cultura e meio ambiente. A Constituição Federal determina, no art. 180, que a União, os Estados, o Distrito Federal e os Municípios promovam e incentivem o turismo como fator de desenvolvimento social e econômico.');
    var p1 = el('p', 'tm-doc-p');
    p1.appendChild(document.createTextNode('Para que essa promoção seja contínua e tenha a participação da sociedade, é preciso um espaço permanente em que poder público, empresários, trabalhadores, comunidade e entidades discutam e decidam juntos os rumos do turismo de '));
    p1.appendChild(dv('municipio', 'município'));
    p1.appendChild(document.createTextNode('. Esse espaço é o Conselho Municipal de Turismo.'));
    doc.appendChild(p1);
    pd(doc, 'A existência de um conselho de turismo em funcionamento também é um dos critérios para a participação do município no Mapa do Turismo Brasileiro, instrumento do Ministério do Turismo que organiza as regiões turísticas do país e orienta políticas públicas e investimentos federais.');
    var p2 = el('p', 'tm-doc-p');
    p2.appendChild(dv('orgao', 'órgão de turismo'));
    p2.appendChild(document.createTextNode(' propõe, assim, a criação do Conselho Municipal de Turismo de '));
    p2.appendChild(dv('municipio', 'município'));
    p2.appendChild(document.createTextNode(', nos termos da minuta de decreto que acompanha esta exposição.'));
    doc.appendChild(p2);
    var pl = el('p', 'tm-doc-p');
    pl.appendChild(dv('dataDoc', 'cidade e data'));
    doc.appendChild(pl);
    var pg = el('p', 'tm-doc-p');
    pg.appendChild(dv('gestor', 'gestor responsável'));
    pg.appendChild(document.createTextNode(', '));
    pg.appendChild(dv('orgao', 'órgão de turismo'));
    doc.appendChild(pg);

    h2d(doc, 'Peça 2: minuta de decreto');
    pd(doc, 'DECRETO Nº ____, DE __ DE ________ DE 20__');
    var p3 = el('p', 'tm-doc-p');
    p3.appendChild(document.createTextNode('Institui o Conselho Municipal de Turismo de '));
    p3.appendChild(dv('municipio', 'município'));
    p3.appendChild(document.createTextNode('.'));
    doc.appendChild(p3);
    var p4 = el('p', 'tm-doc-p');
    p4.appendChild(document.createTextNode('O(A) Prefeito(a) Municipal de '));
    p4.appendChild(dv('municipio', 'município'));
    p4.appendChild(document.createTextNode(', Estado de '));
    p4.appendChild(dv('uf', 'UF'));
    p4.appendChild(document.createTextNode(', no uso de suas atribuições legais,'));
    doc.appendChild(p4);
    pd(doc, 'DECRETA:');
    var a1 = el('p', 'tm-doc-p');
    a1.appendChild(document.createTextNode('Art. 1º Fica criado o Conselho Municipal de Turismo (COMTUR) de '));
    a1.appendChild(dv('municipio', 'município'));
    a1.appendChild(document.createTextNode(', órgão colegiado de caráter deliberativo e consultivo, vinculado a '));
    a1.appendChild(dv('orgao', 'órgão de turismo'));
    a1.appendChild(document.createTextNode('.'));
    doc.appendChild(a1);
    pd(doc, 'Art. 2º O COMTUR tem por finalidades:');
    doc.appendChild(bullets([
      'acompanhar e deliberar sobre as ações do turismo municipal;',
      'acompanhar a elaboração, a execução e a avaliação do Plano Municipal de Turismo;',
      'mobilizar a sociedade em favor do desenvolvimento do turismo;',
      'acompanhar a aplicação dos recursos públicos destinados ao turismo;',
      'atender às exigências do Mapa do Turismo Brasileiro e de outros programas do Ministério do Turismo.'
    ]));
    pd(doc, 'Art. 3º O COMTUR será composto por representantes do poder público municipal e da sociedade civil, em número paritário, definidos em ato do(a) Prefeito(a), assegurada a participação de entidades do trade turístico e da comunidade.');
    pd(doc, 'Parágrafo único. O mandato dos representantes será de dois anos, permitida a recondução.');
    pd(doc, 'Art. 4º O COMTUR reunir-se-á ordinariamente a cada dois meses e, extraordinariamente, sempre que convocado por seu presidente ou pela maioria de seus membros.');
    pd(doc, 'Art. 5º Este decreto entra em vigor na data de sua publicação.');
    var pl2 = el('p', 'tm-doc-p');
    pl2.appendChild(dv('dataDoc', 'cidade e data'));
    doc.appendChild(pl2);
    var sign = el('div', 'tm-doc-sign');
    var l3 = el('p', 'tm-doc-sign-line');
    l3.appendChild(dv('prefeito', 'prefeito(a)'));
    sign.appendChild(l3);
    var psub = el('p', 'tm-doc-sign-sub');
    psub.appendChild(document.createTextNode('Prefeito(a) Municipal de '));
    psub.appendChild(dv('municipio', 'município'));
    sign.appendChild(psub);
    doc.appendChild(sign);
  }

  function docMapa(doc) {
    var mun = dval('municipio').trim() || 'Município';
    var uf = dval('uf').trim() || 'UF';
    h1d(doc, 'Kit de cadastro no Mapa do Turismo Brasileiro: ' + mun + ' (' + uf + ')');
    var meta = el('p', 'tm-doc-meta');
    meta.appendChild(dv('orgao', 'órgão de turismo'));
    meta.appendChild(document.createTextNode(' · '));
    meta.appendChild(dv('gestor', 'gestor responsável'));
    meta.appendChild(document.createTextNode(' · Gerado em ' + todayBR() + '.'));
    doc.appendChild(meta);

    h2d(doc, '1. Situação dos cinco critérios');
    mapaSteps.forEach(function (s) {
      var done = s.tasks.filter(function (t) { return store.marks[t.id]; }).length;
      var p = el('p', 'tm-doc-p');
      p.appendChild(el('strong', null, s.num + '. ' + s.title + ': '));
      p.appendChild(document.createTextNode(done + ' de ' + s.tasks.length + (s.tasks.length === 1 ? ' documento' : ' documentos') + ': ' + s.tasks.map(function (t) { return t.label + ' (' + (store.marks[t.id] ? 'ok' : 'pendente') + ')'; }).join('; ') + '.'));
      doc.appendChild(p);
    });

    h2d(doc, '2. Termo de compromisso');
    pd(doc, 'O termo segue o modelo oficial do Anexo II da Portaria MTur nº 1/2026 (link em Fontes). Ele precisa das três assinaturas:');
    var sigs = el('ul', 'tm-bullets');
    var s1 = el('li'); s1.appendChild(document.createTextNode('Prefeito(a): ')); s1.appendChild(dv('prefeito', 'prefeito(a)')); sigs.appendChild(s1);
    var s2 = el('li'); s2.appendChild(document.createTextNode('Dirigente responsável pelo turismo: ')); s2.appendChild(dv('gestor', 'gestor responsável')); sigs.appendChild(s2);
    var s3 = el('li'); s3.appendChild(document.createTextNode('Presidente do conselho: ')); s3.appendChild(dv('presidenteConselho', 'presidente do conselho')); sigs.appendChild(s3);
    doc.appendChild(sigs);

    h2d(doc, '3. Passo a passo no SISMAPA');
    doc.appendChild(numList(fluxoMapa));

    h2d(doc, '4. Compromissos após a entrada no Mapa');
    doc.appendChild(bullets(compromissos));
    pd(doc, 'Renovação: o cadastro vale 1 ano e deve ser renovado com pelo menos 90 dias de antecedência. A participação ativa na IGR é comprovada com declaração do dirigente máximo da instância. Cadastro não renovado sai do Mapa automaticamente.');
  }

  function renderDoc(which, app) {
    var sh = docShell();
    if (which === 'plano') docPlano(sh.doc);
    else if (which === 'inventario') docInventario(sh.doc);
    else if (which === 'conselho') docConselho(sh.doc);
    else docMapa(sh.doc);
    app.appendChild(sh.wrap);
    document.title = 'Documento: ' + which;
  }

  /* ---------- shell ---------- */

  var NAV = [
    { path: '/', label: 'Início' },
    { path: '/plano', label: 'Plano' },
    { path: '/inventario', label: 'Inventário' },
    { path: '/conselho', label: 'Conselho' },
    { path: '/mapa', label: 'Mapa' },
    { path: '/documentos', label: 'Documentos' },
    { path: '/fontes', label: 'Fontes' }
  ];

  function renderPage() {
    var r = route();
    var app = document.getElementById('app');
    app.innerHTML = '';

    if (r.indexOf('/doc/') === 0) {
      renderDoc(r.replace('/doc/', ''), app);
      return;
    }
    document.title = 'Do plano municipal ao Mapa do Turismo';

    var page = el('div', 'tm-page');

    page.appendChild(el('p', 'tm-kicker', '9 passos · 43 fichas · 5 critérios · documentos prontos'));
    page.appendChild(el('h1', 'tm-title', 'Do plano municipal ao Mapa do Turismo'));
    page.appendChild(el('p', 'tm-intro', 'O guia completo do gestor municipal de turismo: monte o plano, preencha o inventário, fundamente o conselho e gere o material para cadastrar o município no Mapa do Turismo Brasileiro. Tudo aqui dentro, salvo neste aparelho.'));
    var heroFig = el('figure', 'tm-hero');
    var img = el('img');
    img.src = 'hero.jpg';
    img.alt = 'Ilustração de um mapa do Brasil com cidades históricas, uma rota pontilhada, uma lista de verificação e uma bússola';
    heroFig.appendChild(img);
    page.appendChild(heroFig);

    var nav = el('nav', 'tm-nav');
    nav.setAttribute('aria-label', 'Seções');
    NAV.forEach(function (n) {
      var a = el('a', r === n.path ? 'active' : null, n.label);
      a.href = '#' + n.path;
      if (r === n.path) a.setAttribute('aria-current', 'page');
      nav.appendChild(a);
    });
    page.appendChild(nav);

    var content = el('main');
    if (r === '/plano') pagePlano(content);
    else if (r === '/inventario') pageInventario(content);
    else if (r === '/conselho') pageConselho(content);
    else if (r === '/mapa') pageMapa(content);
    else if (r === '/documentos') pageDocumentos(content);
    else if (r === '/fontes') pageFontes(content);
    else pageInicio(content);
    page.appendChild(content);

    page.appendChild(el('footer', 'tm-closing', 'Conteúdo conferido em 27 de novembro de 2026 nas fontes oficiais listadas. Guia didático: dados, anotações e marcações ficam salvos apenas neste aparelho; nada é enviado a prefeituras ou ao Ministério do Turismo.'));
    app.appendChild(page);
  }

  window.addEventListener('hashchange', function () {
    renderPage();
    window.scrollTo(0, 0);
  });

  renderPage();

  if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) {
    navigator.serviceWorker.register('sw.js').catch(function () {});
  }
})();
