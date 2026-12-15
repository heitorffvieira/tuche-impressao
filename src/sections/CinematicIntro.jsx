import { useEffect, useRef } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { IMG } from '../data/content';
import frontageSmall from '../assets/fachada_tuche-640.webp';
import frontageMedium from '../assets/fachada_tuche-960.webp';

export function CinematicIntro({ children }) {
  const spacer = useRef(null);
  const landing = useRef(null);
  const scene = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains('cinema-enabled')) return;

    let disposed = false;
    let teardown;
    import('./cinemaMotion').then(({ startCinema }) => {
      if (disposed) return;
      if (window.location.hash) {
        root.classList.remove('cinema-enabled');
        return;
      }
      teardown = startCinema({
        root,
        spacer: spacer.current,
        landing: landing.current,
        scene: scene.current,
      });
    }).catch(() => {
      if (!disposed) root.classList.remove('cinema-enabled');
    });

    return () => {
      disposed = true;
      teardown?.();
    };
  }, []);

  return (
    <div className="landing-travel">
      <div className="landing-spacer" ref={spacer}>
        <div className="landing" ref={landing}>
          {children}
          <div className="cinema" ref={scene} style={{
            '--cinema-inside': `url("${IMG.galpao2}")`,
            '--cinema-entry': `url("${IMG.entrada}")`,
            '--cinema-frontage': `url("${frontageMedium}")`,
            '--cinema-frontage-small': `url("${frontageSmall}")`,
          }}>
            <div className="cinema__shots" aria-hidden="true">
              <div className="cinema__outside" />
              <div className="cinema__entry-window"><div className="cinema__entry" /></div>
              <div className="cinema__portal"><div className="cinema__inside" /></div>
              <div className="cinema__grade" />
              <div className="cinema__vignette" />
            </div>
            <div className="cinema__controls">
              <p><ArrowDown aria-hidden="true" size={19} /> Role para sair da loja</p>
              <a href="#inicio">Pular abertura <ArrowUpRight aria-hidden="true" size={17} /></a>
              <span className="cinema__progress" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
