import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

function startRoost() {
  const hero = document.querySelector<HTMLElement>('.hero');
  if (!hero) return;
  document.documentElement.classList.add('js');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const menu = document.querySelector<HTMLElement>('#site-menu')!;
  const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]')!;
  const closeButton = document.querySelector<HTMLButtonElement>('[data-menu-close]')!;
  const backdrop = document.querySelector<HTMLElement>('[data-menu-backdrop]')!;
  const main = document.querySelector<HTMLElement>('main')!;
  const footer = document.querySelector<HTMLElement>('footer')!;
  const navBrand = document.querySelector<HTMLElement>('.floating-nav__brand')!;
  const navLinks = document.querySelector<HTMLElement>('.floating-nav__links')!;
  const toggleLabel = document.querySelector<HTMLElement>('[data-menu-label]')!;
  const currentSection = document.querySelector<HTMLElement>('[data-current-section]')!;
  const controls = document.querySelector<HTMLElement>('[data-slideshow-controls]')!;
  const pauseButton = document.querySelector<HTMLButtonElement>('[data-slide-pause]')!;
  const slideButtons = [...document.querySelectorAll<HTMLButtonElement>('[data-slide-select]')];
  const slides = [...hero.querySelectorAll<HTMLElement>('[data-slide]')];
  const count = document.querySelector<HTMLElement>('[data-slide-count]')!;
  const pauseReasons = new Set<string>();
  let currentSlide = 0;
  let slideTimer: ReturnType<typeof setTimeout> | undefined;
  let slideRequest = 0;
  let zoom: gsap.core.Tween | undefined;
  let menuTimeline: gsap.core.Timeline | undefined;
  let menuOpen = false;
  let userPaused = false;
  let lenis: Lenis | undefined;
  let returnFocus: HTMLElement | null = null;
  let previousOverflow = '';
  let previousInert: boolean[] = [];
  toggle.hidden = false;
  controls.hidden = false;

  function updatePauseButton() {
    const paused = userPaused || reducedMotion.matches;
    pauseButton.disabled = reducedMotion.matches;
    pauseButton.setAttribute('aria-pressed', String(paused));
    pauseButton.setAttribute('aria-label', reducedMotion.matches ? '動きを減らす設定のため自動切替は停止中' : paused ? '写真の自動切替を再開' : '写真の自動切替を停止');
    pauseButton.innerHTML = reducedMotion.matches ? 'STILL' : paused ? 'PLAY <span aria-hidden="true">▷</span>' : 'PAUSE <span aria-hidden="true">Ⅱ</span>';
  }

  function scheduleSlide() {
    clearTimeout(slideTimer);
    zoom?.paused(pauseReasons.size > 0);
    if (pauseReasons.size === 0) slideTimer = setTimeout(() => { void showSlide((currentSlide + 1) % slides.length, true); }, 7000);
  }

  function setPause(reason: string, paused: boolean) {
    if (paused) pauseReasons.add(reason); else pauseReasons.delete(reason);
    scheduleSlide();
  }

  function startZoom() {
    zoom?.kill();
    const image = slides[currentSlide].querySelector('img');
    if (!image || reducedMotion.matches) return;
    zoom = gsap.fromTo(image, { scale: 1.045 }, { scale: 1, duration: 8.4, ease: 'none', paused: pauseReasons.size > 0 });
  }

  async function showSlide(index: number, automatic = false) {
    if (index === currentSlide) { scheduleSlide(); return; }
    clearTimeout(slideTimer);
    const request = ++slideRequest;
    const nextImage = slides[index].querySelector('img');
    if (nextImage) {
      nextImage.loading = 'eager';
      try { await nextImage.decode(); } catch { scheduleSlide(); return; }
    }
    if (request !== slideRequest) return;
    if (automatic && pauseReasons.size > 0) { scheduleSlide(); return; }
    const previous = currentSlide;
    gsap.killTweensOf(slides);
    slides.forEach((slide, i) => {
      slide.classList.toggle('is-active', i === index);
      gsap.set(slide, { autoAlpha: i === previous ? 1 : 0, zIndex: i === index ? 1 : 0 });
    });
    currentSlide = index;
    const duration = reducedMotion.matches ? 0 : 1.4;
    gsap.to(slides[index], { autoAlpha: 1, duration, ease: 'sine.inOut' });
    gsap.to(slides[previous], { autoAlpha: 0, duration, ease: 'sine.inOut' });
    count.textContent = String(index + 1).padStart(2, '0');
    slideButtons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
    startZoom();
    scheduleSlide();
  }

  slideButtons.forEach((button, index) => button.addEventListener('click', () => { void showSlide(index); }));
  pauseButton.addEventListener('click', () => {
    userPaused = !userPaused;
    setPause('user', userPaused);
    updatePauseButton();
  });
  controls.addEventListener('mouseenter', () => setPause('hover', true));
  controls.addEventListener('mouseleave', () => setPause('hover', false));
  controls.addEventListener('focusin', () => setPause('focus', true));
  controls.addEventListener('focusout', (event) => {
    if (!controls.contains(event.relatedTarget as Node | null)) setPause('focus', false);
  });
  document.addEventListener('visibilitychange', () => setPause('hidden', document.hidden));
  const heroObserver = new IntersectionObserver(([entry]) => setPause('offscreen', !entry.isIntersecting), { threshold: 0 });
  heroObserver.observe(hero);

  function restorePage() {
    [main, footer, navBrand, navLinks].forEach((element, i) => { element.inert = previousInert[i] ?? false; });
    document.body.style.overflow = previousOverflow;
    lenis?.start();
  }

  function setMenu(open: boolean, immediately = false, restoreFocus = true) {
    if (menuOpen === open) return;
    menuOpen = open;
    menuTimeline?.kill();
    toggle.setAttribute('aria-expanded', String(open));
    toggleLabel.textContent = open ? 'CLOSE' : 'MENU';
    document.body.classList.toggle('menu-is-open', open);
    setPause('menu', open);
    const duration = reducedMotion.matches || immediately ? 0 : .55;
    if (open) {
      returnFocus = document.activeElement instanceof HTMLElement ? document.activeElement : toggle;
      previousOverflow = document.body.style.overflow;
      previousInert = [main, footer, navBrand, navLinks].map(element => element.inert);
      [main, footer, navBrand, navLinks].forEach(element => { element.inert = true; });
      document.body.style.overflow = 'hidden';
      lenis?.stop();
      menu.hidden = false;
      backdrop.hidden = false;
      menuTimeline = gsap.timeline()
        .fromTo(backdrop, { opacity: 0 }, { opacity: 1, duration: duration * .65 }, 0)
        .fromTo(menu, { clipPath: 'inset(100% 0 0 0)', opacity: 1 }, { clipPath: 'inset(0% 0 0 0)', duration, ease: 'power3.inOut' }, 0)
        .fromTo(menu.querySelectorAll('.site-menu__links a'), { y: 17, opacity: 0 }, { y: 0, opacity: 1, stagger: duration ? .045 : 0, duration: duration * .7 }, duration * .35);
      menu.querySelector<HTMLAnchorElement>('.site-menu__links a')?.focus({ preventScroll: true });
    } else {
      restorePage();
      if (restoreFocus) returnFocus?.focus({ preventScroll: true });
      menuTimeline = gsap.timeline({ onComplete: () => { menu.hidden = true; backdrop.hidden = true; } })
        .to(menu, { clipPath: 'inset(100% 0 0 0)', duration: duration * .7, ease: 'power2.inOut' }, 0)
        .to(backdrop, { opacity: 0, duration: duration * .7 }, 0);
    }
  }
  toggle.addEventListener('click', () => setMenu(!menuOpen));
  closeButton.addEventListener('click', () => setMenu(false));
  backdrop.addEventListener('click', () => setMenu(false));
  document.addEventListener('keydown', event => {
    if (!menuOpen) return;
    if (event.key === 'Escape') { event.preventDefault(); setMenu(false); return; }
    if (event.key !== 'Tab') return;
    const focusable = [...menu.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')];
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && (document.activeElement === first || !menu.contains(document.activeElement))) {
      event.preventDefault(); last?.focus();
    } else if (!event.shiftKey && (document.activeElement === last || !menu.contains(document.activeElement))) {
      event.preventDefault(); first?.focus();
    }
  });

  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach(link => {
    link.addEventListener('click', event => {
      const hash = link.getAttribute('href');
      if (!hash || hash === '#') return;
      const target = document.getElementById(hash.slice(1));
      if (!target) return;
      event.preventDefault();
      if (menuOpen) setMenu(false, true);
      if (lenis && !reducedMotion.matches) lenis.scrollTo(target, { offset: 0, duration: 1.2 });
      else target.scrollIntoView({ behavior: reducedMotion.matches ? 'instant' : 'smooth', block: 'start' });
      history.pushState(null, '', hash);
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
      target.addEventListener('blur', () => target.removeAttribute('tabindex'), { once: true });
    });
  });

  const sectionObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const element = entry.target as HTMLElement;
      currentSection.textContent = element.dataset.sectionLabel ?? 'HOME';
      document.querySelectorAll<HTMLAnchorElement>('.floating-nav__links a').forEach(link => {
        const active = link.hash === `#${element.id}` || (link.hash === '#food' && ['sweets', 'drinks'].includes(element.id));
        if (active) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current');
      });
    }
  }, { rootMargin: '-20% 0px -65% 0px', threshold: 0 });
  document.querySelectorAll<HTMLElement>('[data-section-label]').forEach(section => sectionObserver.observe(section));

  const media = gsap.matchMedia();
  media.add({ all: '(min-width: 0px)', desktop: '(min-width: 701px) and (hover: hover) and (pointer: fine)', reduce: '(prefers-reduced-motion: reduce)' }, context => {
    const { desktop, reduce } = context.conditions as { desktop: boolean; reduce: boolean };
    setPause('reduced', reduce);
    updatePauseButton();
    if (reduce) { zoom?.kill(); gsap.set(slides.map(slide => slide.querySelector('img')), { clearProps: 'transform' }); return; }
    let tick: ((time: number) => void) | undefined;
    if (desktop) {
      lenis = new Lenis({ autoRaf: false, duration: 1.05, smoothWheel: true, syncTouch: false, anchors: false });
      lenis.on('scroll', ScrollTrigger.update);
      tick = time => lenis?.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      if (menuOpen) lenis.stop();
    }

    gsap.from('.hero__brand', { autoAlpha: 0, y: -8, duration: 1.1, ease: 'power2.out', clearProps: 'opacity,visibility' });
    gsap.from('.hero .line-mask>span', { yPercent: 110, duration: 1.15, stagger: .13, delay: .15, ease: 'power3.out' });
    gsap.from('.hero__eyebrow,.hero__sub,.hero__explore', { opacity: 0, y: 10, duration: .9, stagger: .1, delay: .55, clearProps: 'opacity,transform' });
    gsap.from('.floating-nav', { y: 18, opacity: 0, duration: .8, delay: .45, clearProps: 'opacity' });

    // ScrollTrigger refreshes can interrupt native touch scrolling.
    const mobileReveals = new Map<Element, gsap.core.Tween>();
    const revealObserver = desktop ? undefined : new IntersectionObserver((entries, observer) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        mobileReveals.get(entry.target)?.play();
        mobileReveals.delete(entry.target);
        observer.unobserve(entry.target);
      }
    }, { rootMargin: '0px 0px -24px 0px' });

    function reveal(element: HTMLElement, start: string, animate: (vars: gsap.TweenVars) => gsap.core.Tween) {
      if (revealObserver) {
        mobileReveals.set(element, animate({ paused: true }));
        revealObserver.observe(element);
        return;
      }
      animate({ scrollTrigger: { trigger: element, start, once: true } });
    }

    document.querySelectorAll<HTMLElement>('[data-reveal]').forEach(element => {
      reveal(element, 'top 92%', vars => gsap.from(element, { ...vars, y: desktop ? 30 : 16, autoAlpha: 0, duration: .95, ease: 'power2.out', clearProps: 'transform,opacity,visibility' }));
    });
    document.querySelectorAll<HTMLElement>('[data-reveal-image]').forEach(element => {
      reveal(element, 'top 94%', vars => gsap.fromTo(element, { clipPath: 'inset(8% 0 8% 0)', opacity: .35 }, { ...vars, clipPath: 'inset(0% 0 0% 0)', opacity: 1, duration: 1.2, ease: 'power3.out', clearProps: 'clipPath,opacity' }));
    });
    if (desktop) {
      gsap.from('[data-text-line]', { opacity: .23, stagger: .22, ease: 'none', scrollTrigger: { trigger: '.about__statement', start: 'top 82%', end: 'bottom 58%', scrub: .6 } });
      gsap.to('.hero__visual', { yPercent: 17, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to('.hero__copy', { yPercent: -15, opacity: 0, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom 30%', scrub: true } });
      document.querySelectorAll<HTMLElement>('[data-parallax]').forEach(element => {
        gsap.fromTo(element, { yPercent: -5 }, { yPercent: 5, ease: 'none', scrollTrigger: { trigger: element.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
      });
      document.querySelectorAll<HTMLElement>('.photo-story--offset,.photo-story--half-lower').forEach(element => {
        gsap.fromTo(element, { y: 24 }, { y: -24, ease: 'none', scrollTrigger: { trigger: element, start: 'top bottom', end: 'bottom top', scrub: .7 } });
      });
    } else {
      const statement = document.querySelector<HTMLElement>('.about__statement');
      if (statement) {
        reveal(statement, 'top 82%', vars => gsap.from(statement.querySelectorAll('[data-text-line]'), { ...vars, opacity: .23, duration: .6, stagger: .12, ease: 'power2.out', clearProps: 'opacity' }));
      }
    }
    document.querySelectorAll<HTMLElement>('.about__bird img,.bird-interlude img,.visit__heading>img').forEach(element => {
      reveal(element, 'top 94%', vars => gsap.from(element, { ...vars, y: 8, opacity: 0, duration: 1, clearProps: 'transform,opacity' }));
    });
    startZoom();
    return () => {
      revealObserver?.disconnect();
      mobileReveals.clear();
      if (tick) gsap.ticker.remove(tick);
      lenis?.destroy();
      lenis = undefined;
    };
  });

  reducedMotion.addEventListener('change', () => {
    setPause('reduced', reducedMotion.matches);
    updatePauseButton();
  });
  setPause('reduced', reducedMotion.matches);
  setPause('hidden', document.hidden);
  updatePauseButton();
  scheduleSlide();

  function refreshDesktopScroll() {
    if (lenis) ScrollTrigger.refresh();
  }

  let refreshFrame = 0;
  const resizeObserver = new ResizeObserver(() => {
    if (!lenis) return;
    cancelAnimationFrame(refreshFrame);
    refreshFrame = requestAnimationFrame(refreshDesktopScroll);
  });
  resizeObserver.observe(main);
  document.fonts.ready.then(refreshDesktopScroll);
  document.querySelectorAll('img').forEach(image => {
    if (!image.complete) image.addEventListener('load', refreshDesktopScroll, { once: true });
  });
  window.addEventListener('pagehide', event => {
    if (event.persisted) return;
    clearTimeout(slideTimer);
    ++slideRequest;
    zoom?.kill();
    menuTimeline?.kill();
    if (menuOpen) { menuOpen = false; restorePage(); menu.hidden = true; backdrop.hidden = true; }
    heroObserver.disconnect();
    sectionObserver.disconnect();
    resizeObserver.disconnect();
    cancelAnimationFrame(refreshFrame);
    media.revert();
  }, { once: true });
}

startRoost();
