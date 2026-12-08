// Patricia Ramirez · animações leves com GSAP.
// O conteúdo aparece mesmo sem JS ou com "reduzir movimento".
(function () {
  var root = document.documentElement;
  var top = document.getElementById('top');

  // borda do topo depois de rolar
  var float = document.querySelector('.float');
  var heroCta = document.querySelector('.hero .ctas');
  var onScroll = function () {
    top.classList.toggle('scrolled', window.scrollY > 8);
    // botão fixo só aparece depois que o botão do topo sai da tela
    if (float && heroCta) float.classList.toggle('show', heroCta.getBoundingClientRect().bottom < 0);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (!window.gsap) return;
  gsap.registerPlugin(window.ScrollTrigger);

  var mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', function () {
    root.classList.add('anim');

    var ease = 'power3.out';
    var frame = document.querySelector('.mirror .frame');
    var guides = gsap.utils.toArray('.mirror .guide');
    var dots = gsap.utils.toArray('.mirror .dot');

    // prepara os traços para "desenhar"
    var prep = function (el) {
      var len = el.getTotalLength ? el.getTotalLength() : 600;
      gsap.set(el, { strokeDasharray: len, strokeDashoffset: len });
      return len;
    };
    if (frame) prep(frame);
    guides.forEach(function (g) {
      var len = Math.hypot(g.x2.baseVal.value - g.x1.baseVal.value, g.y2.baseVal.value - g.y1.baseVal.value);
      g.dataset.len = len;
      gsap.set(g, { strokeDasharray: len + ' ' + len, strokeDashoffset: len });
    });
    gsap.set(dots, { scale: 0, transformOrigin: '50% 50%' });

    // um único momento de abertura: o mapeamento da sobrancelha
    var tl = gsap.timeline({ defaults: { ease: ease } });
    tl.set('.hero h1 .line, .hero .lede, .hero .ctas, .hero .where, .mirror .photo, .mark, .svc', { visibility: 'visible' })
      .from('.hero h1 .line', { yPercent: 70, opacity: 0, duration: 1, stagger: 0.12 }, 0.1)
      .from('.mirror .photo', { clipPath: 'inset(100% 0% 0% 0% round 999px 999px 18px 18px)', duration: 1.3, ease: 'power4.inOut' }, 0.2)
      .to(frame, { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut', onComplete: function () { frame.style.strokeDasharray = 'none'; } }, 0.35)
      .to(guides, {
        strokeDashoffset: 0, duration: 0.9, stagger: 0.18, ease: 'power2.out',
        onComplete: function () { guides.forEach(function (g) { g.style.strokeDasharray = '3 5'; g.style.strokeDashoffset = 0; }); }
      }, 1.0)
      .to(dots, { scale: 1, duration: 0.5, stagger: 0.18, ease: 'back.out(2.4)' }, 1.45)
      .from('.mark', { opacity: 0, y: 6, duration: 0.5, stagger: 0.18 }, 1.6)
      .from('.hero .lede, .hero .ctas, .hero .where', { opacity: 0, y: 14, duration: 0.8, stagger: 0.1 }, 0.7)
      .from('.svc', { opacity: 0, y: 28, duration: 0.9, stagger: 0.12 }, 1.1);

    // linhas finas que se abrem sob os títulos
    gsap.utils.toArray('.rule').forEach(function (r) {
      gsap.from(r, { scaleX: 0, duration: 1.2, ease: 'power2.inOut', scrollTrigger: { trigger: r, start: 'top 88%' } });
    });

    // linha do "como funciona" acompanha a rolagem
    var desk = window.matchMedia('(min-width: 901px)').matches;
    gsap.from('.steps-wrap .track i', {
      scaleX: desk ? 0 : 1, scaleY: desk ? 1 : 0, ease: 'none',
      scrollTrigger: { trigger: '.steps', start: 'top 75%', end: desk ? 'top 35%' : 'bottom 60%', scrub: 0.6 }
    });
    gsap.from('.step .num', {
      scale: 0.6, opacity: 0, duration: 0.6, stagger: 0.15, ease: 'back.out(2)',
      scrollTrigger: { trigger: '.steps', start: 'top 78%' }
    });

    // fotos entram com uma máscara suave, em ondas
    ScrollTrigger.batch('.shot .ph', {
      start: 'top 90%',
      onEnter: function (batch) {
        gsap.fromTo(batch,
          { clipPath: 'inset(12% 12% 12% 12% round 20px)', opacity: 0 },
          { clipPath: 'inset(0% 0% 0% 0% round 20px)', opacity: 1, duration: 1, stagger: 0.08, ease: ease, overwrite: true });
      }
    });

    // assinatura final
    gsap.from('.final .sig', {
      opacity: 0, x: -24, duration: 1.2, ease: ease,
      scrollTrigger: { trigger: '.final', start: 'top 75%' }
    });

    return function () { root.classList.remove('anim'); };
  });
})();
