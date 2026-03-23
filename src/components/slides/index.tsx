import { useEffect, useRef } from 'react';

export function SlideViewer({ url }: { url: string }) {
  return (
    <div className="w-full h-full relative bg-chalk-bg z-0">
      <iframe src={url} className="w-full h-full border-0 select-none" />
      <PenCanvas />
    </div>
  );
}

export function PenCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    // basic setup for transparent overlay
    ctx.strokeStyle = '#ef4444'; // Red pen
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    
    // stub event listeners for drawing
    let isDrawing = false;
    canvas.onmousedown = () => isDrawing = true;
    canvas.onmouseup = () => isDrawing = false;
    canvas.onmousemove = (e) => {
        if (!isDrawing) return;
        ctx.lineTo(e.offsetX, e.offsetY);
        ctx.stroke();
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="absolute inset-0 w-full h-full pointer-events-auto z-10" 
      style={{ backgroundColor: 'transparent' }}
    />
  );
}
