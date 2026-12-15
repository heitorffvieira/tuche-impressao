import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Door corners in the source photos, clockwise from the top left.
const entry = {
  width: 574,
  height: 1020,
  opening: [[252, 602], [324, 600], [325, 748], [252, 749]],
};
const facade = {
  width: 1231,
  height: 1020,
  opening: [[505, 575], [555, 573], [558, 667], [502, 669]],
};

const openingCenter = ([topLeft, , bottomRight]) => [
  (topLeft[0] + bottomRight[0]) / 2,
  (topLeft[1] + bottomRight[1]) / 2,
];
const entryCenter = openingCenter(entry.opening);
const facadeCenter = openingCenter(facade.opening);
const entryOpeningWidth = entry.opening[1][0] - entry.opening[0][0];
const entryOpeningHeight = entry.opening[3][1] - entry.opening[0][1];
const scaleBetweenOpenings = entryOpeningWidth / (facade.opening[1][0] - facade.opening[0][0]);

function mix(from, to, progress) {
  return from + (to - from) * progress;
}

function opticalScale(from, to, progress) {
  return from * Math.pow(to / from, progress);
}

function cover(image, frame, verticalPosition = 0.5) {
  const scale = Math.max(frame.width / image.width, frame.height / image.height);
  return {
    x: frame.x + (frame.width - image.width * scale) / 2,
    y: frame.y + (frame.height - image.height * scale) * verticalPosition,
    scale,
  };
}

function placeOpening(center, x, y, scale) {
  return { x: x - center[0] * scale, y: y - center[1] * scale, scale };
}

function transformImage(element, { x, y, scale }) {
  element.style.transform = `translate3d(${x}px,${y}px,0) scale(${scale})`;
}

function polygon(points) {
  return `polygon(${points.map(([x, y]) => `${x}px ${y}px`).join(',')})`;
}

export function startCinema({ root, spacer, landing, scene }) {
  gsap.registerPlugin(ScrollTrigger);
  const header = document.querySelector('.header');
  const hero = landing.querySelector('.hero');
  const heroPhoto = hero.querySelector('.hero__photo');
  const heroImage = heroPhoto.querySelector('img');
  const heading = hero.querySelector('h1');
  const outside = scene.querySelector('.cinema__outside');
  const entryWindow = scene.querySelector('.cinema__entry-window');
  const entryImage = scene.querySelector('.cinema__entry');
  const portal = scene.querySelector('.cinema__portal');
  const room = scene.querySelector('.cinema__inside');
  const shots = scene.querySelector('.cinema__shots');
  const controls = scene.querySelector('.cinema__controls');
  const progress = scene.querySelector('.cinema__progress');
  const grade = scene.querySelector('.cinema__grade');
  const vignette = scene.querySelector('.cinema__vignette');
  const introLink = controls.querySelector('a');
  const underlying = [header, hero, document.querySelector('.floating-contact')].filter(Boolean);
  const media = gsap.matchMedia();

  media.add('(prefers-reduced-motion: no-preference)', () => {
    const camera = { room: 0, entry: 0, wide: 0, blend: 0, frame: 0, controls: 0 };
    let geometry;
    let wasBlocking;
    let previousProgress = -1;
    let pinSize = '';
    let offsetPastOpening;
    let restoreFrame;

    function measure() {
      const box = scene.getBoundingClientRect();
      const photo = heroPhoto.getBoundingClientRect();
      const bounds = { x: 0, y: 0, width: box.width, height: box.height };
      const frame = { x: photo.left - box.left, y: photo.top - box.top, width: photo.width, height: photo.height };
      const computedPhoto = getComputedStyle(heroImage);
      const verticalPosition = parseFloat(computedPhoto.objectPosition.split(' ')[1]) / 100;
      const wide = cover(facade, bounds, 0.52);
      const handoff = cover(facade, frame, Number.isFinite(verticalPosition) ? verticalPosition : 0.5);
      const mobile = window.matchMedia('(max-width: 720px)').matches;

      geometry = {
        ...bounds,
        frame,
        wide,
        handoff,
        nearScale: Math.max(box.width / entryOpeningWidth, box.height / entryOpeningHeight) * 1.27,
        entryScale: Math.max(box.width / entry.width, box.height / entry.height) * (mobile ? 1.12 : 1.04),
        wideCenterX: wide.x + facadeCenter[0] * wide.scale,
        wideCenterY: wide.y + facadeCenter[1] * wide.scale,
        midCenterY: box.height * (mobile ? 0.64 : 0.76),
      };

      // Use the same responsive file and color treatment as the homepage at the handoff.
      if (heroImage.currentSrc) outside.style.backgroundImage = `url("${heroImage.currentSrc}")`;
      outside.style.filter = computedPhoto.filter;
      grade.style.backgroundImage = getComputedStyle(heroPhoto, '::after').backgroundImage;
    }

    function syncInteraction(progressValue) {
      const finished = progressValue >= 0.999;
      const blocking = camera.frame < 0.7 && !finished;
      if (blocking !== wasBlocking) {
        for (const element of underlying) element.inert = blocking;
        wasBlocking = blocking;
      }
      landing.toggleAttribute('data-cinema-playing', !finished);
      scene.toggleAttribute('data-cinema-finished', finished);
      controls.inert = camera.controls >= 0.94;
    }

    function render() {
      if (!geometry) return;
      const { width, height, frame, wide, handoff, nearScale, entryScale, wideCenterX, wideCenterY, midCenterY } = geometry;
      // Both views continue to move around the same doorway as the wider photo takes over.
      const registered = opticalScale(nearScale, entryScale, camera.entry) * scaleBetweenOpenings;
      const outsideScale = opticalScale(registered, wide.scale, camera.wide);
      const doorX = mix(width / 2, wideCenterX, camera.wide);
      const doorY = mix(mix(height * 0.52, midCenterY, camera.entry), wideCenterY, camera.wide);
      const exterior = placeOpening(facadeCenter, doorX, doorY, outsideScale);
      const thresholdScale = outsideScale / scaleBetweenOpenings;
      const threshold = placeOpening(entryCenter, doorX, doorY, thresholdScale);

      const aperture = {
        x: frame.x * camera.frame,
        y: frame.y * camera.frame,
        width: mix(width, frame.width, camera.frame),
        height: mix(height, frame.height, camera.frame),
      };
      const projectedScale = Math.max(
        opticalScale(exterior.scale, handoff.scale, camera.frame),
        aperture.width / facade.width,
        aperture.height / facade.height,
      );
      transformImage(outside, {
        x: gsap.utils.clamp(aperture.x + aperture.width - facade.width * projectedScale, aperture.x,
          mix(exterior.x, handoff.x, camera.frame)),
        y: gsap.utils.clamp(aperture.y + aperture.height - facade.height * projectedScale, aperture.y,
          mix(exterior.y, handoff.y, camera.frame)),
        scale: projectedScale,
      });


      if (camera.blend < 1) {
        transformImage(entryImage, threshold);
        const opening = entry.opening.map(([x, y]) => [threshold.x + x * thresholdScale, threshold.y + y * thresholdScale]);
        const screen = [[-width * 0.35, -height * 0.35], [width * 1.35, -height * 0.35],
          [width * 1.35, height * 1.35], [-width * 0.35, height * 1.35]];
        entryWindow.style.clipPath = polygon(screen.map(([x, y], index) => [
          mix(x, opening[index][0], camera.blend), mix(y, opening[index][1], camera.blend),
        ]));
        entryWindow.style.opacity = String(1 - camera.blend * camera.blend);
        portal.style.clipPath = polygon(opening);
        const openingRatio = Math.max(entryOpeningWidth * thresholdScale / width, entryOpeningHeight * thresholdScale / height);
        const roomScale = mix(1.13, 1.015, camera.room) * Math.min(1, openingRatio * 1.11);
        const shift = 1 - Math.min(1, openingRatio);
        const roomX = (doorX - width / 2) * shift;
        const roomY = (doorY - height / 2) * shift;
        room.style.transform = `perspective(1400px) translate3d(${roomX}px,${roomY}px,0) scale(${roomScale}) rotateY(${mix(-1.2, 0, camera.room)}deg)`;
        portal.style.opacity = String(1 - camera.blend);
        portal.style.setProperty('--room-shadow', String(camera.entry * 0.48));
      } else {
        entryWindow.style.opacity = '0';
        portal.style.opacity = '0';
      }

      shots.style.clipPath = `inset(${aperture.y}px ${width - aperture.x - aperture.width}px ${height - aperture.y - aperture.height}px ${aperture.x}px)`;
      shots.style.opacity = String(1 - gsap.utils.clamp(0, 1, (camera.frame - 0.82) / 0.18));
      grade.style.transform = `translate3d(${aperture.x}px,${aperture.y}px,0) scale(${aperture.width / width},${aperture.height / height})`;
      grade.style.opacity = String(camera.frame);
      vignette.style.opacity = String(1 - camera.frame);
      controls.style.opacity = String(1 - camera.controls);
      progress.style.transform = `scaleX(${previousProgress < 0 ? 0 : previousProgress})`;
    }

    const timeline = gsap.timeline({
      paused: true,
      onUpdate() {
        previousProgress = timeline.progress();
        render();
        syncInteraction(previousProgress);
      },
    });
    timeline
      .to(camera, { room: 1, duration: 0.36, ease: 'power1.out' }, 0)
      .to(camera, { entry: 1, duration: 0.46, ease: 'sine.inOut' }, 0.12)
      .to(camera, { wide: 1, duration: 0.32, ease: 'sine.inOut' }, 0.5)
      .to(camera, { blend: 1, duration: 0.23, ease: 'sine.inOut' }, 0.46)
      .to(camera, { controls: 1, duration: 0.24, ease: 'power1.in' }, 0.68)
      .to(camera, { frame: 1, duration: 0.36, ease: 'power2.inOut' }, 0.68);

    function settleAtEnd(trigger) {
      trigger.getTween()?.progress(1);
      timeline.totalProgress(1);
    }

    function skipOpening(event) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target.closest?.('a');
      if (!link || !['#inicio', '#conteudo'].includes(link.getAttribute('href'))) return;
      event.preventDefault();
      window.scrollTo({ top: Math.ceil(trigger.end) + 2, behavior: 'instant' });
      ScrollTrigger.update();
      settleAtEnd(trigger);
      requestAnimationFrame(() => heading.focus({ preventScroll: true }));
    }

    root.setAttribute('data-cinema-mounted', '');
    measure();

    const trigger = ScrollTrigger.create({
      id: 'store-cinema',
      animation: timeline,
      trigger: landing,
      start: () => `top top+=${header.getBoundingClientRect().height}`,
      end: () => `+=${Math.round(scene.clientHeight * (window.matchMedia('(max-width: 720px)').matches ? 1.54 : 2.02))}`,
      pin: true,
      pinSpacer: spacer,
      scrub: 0.32,
      anticipatePin: 1,
      onRefreshInit: (self) => {
        const sizeChanged = pinSize !== `${scene.clientWidth}x${scene.clientHeight}`;
        if (sizeChanged && self.progress === 1) {
          offsetPastOpening = Math.max(0, self.scroll() - self.end);
        }
      },
      onRefresh: (self) => {
        measure();
        render();
        pinSize = `${scene.clientWidth}x${scene.clientHeight}`;
        if (offsetPastOpening === undefined) return;

        const destination = Math.ceil(self.end + Math.max(2, offsetPastOpening));
        offsetPastOpening = undefined;
        const currentScroll = self.scroll();
        cancelAnimationFrame(restoreFrame);
        restoreFrame = requestAnimationFrame(() => {
          // Keep the visitor in the main site when a viewport change lengthens the pin.
          if (Math.abs(self.scroll() - currentScroll) > 3) return;
          window.scrollTo({ top: destination, behavior: 'instant' });
          ScrollTrigger.update();
          settleAtEnd(self);
        });
      },
      onLeave: settleAtEnd,
    });

    render();
    syncInteraction(timeline.progress());
    function updatePhoto() {
      measure();
      render();
    }

    let resizeFrame;
    const resize = new ResizeObserver(() => {
      if (!scene.clientHeight || (scene.clientWidth === geometry.width && scene.clientHeight === geometry.height)) return;
      cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(() => trigger.refresh());
    });
    resize.observe(scene);
    heroImage.addEventListener('load', updatePhoto);
    document.addEventListener('click', skipOpening);

    return () => {
      resize.disconnect();
      cancelAnimationFrame(resizeFrame);
      cancelAnimationFrame(restoreFrame);
      heroImage.removeEventListener('load', updatePhoto);
      document.removeEventListener('click', skipOpening);
      root.removeAttribute('data-cinema-mounted');
      landing.removeAttribute('data-cinema-playing');
      scene.removeAttribute('data-cinema-finished');
      controls.inert = false;
      for (const element of underlying) element.inert = false;
      if (document.activeElement === introLink) heading.focus({ preventScroll: true });
    };
  });

  return () => media.revert();
}
