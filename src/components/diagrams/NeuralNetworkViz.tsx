import { useEffect, useRef, useCallback } from 'react';
import { useTheme } from '@/contexts/ThemeContext';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  connections: number[];
}

export default function NeuralNetworkViz() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>(0);
  const nodesRef = useRef<Node[]>([]);
  const { theme } = useTheme();
  const prefersReducedMotion = useReducedMotion();

  const initNodes = useCallback((width: number, height: number): Node[] => {
    const count = Math.min(Math.floor((width * height) / 25000), 60);
    const nodes: Node[] = [];

    for (let i = 0; i < count; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        radius: Math.random() * 2 + 1,
        connections: [],
      });
    }

    // Pre-compute connections (nearest neighbors)
    for (let i = 0; i < nodes.length; i++) {
      const distances: { index: number; dist: number }[] = [];
      for (let j = 0; j < nodes.length; j++) {
        if (i === j) continue;
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        distances.push({ index: j, dist: Math.sqrt(dx * dx + dy * dy) });
      }
      distances.sort((a, b) => a.dist - b.dist);
      nodes[i].connections = distances.slice(0, 3).map((d) => d.index);
    }

    return nodes;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rgba = (r: number, g: number, b: number, a: number): string =>
      `rgba(${r}, ${g}, ${b}, ${a})`;

    const nodeColor = theme === 'dark' ? rgba(196, 243, 107, 0.6) : rgba(85, 125, 38, 0.4);
    let frameId = 0;
    let isOnScreen = true;

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, rect.width, rect.height);

      const nodes = nodesRef.current;

      if (!prefersReducedMotion) {
        for (const node of nodes) {
          node.x += node.vx;
          node.y += node.vy;

          if (node.x < 0 || node.x > rect.width) node.vx *= -1;
          if (node.y < 0 || node.y > rect.height) node.vy *= -1;

          node.x = Math.max(0, Math.min(rect.width, node.x));
          node.y = Math.max(0, Math.min(rect.height, node.y));
        }
      }

      // Draw connections
      for (let i = 0; i < nodes.length; i++) {
        for (const j of nodes[i].connections) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const maxDist = 200;

          if (dist < maxDist) {
            const opacity = (1 - dist / maxDist) * 0.15;
            ctx.beginPath();
            ctx.strokeStyle = rgba(196, 243, 107, opacity);
            ctx.lineWidth = 0.5;
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      for (const node of nodes) {
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fillStyle = nodeColor;
        ctx.fill();
      }
    };

    const loop = () => {
      draw();
      frameId = window.requestAnimationFrame(loop);
      animationRef.current = frameId;
    };

    const start = () => {
      if (prefersReducedMotion || frameId !== 0 || document.hidden) return;
      loop();
    };

    const stop = () => {
      if (frameId !== 0) {
        window.cancelAnimationFrame(frameId);
        frameId = 0;
        animationRef.current = 0;
      }
    };

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      nodesRef.current = initNodes(rect.width, rect.height);
      if (prefersReducedMotion || frameId === 0) draw();
    };

    resize();
    window.addEventListener('resize', resize);

    let observer: IntersectionObserver | undefined;
    if (!prefersReducedMotion && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        ([entry]) => {
          isOnScreen = entry.isIntersecting;
          if (isOnScreen) {
            start();
          } else {
            stop();
          }
        },
        { threshold: 0.01 }
      );
      observer.observe(canvas);
    }

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stop();
      } else if (isOnScreen) {
        start();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    if (prefersReducedMotion) {
      draw();
    } else {
      start();
    }

    return () => {
      stop();
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      observer?.disconnect();
    };
  }, [theme, prefersReducedMotion, initNodes]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ opacity: 0.5 }}
      aria-hidden="true"
    />
  );
}
