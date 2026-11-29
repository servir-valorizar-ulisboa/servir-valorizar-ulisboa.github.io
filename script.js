const btn=document.querySelector(".menu-btn"),nav=document.querySelector("nav");btn?.addEventListener("click",()=>{const opened=nav.classList.toggle("open");btn.setAttribute("aria-expanded",String(opened));btn.textContent=opened?"×":"☰"});nav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");btn?.setAttribute("aria-expanded","false");if(btn)btn.textContent="☰"}));

// Animate the electoral results once, when the cards enter the viewport.
(() => {
  const grid = document.querySelector('#eleicao .result-grid');
  if (!grid || !('IntersectionObserver' in window) || !window.requestAnimationFrame) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reduced.matches) return;
  const numbers = [...grid.querySelectorAll('article > strong')];
  if (numbers.length !== 3 || numbers.map(n => n.textContent.trim()).join('|') !== '410|27,72%|1') return;
  const final = numbers.map(n => n.textContent);
  const visual = numbers.map((n, i) => {
    const span = document.createElement('span');
    span.setAttribute('aria-hidden', 'true');
    span.textContent = final[i];
    span.style.fontVariantNumeric = 'tabular-nums';
    n.setAttribute('aria-label', final[i]);
    n.replaceChildren(span);
    return span;
  });
  const observer = new IntersectionObserver(entries => {
    if (!entries.some(e => e.isIntersecting)) return;
    observer.disconnect();
    if (reduced.matches) return;
    let start;
    function tick(now) {
      if (start === undefined) start = now;
      const p = Math.min((now - start) / 1800, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      if (p === 1 || reduced.matches) {
        visual.forEach((n, i) => n.textContent = final[i]);
        return;
      }
      visual[0].textContent = Math.round(410 * eased);
      visual[1].textContent = (27.72 * eased).toFixed(2).replace('.', ',') + '%';
      visual[2].textContent = p >= 0.65 ? '1' : '0';
      requestAnimationFrame(tick);
    }
    tick(performance.now());
  }, {threshold: 0.25});
  observer.observe(grid);
})();
