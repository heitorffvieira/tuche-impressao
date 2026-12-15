import { useEffect } from 'react';

export function useScrollReveal(scope, selector, revision) {
  useEffect(() => {
    if (!scope.current || !('IntersectionObserver' in window)) return;

    const elements = scope.current.querySelectorAll(selector);
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.dataset.revealed = '';
        observer.unobserve(target);
      }
    }, { rootMargin: '0px 0px 64px 0px', threshold: 0.06 });

    for (const element of elements) {
      if (!element.hasAttribute('data-revealed')) observer.observe(element);
    }
    return () => observer.disconnect();
  }, [scope, selector, revision]);
}
