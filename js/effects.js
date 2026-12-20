// Pause decorative overlays when the hero is outside the viewport.
(() => { const hero = document.querySelector('.hero'); if (!hero || !('IntersectionObserver' in window)) return; const layers = hero.querySelectorAll('.scene-fx'); new IntersectionObserver(([entry]) => { layers.forEach(layer => { layer.style.display = entry.isIntersecting ? '' : 'none'; }); }).observe(hero); })();
