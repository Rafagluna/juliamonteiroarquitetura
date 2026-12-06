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
  function openProject(key) {
    var p = window.PROJETOS && window.PROJETOS[key];
    if (!p) return;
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
      var im = p.imagens[i];
      var $img = $('.modal-main img');
      $img.hide().attr({ src: im.src, alt: im.alt }).css('object-fit', im.fit || 'cover').fadeIn(350);
      $thumbs.find('button').removeClass('on').eq(i).addClass('on');
    }
    showImage(0);

    $modal.prop('hidden', false);
    // força reflow para a transição
    void $modal[0].offsetWidth;
    $modal.addClass('open').find('.modal-box').scrollTop(0);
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
    if (!$modal.hasClass('open')) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      var $b = $('.modal-thumbs button'), i = $b.index($b.filter('.on'));
      var n = e.key === 'ArrowRight' ? i + 1 : i - 1;
      if (n >= 0 && n < $b.length) $b.eq(n).trigger('click');
    }
  });
});
