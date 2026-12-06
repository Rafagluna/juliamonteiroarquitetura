/* Júlia Monteiro · Portfólio — jQuery */
$(function () {
  var $body = $('body');
  var $win = $(window);

  /* ---------- Intro de 3s ---------- */
  var INTRO_MS = 3000;
  var introDone = false;
  function endIntro() {
    if (introDone) return;
    introDone = true;
    $('#intro').addClass('out');
    $body.removeClass('is-loading').addClass('loaded');
    setTimeout(function () { $('#intro').remove(); }, 700);
  }
  // 2,5s de animação + 0,5s de fade = 3s
  setTimeout(endIntro, INTRO_MS - 500);
  $('#intro').on('click', endIntro); // permite pular

  /* ---------- Cabeçalho ---------- */
  var $header = $('.site-header');
  function onScroll() {
    $header.toggleClass('scrolled', $win.scrollTop() > 60);
  }
  $win.on('scroll', onScroll); onScroll();

  $('.nav-toggle').on('click', function () { $header.toggleClass('nav-open'); });
  $('.main-nav a').on('click', function () { $header.removeClass('nav-open'); });

  /* ---------- WhatsApp flutuante some onde já há botão de WhatsApp (hero e contato) ---------- */
  if ('IntersectionObserver' in window) {
    [['.hero', 'at-hero', .35], ['#contato', 'at-contato', .25]].forEach(function (cfg) {
      var el = $(cfg[0])[0];
      if (!el) return;
      new IntersectionObserver(function (en) {
        $body.toggleClass(cfg[1], en[0].isIntersecting && en[0].intersectionRatio > cfg[2]);
      }, { threshold: [0, .25, .35, .6, 1] }).observe(el);
    });
  }

  /* ---------- Animações da hero com o mouse ---------- */
  var $hero = $('.hero'), heroEl = $hero[0];
  var cur = { x: 0, y: 0 }, tgt = { x: 0, y: 0 };
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var touch = window.matchMedia('(hover: none)').matches;

  if (!reduced && !touch) {
    $hero.on('mousemove', function (e) {
      var r = heroEl.getBoundingClientRect();
      var px = e.clientX - r.left, py = e.clientY - r.top;
      tgt.x = (px / r.width - .5) * 2;   // -1 .. 1
      tgt.y = (py / r.height - .5) * 2;
      heroEl.style.setProperty('--gx', px + 'px');
      heroEl.style.setProperty('--gy', py + 'px');
      heroEl.style.setProperty('--px', px + 'px');
      heroEl.style.setProperty('--py', py + 'px');
      $hero.find('.coord').text(Math.round(px) + ' · ' + Math.round(py));
    }).on('mouseleave', function () { tgt.x = 0; tgt.y = 0; });

    (function loop() {
      cur.x += (tgt.x - cur.x) * .07;
      cur.y += (tgt.y - cur.y) * .07;
      heroEl.style.setProperty('--mx', cur.x.toFixed(4));
      heroEl.style.setProperty('--my', cur.y.toFixed(4));
      requestAnimationFrame(loop);
    })();
  }

  /* ---------- Moldura animada da foto (reage ao mouse) ---------- */
  var $foto = $('#foto'), fotoEl = $foto[0];
  if (!touch) {
    $foto.on('mousemove', function (e) {
      var r = fotoEl.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      fotoEl.style.setProperty('--bx', (-x * 22) + 'px');
      fotoEl.style.setProperty('--by', (-y * 22) + 'px');
    }).on('mouseleave', function () {
      fotoEl.style.setProperty('--bx', '0px');
      fotoEl.style.setProperty('--by', '0px');
    });
  }

  /* ---------- Revelar ao rolar + contadores ---------- */
  function fmt(v, dec) { return v.toFixed(dec).replace('.', ','); }
  function runCount($el) {
    var to = parseFloat($el.data('to')), dec = $el.data('dec') || 0;
    var pre = $el.data('prefix') || '', suf = $el.data('suffix') || '';
    $({ v: 0 }).animate({ v: to }, {
      duration: 1600, easing: 'swing',
      step: function (now) { $el.text(pre + fmt(now, dec) + suf); },
      complete: function () { $el.text(pre + fmt(to, dec) + suf); }
    });
  }

  var $items = $('.reveal, .reveal-img, .foto');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var $t = $(en.target);
        $t.addClass('in');
        $t.find('.count').each(function () { runCount($(this)); });
        io.unobserve(en.target);
      });
    }, { threshold: .15 });
    $items.each(function () { io.observe(this); });
  } else {
    $items.addClass('in');
  }

  /* ---------- Modal "Ver mais detalhes" ---------- */
  var $modal = $('#modal');
  var cur = { p: null, i: 0 }; // projeto e imagem abertos no modal
  function openProject(key) {
    var p = window.PROJETOS && window.PROJETOS[key];
    if (!p) return;
    cur.p = p; cur.i = 0;
    $('#modal-eyebrow').text(p.eyebrow);
    $('#modal-title').text(p.titulo);
    $('#modal-text').html($.map(p.texto, function (t) { return '<p>' + t + '</p>'; }).join(''));
    $('#modal-tags').text(p.tags || '');

    var $thumbs = $('.modal-thumbs').empty();
    $.each(p.imagens, function (i, im) {
      $('<button type="button"/>').append($('<img/>').attr({ src: im.src, alt: im.alt }))
        .on('click', function () { showImage(i); }).appendTo($thumbs);
    });
    $thumbs.toggle(p.imagens.length > 1);

    function showImage(i) {
      cur.i = i;
      var im = p.imagens[i];
      var $img = $('.modal-main img');
      $img.hide().attr({ src: im.src, alt: im.alt }).css('object-fit', im.fit || 'cover').fadeIn(350);
      $thumbs.find('button').removeClass('on').eq(i).addClass('on');
      $('#modal-tag').text(im.tag || '').prop('hidden', !im.tag);
      var th = $thumbs.find('button').eq(i)[0];
      if (th && th.scrollIntoView) th.scrollIntoView({ block: 'nearest', inline: 'center' });
    }
    showImage(0);

    $modal.prop('hidden', false);
    // força reflow para a transição
    void $modal[0].offsetWidth;
    $modal.addClass('open').find('.modal-info').scrollTop(0);
    $body.addClass('modal-open');
    $modal.find('.modal-close').trigger('focus');
  }
  function closeModal() {
    $modal.removeClass('open');
    $body.removeClass('modal-open');
    setTimeout(function () { if (!$modal.hasClass('open')) $modal.prop('hidden', true); }, 450);
  }

  $(document).on('click', '[data-projeto]', function (e) {
    e.preventDefault();
    openProject($(this).data('projeto'));
  });
  $modal.on('click', '.modal-backdrop, .modal-close', closeModal);
  $(document).on('keydown', function (e) {
    if ($('#lightbox').hasClass('open')) return; // o zoom trata o próprio teclado
    if (!$modal.hasClass('open')) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      var $b = $('.modal-thumbs button'), i = $b.index($b.filter('.on'));
      var n = e.key === 'ArrowRight' ? i + 1 : i - 1;
      if (n >= 0 && n < $b.length) $b.eq(n).trigger('click');
    }
  });

  /* ---------- Imagem maximizada com zoom (botões, roda, duplo clique, pinça e arrasto) ---------- */
  var $lb = $('#lightbox'), lbImg = document.getElementById('lb-img'), stage = $lb.find('.lb-stage')[0];
  var Z = { s: 1, x: 0, y: 0 }, Z_MAX = 4; // as imagens têm ~1600px: acima de 400% só ficam borradas
  var pts = {}, pinch0 = null, drag0 = null, moved = false, lastTap = 0;

  function clampZ() {
    var W = stage.clientWidth, H = stage.clientHeight;
    var mx = Math.max(0, (lbImg.offsetWidth * Z.s - W) / 2), my = Math.max(0, (lbImg.offsetHeight * Z.s - H) / 2);
    Z.x = Math.min(mx, Math.max(-mx, Z.x));
    Z.y = Math.min(my, Math.max(-my, Z.y));
    if (Z.s <= 1.001) { Z.x = 0; Z.y = 0; }
  }
  function applyZ() {
    clampZ();
    lbImg.style.transform = 'translate(' + Z.x + 'px,' + Z.y + 'px) scale(' + Z.s + ')';
    $('#lb-reset').text(Math.round(Z.s * 100) + '%');
    $lb.toggleClass('zoomed', Z.s > 1.001);
  }
  function zoomAt(f, cx, cy) { // cx, cy: ponto relativo ao centro da tela
    var s2 = Math.min(Z_MAX, Math.max(1, Z.s * f));
    if (s2 === Z.s) return;
    var k = s2 / Z.s;
    Z.x = cx - (cx - Z.x) * k;
    Z.y = cy - (cy - Z.y) * k;
    Z.s = s2;
    applyZ();
  }
  function resetZ() { Z.s = 1; Z.x = 0; Z.y = 0; applyZ(); }
  function rel(ev) { var r = stage.getBoundingClientRect(); return { x: ev.clientX - (r.left + r.width / 2), y: ev.clientY - (r.top + r.height / 2) }; }

  function loadLb() {
    if (!cur.p) return;
    var im = cur.p.imagens[cur.i];
    lbImg.src = im.src; lbImg.alt = im.alt || '';
    $('#lb-tag').text(im.tag || '').prop('hidden', !im.tag);
    $lb.find('.lb-nav').toggle(cur.p.imagens.length > 1);
    resetZ();
  }
  function openLb() {
    if (!cur.p) return;
    loadLb();
    $lb.addClass('open');
    $lb.find('.lb-close').trigger('focus');
  }
  function closeLb() {
    $lb.removeClass('open dragging');
    $modal.find('.modal-expand').trigger('focus');
  }
  function stepLb(d) {
    var n = cur.i + d;
    if (!cur.p || n < 0 || n >= cur.p.imagens.length) return;
    $('.modal-thumbs button').eq(n).trigger('click'); // atualiza o modal e o índice
    loadLb();
  }

  $(document).on('click', '.modal-main img, .modal-expand', openLb);
  $lb.on('click', '.lb-close', closeLb);
  $lb.on('click', '.lb-prev', function () { stepLb(-1); });
  $lb.on('click', '.lb-next', function () { stepLb(1); });
  $('#lb-in').on('click', function () { zoomAt(1.4, 0, 0); });
  $('#lb-out').on('click', function () { zoomAt(1 / 1.4, 0, 0); });
  $('#lb-reset').on('click', resetZ);

  stage.addEventListener('wheel', function (e) {
    e.preventDefault();
    var c = rel(e);
    zoomAt(Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0018)), c.x, c.y);
  }, { passive: false });

  function toggleZoomAt(ev) {
    var c = rel(ev);
    if (Z.s > 1.001) resetZ(); else zoomAt(2.5, c.x, c.y);
  }
  stage.addEventListener('dblclick', toggleZoomAt);

  stage.addEventListener('pointerdown', function (e) {
    try { stage.setPointerCapture(e.pointerId); } catch (_) { /* sem captura, segue normal */ }
    pts[e.pointerId] = { x: e.clientX, y: e.clientY };
    var ids = Object.keys(pts);
    moved = false;
    if (ids.length === 2) {
      var a = pts[ids[0]], b = pts[ids[1]];
      pinch0 = { d: Math.hypot(a.x - b.x, a.y - b.y), s: Z.s };
      drag0 = null;
    } else {
      drag0 = { x: e.clientX, y: e.clientY, zx: Z.x, zy: Z.y };
      $lb.toggleClass('dragging', Z.s > 1.001);
    }
  });
  stage.addEventListener('pointermove', function (e) {
    if (!pts[e.pointerId]) return;
    pts[e.pointerId] = { x: e.clientX, y: e.clientY };
    var ids = Object.keys(pts);
    if (ids.length === 2 && pinch0) {
      var a = pts[ids[0]], b = pts[ids[1]];
      var d = Math.hypot(a.x - b.x, a.y - b.y);
      var mid = rel({ clientX: (a.x + b.x) / 2, clientY: (a.y + b.y) / 2 });
      zoomAt(Math.min(Z_MAX, Math.max(1, pinch0.s * d / pinch0.d)) / Z.s, mid.x, mid.y);
      moved = true;
    } else if (drag0) {
      var dx = e.clientX - drag0.x, dy = e.clientY - drag0.y;
      if (Math.abs(dx) + Math.abs(dy) > 4) moved = true;
      if (Z.s > 1.001) { Z.x = drag0.zx + dx; Z.y = drag0.zy + dy; applyZ(); }
    }
  });
  function endPointer(e) {
    var wasTouch = e.pointerType === 'touch';
    delete pts[e.pointerId];
    if (Object.keys(pts).length < 2) pinch0 = null;
    if (!Object.keys(pts).length) {
      drag0 = null;
      $lb.removeClass('dragging');
      // toque duplo no celular (dblclick não dispara com touch-action:none)
      if (wasTouch && !moved && e.type === 'pointerup') {
        var now = Date.now();
        if (now - lastTap < 320) { toggleZoomAt(e); lastTap = 0; } else { lastTap = now; }
      }
    }
  }
  stage.addEventListener('pointerup', endPointer);
  stage.addEventListener('pointercancel', endPointer);
  $(window).on('resize', function () { if ($lb.hasClass('open')) applyZ(); });
  lbImg.addEventListener('load', function () { if ($lb.hasClass('open')) applyZ(); });

  $(document).on('keydown', function (e) {
    if (!$lb.hasClass('open')) return;
    if (e.key === 'Escape') { closeLb(); e.preventDefault(); }
    else if (e.key === 'ArrowRight') stepLb(1);
    else if (e.key === 'ArrowLeft') stepLb(-1);
    else if (e.key === '+' || e.key === '=') zoomAt(1.4, 0, 0);
    else if (e.key === '-' || e.key === '_') zoomAt(1 / 1.4, 0, 0);
    else if (e.key === '0') resetZ();
  });
});
