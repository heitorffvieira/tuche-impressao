import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Header, About, Services, Portfolio, Diffs, Audience, Process, CTA, InstagramSection, Contact, Footer, FloatingQuote } from './sections';
import { StoreReveal } from './sections/StoreReveal';
gsap.registerPlugin(ScrollTrigger);

export default function App() {
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const reveal = document.querySelector('.store-reveal');
      const header = document.querySelector('.hdr');
      let introTitleVisible = false;
      if (reveal) {
        const interior = reveal.querySelector('.store-reveal__interior');
        const entry = reveal.querySelector('.store-reveal__entry');
        const facade = reveal.querySelector('.store-reveal__facade');
        const prompt = reveal.querySelector('.store-reveal__prompt');
        const copy = reveal.querySelector('.store-reveal__copy');
        gsap.set(reveal, { display: 'block' });
        gsap.set(facade, { scale: 1.3, transformOrigin: '50% 55%' });
        gsap.set(entry, { scale: 1.04, autoAlpha: 0, transformOrigin: '88% 58%', clipPath: 'inset(34% 35% 25% 32%)' });
        gsap.set(interior, { scale: 1, transformOrigin: '28% 53%', clipPath: 'inset(0% 0% 0% 0%)' });
        gsap.set(copy, { autoAlpha: 0, y: 22 });
        gsap.timeline({
          scrollTrigger: {
            id: 'store-reveal',
            trigger: reveal,
            start: 'top top',
            end: '+=270%',
            scrub: 0.8,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        })
          .to(prompt, { autoAlpha: 0, y: 12, ease: 'none', duration: 0.25 }, 0)
          .to(entry, { autoAlpha: 1, scale: 1, clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', duration: 0.95 }, 0)
          .to(interior, {
            scale: 0.36,
            xPercent: 8,
            yPercent: -3,
            rotateX: -5,
            rotateY: -8,
            clipPath: 'inset(4% 14% 4% 14%)',
            ease: 'none',
            duration: 1,
          }, 0)
          .to(interior, { autoAlpha: 0, duration: 0.12, ease: 'none' }, 0.84)
          .to(facade, { scale: 1, ease: 'none', duration: 1.05 }, 1.02)
          .to(entry, {
            scale: 0.36,
            xPercent: 12,
            yPercent: -2,
            rotateX: 4,
            rotateY: -7,
            clipPath: 'inset(18% 22% 13% 18%)',
            ease: 'none',
            duration: 1,
          }, 1.02)
          .to(entry, { autoAlpha: 0, duration: 0.12, ease: 'none' }, 1.86)
          .to(copy, { autoAlpha: 1, y: 0, ease: 'power2.out', duration: 0.32 }, 1.82)
          .from('.store-reveal__line', {
            yPercent: 110,
            duration: 0.32,
            stagger: 0.1,
            ease: 'power3.out',
            onComplete: () => {
              introTitleVisible = true;
              header?.classList.add('is-solid');
            },
            onReverseComplete: () => {
              introTitleVisible = false;
              header?.classList.remove('is-solid');
            },
          }, 1.88);
      }
      let headerDirection;
      if (header) {
        let hidden = false;
        const introTrigger = ScrollTrigger.getById('store-reveal');
        const showHeader = () => {
          if (!hidden) return;
          hidden = false;
          gsap.to(header, { yPercent: 0, autoAlpha: 1, duration: 0.25, ease: 'power2.out', overwrite: true });
        };
        headerDirection = ScrollTrigger.create({
          start: 0,
          end: 'max',
          onUpdate: (self) => {
            const pastIntro = !introTrigger?.isActive && self.scroll() > (introTrigger?.end || 0);
            header.classList.toggle('is-solid', introTitleVisible || pastIntro);
            const shouldHide = !introTrigger?.isActive && self.scroll() > 80 && self.direction === 1;
            if (shouldHide === hidden) return;
            hidden = shouldHide;
            gsap.to(header, { yPercent: shouldHide ? -120 : 0, autoAlpha: shouldHide ? 0 : 1, duration: 0.25, ease: 'power2.out', overwrite: true });
          },
          onLeaveBack: showHeader,
        });
        header.classList.remove('is-solid');
      }
      gsap.utils.toArray('main .sec h2, main .cta h2').forEach((heading) => {
        heading.classList.add('scroll-title');
        gsap.fromTo(heading, { autoAlpha: 0, y: 30 }, {
          autoAlpha: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          onComplete: () => heading.classList.add('is-in'),
          scrollTrigger: { trigger: heading, start: 'top 88%', once: true },
        });
      });

      const revealBatch = (selector, distance = 26) => {
        gsap.set(selector, { autoAlpha: 0, y: distance, rotateX: 2, transformPerspective: 800 });
        ScrollTrigger.batch(selector, {
          start: 'top 89%',
          once: true,
          onEnter: (elements) => gsap.to(elements, {
            autoAlpha: 1,
            y: 0,
            rotateX: 0,
            duration: 0.75,
            stagger: 0.09,
            ease: 'power3.out',
            overwrite: true,
          }),
        });
      };

      revealBatch('.svc', 34);
      revealBatch('.gal li', 28);
      revealBatch('.diffs li', 24);
      revealBatch('.steps li', 24);
      revealBatch('.aud dl > div', 24);

      const revealImages = '.about .frame > img, .wide > img, .contact .frame > img';
      gsap.set(revealImages, { clipPath: 'inset(0% 0% 100% 0%)' });
      ScrollTrigger.batch(revealImages, {
        start: 'top 84%',
        once: true,
        onEnter: (images) => gsap.to(images, {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.05,
          stagger: 0.08,
          ease: 'power3.inOut',
          overwrite: true,
        }),
      });

      gsap.utils.toArray('[data-par]').forEach((el) => {
        gsap.fromTo(el, { yPercent: -6, scale: 1.12 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: el.parentElement, scrub: true } });
      });
      return () => headerDirection?.kill();
    });
    mm.add('(prefers-reduced-motion: reduce)', () => {
      const reveal = document.querySelector('.store-reveal');
      if (!reveal) return;
      document.querySelector('.hdr')?.classList.add('is-solid');
      gsap.set(reveal, { display: 'block' });
      gsap.set('.store-reveal__facade', { scale: 1 });
      gsap.set(['.store-reveal__entry', '.store-reveal__interior', '.store-reveal__prompt'], { display: 'none' });
      gsap.set('.store-reveal__copy', { autoAlpha: 1, y: 0 });
    });
    return () => mm.revert();
  }, []);
  return (
    <>
      <a className="skip" href="#sobre">Pular para o conteúdo</a>
      <Header />
      <main>
        <StoreReveal /><About /><Services /><Portfolio /><Diffs /><Audience /><Process /><CTA /><InstagramSection /><Contact />
      </main>
      <Footer /><FloatingQuote />
    </>
  );
}
