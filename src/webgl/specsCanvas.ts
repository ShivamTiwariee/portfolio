// Interactive 3D Rotating Full-Stack Architecture Lattice Canvas
export function initSpecsCanvas(canvas: HTMLCanvasElement | null): () => void {
  if (!canvas) return () => {};
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let angle = 0.4;
  const baseSpeed = 0.0055;
  let hoverBoost = 0;
  let rafId = 0;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.floor(canvas.clientWidth * dpr);
    const h = Math.floor(canvas.clientHeight * dpr);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
  };

  const onEnter = () => {
    hoverBoost = 0.014;
  };
  const onLeave = () => {
    hoverBoost = 0;
  };

  const parent = canvas.parentElement;
  parent?.addEventListener('pointerenter', onEnter);
  parent?.addEventListener('pointerleave', onLeave);
  window.addEventListener('resize', resize, { passive: true });
  resize();

  // Four stacked architectural tiers (UI -> API -> Logic -> Data)
  const tiers = [
    { y: -0.72, r: 0.56, label: 'UI' },
    { y: -0.24, r: 0.68, label: 'API' },
    { y: 0.24, r: 0.68, label: 'CORE' },
    { y: 0.72, r: 0.56, label: 'DATA' },
  ];

  const draw = () => {
    resize();
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
    const strokeMain = isDark
      ? 'rgba(239, 243, 241, 0.22)'
      : 'rgba(17, 22, 20, 0.18)';
    const strokeAccent = isDark
      ? 'rgba(104, 148, 112, 0.75)'
      : 'rgba(61, 87, 64, 0.75)';
    const nodeFill = isDark
      ? 'rgba(239, 243, 241, 0.75)'
      : 'rgba(17, 22, 20, 0.75)';

    const cx = w * 0.5;
    const cy = h * 0.5;
    const scaleY = Math.min(w, h) * 0.38;
    const scaleX = scaleY * 1.1;

    if (!prefersReduced) {
      angle += baseSpeed + hoverBoost;
    }

    ctx.lineWidth = Math.max(1.1, w / 460);

    // Draw horizontal tier rings
    for (let i = 0; i < tiers.length; i++) {
      const { y, r } = tiers[i];
      ctx.beginPath();
      ctx.strokeStyle = i === 1 || i === 2 ? strokeAccent : strokeMain;
      const rx = r * scaleX;
      const ry = r * scaleX * 0.28;
      const py = cy + y * scaleY;
      ctx.ellipse(cx, py, rx, ry, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Draw rotating vertical meridians and intersection nodes
    const meridians = 8;
    for (let m = 0; m < meridians; m++) {
      const theta = angle + (m * Math.PI * 2) / meridians;
      const cosT = Math.cos(theta);
      const sinT = Math.sin(theta);

      ctx.beginPath();
      ctx.strokeStyle = m % 2 === 0 ? strokeAccent : strokeMain;
      const pts: { x: number; y: number }[] = [];

      for (let i = 0; i < tiers.length; i++) {
        const { y, r } = tiers[i];
        const px = cx + cosT * r * scaleX;
        const py = cy + y * scaleY + sinT * r * scaleX * 0.28;
        pts.push({ x: px, y: py });
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      if (m % 2 === 0) {
        for (const pt of pts) {
          ctx.beginPath();
          ctx.fillStyle = nodeFill;
          ctx.arc(pt.x, pt.y, Math.max(2.2, w / 220), 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    if (!prefersReduced) {
      rafId = requestAnimationFrame(draw);
    }
  };

  rafId = requestAnimationFrame(draw);

  return () => {
    cancelAnimationFrame(rafId);
    parent?.removeEventListener('pointerenter', onEnter);
    parent?.removeEventListener('pointerleave', onLeave);
    window.removeEventListener('resize', resize);
  };
}
