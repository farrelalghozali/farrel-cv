import { useEffect, useRef } from 'react';

export default function TechnicalCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Track mouse
    const mouse = { x: -1000, y: -1000, radius: 150 };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('resize', handleResize);

    // Circuit Line definition
    interface Trace {
      points: { x: number; y: number }[];
      speed: number;
      progress: number;
      color: string;
      width: number;
    }

    const traces: Trace[] = [];
    const maxTraces = 12;

    const generateTrace = (): Trace => {
      const points: { x: number; y: number }[] = [];
      const isHorizontal = Math.random() > 0.5;
      
      // Start near a random grid point
      const gridSize = 50;
      let x = Math.floor((Math.random() * width) / gridSize) * gridSize;
      let y = Math.floor((Math.random() * height) / gridSize) * gridSize;
      points.push({ x, y });

      // Make 3-5 segmented electrical runs at 90 deg angles
      const segments = 3 + Math.floor(Math.random() * 3);
      let currentDir = isHorizontal ? 'X' : 'Y';

      for (let i = 0; i < segments; i++) {
        const length = (1 + Math.floor(Math.random() * 4)) * gridSize * (Math.random() > 0.5 ? 1 : -1);
        if (currentDir === 'X') {
          x += length;
          currentDir = 'Y';
        } else {
          y += length;
          currentDir = 'X';
        }
        points.push({ x, y });
      }

      const colors = [
        'rgba(14, 165, 233, 0.4)',  // sky-500
        'rgba(6, 182, 212, 0.4)',  // cyan-500
        'rgba(16, 185, 129, 0.35)', // emerald-500
        'rgba(99, 102, 241, 0.35)'  // indigo-500
      ];

      return {
        points,
        speed: 0.005 + Math.random() * 0.008,
        progress: 0,
        color: colors[Math.floor(Math.random() * colors.length)],
        width: 1 + Math.random() * 2,
      };
    };

    // Pre-populate traces
    for (let i = 0; i < maxTraces; i++) {
      traces.push(generateTrace());
    }

    // Static micro-nodes (PLC input indicators, relays, terminal blocks)
    interface Node {
      x: number;
      y: number;
      label: string;
      active: boolean;
      pulseRate: number;
      timer: number;
    }

    const nodes: Node[] = [];
    const labels = ['I:0/0', 'O:0/2', 'M8002', 'VFD_RUN', 'MODBUS_TX', 'COM_OK', 'HZ_50.0', 'ADC_CH1', 'SYS_ACTIVE'];
    for (let i = 0; i < 15; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        label: labels[i % labels.length],
        active: Math.random() > 0.5,
        pulseRate: 1000 + Math.random() * 3000,
        timer: Math.random() * 100,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw faint technical grid
      ctx.strokeStyle = 'rgba(30, 41, 59, 0.15)'; // deep slate
      ctx.lineWidth = 1;
      const step = 60;
      for (let x = 0; x < width; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Interactivity: Highlight mouse grid cell and draw glowing radius
      if (mouse.x > 0 && mouse.y > 0) {
        const gridX = Math.floor(mouse.x / step) * step;
        const gridY = Math.floor(mouse.y / step) * step;
        
        ctx.fillStyle = 'rgba(14, 165, 233, 0.03)';
        ctx.fillRect(gridX, gridY, step, step);

        // Radial mouse glow
        const gradient = ctx.createRadialGradient(
          mouse.x, mouse.y, 0,
          mouse.x, mouse.y, mouse.radius
        );
        gradient.addColorStop(0, 'rgba(14, 165, 233, 0.08)');
        gradient.addColorStop(1, 'rgba(14, 165, 233, 0)');
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, mouse.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw traces and moving electrical signals (pulses)
      traces.forEach((trace, index) => {
        // Draw path
        ctx.beginPath();
        ctx.strokeStyle = 'rgba(30, 41, 59, 0.25)';
        ctx.lineWidth = trace.width;
        trace.points.forEach((pt, i) => {
          if (i === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        });
        ctx.stroke();

        // Calculate current position of the signal
        const numSegments = trace.points.length - 1;
        const segmentWeight = 1 / numSegments;
        const currentSegIndex = Math.min(
          Math.floor(trace.progress / segmentWeight),
          numSegments - 1
        );

        const segProgress = (trace.progress % segmentWeight) / segmentWeight;
        const p1 = trace.points[currentSegIndex];
        const p2 = trace.points[currentSegIndex + 1];

        if (p1 && p2) {
          const signalX = p1.x + (p2.x - p1.x) * segProgress;
          const signalY = p1.y + (p2.y - p1.y) * segProgress;

          // Glowing dot (electric charge)
          ctx.beginPath();
          ctx.arc(signalX, signalY, 3, 0, Math.PI * 2);
          ctx.fillStyle = trace.color;
          ctx.shadowColor = trace.color;
          ctx.shadowBlur = 10;
          ctx.fill();
          ctx.shadowBlur = 0; // reset

          // Secondary subtle ring
          ctx.beginPath();
          ctx.arc(signalX, signalY, 8, 0, Math.PI * 2);
          ctx.strokeStyle = trace.color.replace('0.4', '0.15').replace('0.35', '0.12');
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        // Advance progress
        trace.progress += trace.speed;
        if (trace.progress >= 1) {
          traces[index] = generateTrace();
        }
      });

      // Draw technical micro-nodes
      nodes.forEach((node) => {
        node.timer += 0.5;
        const pulse = Math.sin(node.timer * 0.05) > 0;
        
        ctx.beginPath();
        ctx.arc(node.x, node.y, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = pulse ? 'rgba(14, 165, 233, 0.7)' : 'rgba(51, 65, 85, 0.5)';
        ctx.fill();

        // Very faint technical label next to node
        ctx.fillStyle = 'rgba(100, 116, 139, 0.25)';
        ctx.font = '9px monospace';
        ctx.fillText(node.label, node.x + 8, node.y + 3);

        // Connection line to nearby mouse
        if (mouse.x > 0 && mouse.y > 0) {
          const dx = mouse.x - node.x;
          const dy = mouse.y - node.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(14, 165, 233, ${0.1 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-70"
    />
  );
}
