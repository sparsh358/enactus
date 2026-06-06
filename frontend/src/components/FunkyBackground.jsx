import React, { useEffect, useRef } from 'react';

export const FunkyBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let doodles = [];
    
    // Fewer items, but larger, distinct funky shapes so it feels like a retro/pop-art background
    const numDoodles = Math.min(45, window.innerWidth / 25); 
    
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resize);
    resize();
    
    // Mouse tracking setup
    let mouse = { x: null, y: null, radius: 220 };
    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseout', handleMouseLeave);

    class FunkyDoodle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 1.0;
        this.vy = (Math.random() - 0.5) * 1.0;
        
        this.baseRotationSpeed = (Math.random() - 0.5) * 0.015;
        this.rotationSpeed = this.baseRotationSpeed;
        this.rotation = Math.random() * Math.PI * 2;
        
        this.scale = Math.random() * 0.4 + 0.6; // Scale of the abstract pattern (0.6 to 1.0)
        
        // 8 different playful types
        this.type = Math.floor(Math.random() * 8); 
        
        // Custom neon-accented Enactus theme colors (Amber, Red/Coral, purple, cyan, white)
        const colors = [
          'rgba(251, 191, 36, 0.28)',  // Amber
          'rgba(239, 68, 68, 0.25)',   // Red
          'rgba(168, 85, 247, 0.28)',  // Purple
          'rgba(6, 182, 212, 0.28)',   // Cyan
          'rgba(255, 255, 255, 0.15)'  // Subtle White
        ];
        this.color = colors[Math.floor(Math.random() * colors.length)];
        
        // Thickness of line (playful thick chalk/marker aesthetic)
        this.lineWidth = Math.random() * 2.5 + 2.5;

        // Springs & damping offsets
        this.offsetX = 0;
        this.offsetY = 0;
        this.targetOffsetX = 0;
        this.targetOffsetY = 0;
        this.currentScale = this.scale;
        this.targetScale = 1.0;
        this.currentOpacity = 0.35;
        this.targetOpacity = 0.35;
      }
      
      update() {
        // Smooth float
        this.x += this.vx;
        this.y += this.vy;
        
        // Screen wrap with generous margins
        const margin = 100;
        if (this.x < -margin) this.x = canvas.width + margin;
        if (this.x > canvas.width + margin) this.x = -margin;
        if (this.y < -margin) this.y = canvas.height + margin;
        if (this.y > canvas.height + margin) this.y = -margin;
        
        // Mouse Repulsion & hover shine
        if (mouse.x !== null) {
          let dx = this.x - mouse.x;
          let dy = this.y - mouse.y;
          let distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < mouse.radius) {
            let force = (mouse.radius - distance) / mouse.radius;
            // Push away target
            this.targetOffsetX = (dx / distance) * force * 75;
            this.targetOffsetY = (dy / distance) * force * 75;
            this.targetScale = 1.35; 
            this.targetOpacity = 0.75; 
            this.rotationSpeed = this.baseRotationSpeed + (dx > 0 ? 0.03 : -0.03) * force;
          } else {
            this.targetOffsetX = 0;
            this.targetOffsetY = 0;
            this.targetScale = 1.0;
            this.targetOpacity = 0.35;
            this.rotationSpeed = this.baseRotationSpeed;
          }
        } else {
          this.targetOffsetX = 0;
          this.targetOffsetY = 0;
          this.targetScale = 1.0;
          this.targetOpacity = 0.35;
          this.rotationSpeed = this.baseRotationSpeed;
        }
        
        // Interpolation
        this.offsetX += (this.targetOffsetX - this.offsetX) * 0.08;
        this.offsetY += (this.targetOffsetY - this.offsetY) * 0.08;
        this.currentScale += (this.targetScale * this.scale - this.currentScale) * 0.08;
        this.currentOpacity += (this.targetOpacity - this.currentOpacity) * 0.08;
        this.rotation += this.rotationSpeed;
      }

      draw() {
         ctx.save();
         
         // Apply standard transformation with mouse offset
         ctx.translate(this.x + this.offsetX, this.y + this.offsetY);
         ctx.rotate(this.rotation);
         ctx.scale(this.currentScale, this.currentScale);
         
         ctx.globalAlpha = this.currentOpacity;
         ctx.strokeStyle = this.color;
         ctx.lineWidth = this.lineWidth;
         ctx.lineCap = 'round';
         ctx.lineJoin = 'round';

         ctx.beginPath();

         switch (this.type) {
           case 0: // Sparkle (4-point Star)
             ctx.moveTo(0, -25);
             ctx.quadraticCurveTo(0, 0, 25, 0);
             ctx.quadraticCurveTo(0, 0, 0, 25);
             ctx.quadraticCurveTo(0, 0, -25, 0);
             ctx.quadraticCurveTo(0, 0, 0, -25);
             ctx.stroke();
             break;
             
           case 1: // Cute Smiley Face
             // Face circle outline
             ctx.arc(0, 0, 25, 0, Math.PI * 2);
             ctx.stroke();
             // Draw left eye dot
             ctx.beginPath();
             ctx.arc(-8, -6, 2.5, 0, Math.PI * 2);
             ctx.fillStyle = this.color;
             ctx.fill();
             // Draw right eye dot
             ctx.beginPath();
             ctx.arc(8, -6, 2.5, 0, Math.PI * 2);
             ctx.fillStyle = this.color;
             ctx.fill();
             // Mouth arc
             ctx.beginPath();
             ctx.arc(0, 4, 10, 0.1 * Math.PI, 0.9 * Math.PI, false);
             ctx.stroke();
             break;
             
           case 2: // Looping spring squiggle
             ctx.moveTo(-35, 0);
             ctx.bezierCurveTo(-15, -45, 45, -45, 15, 0);
             ctx.bezierCurveTo(-10, 40, 35, 40, 35, 10);
             ctx.stroke();
             break;
             
           case 3: // Hollow Donut
             ctx.arc(0, 0, 20, 0, Math.PI * 2);
             ctx.stroke();
             ctx.beginPath();
             ctx.arc(0, 0, 7, 0, Math.PI * 2);
             ctx.stroke();
             break;
             
           case 4: // Plus sign (+)
             ctx.moveTo(-20, 0);
             ctx.lineTo(20, 0);
             ctx.moveTo(0, -20);
             ctx.lineTo(0, 20);
             ctx.stroke();
             break;
             
           case 5: // Wavy Macaroni Line
             ctx.moveTo(-35, 0);
             ctx.bezierCurveTo(-15, -35, 15, 35, 35, 0);
             ctx.stroke();
             break;
             
           case 6: // Dotted Ring / Orbit
             ctx.setLineDash([5, 5]);
             ctx.arc(0, 0, 24, 0, Math.PI * 2);
             ctx.stroke();
             ctx.setLineDash([]); // Reset dash state
             ctx.beginPath();
             ctx.arc(0, 0, 4, 0, Math.PI * 2);
             ctx.fillStyle = this.color;
             ctx.fill();
             break;
             
           case 7: // Sharp Zigzag
             ctx.moveTo(-30, 15);
             ctx.lineTo(-10, -15);
             ctx.lineTo(10, 15);
             ctx.lineTo(30, -15);
             ctx.stroke();
             break;
             
           default:
             ctx.moveTo(-20, 0);
             ctx.lineTo(20, 0);
             ctx.stroke();
         }

         ctx.restore();
      }
    }

    // Spawn doodles
    for (let i = 0; i < numDoodles; i++) {
       doodles.push(new FunkyDoodle());
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      doodles.forEach(doodle => {
        doodle.update();
        doodle.draw();
      });
      
      animationFrameId = requestAnimationFrame(animate);
    }
    
    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseout', handleMouseLeave);
    }
  }, []);

  return (
    <div 
      className="fixed inset-0 w-full h-full pointer-events-none overflow-hidden z-[0]" 
      style={{ background: 'radial-gradient(circle at 50% 50%, #0d061f 0%, #040406 100%)' }}
    >
      {/* Playful, premium blurred floating background blobs */}
      <div 
        className="absolute top-1/4 left-1/4 w-[45vw] h-[45vw] bg-amber-500/8 rounded-full blur-[120px] animate-blob pointer-events-none" 
      />
      <div 
        className="absolute top-1/2 right-1/4 w-[50vw] h-[50vw] bg-red-600/8 rounded-full blur-[140px] animate-blob animation-delay-2000 pointer-events-none" 
      />
      <div 
        className="absolute bottom-1/4 left-1/3 w-[35vw] h-[35vw] bg-yellow-500/8 rounded-full blur-[100px] animate-blob animation-delay-4000 pointer-events-none" 
      />
      <div 
        className="absolute top-1/3 right-1/3 w-[30vw] h-[30vw] bg-purple-600/8 rounded-full blur-[120px] pointer-events-none" 
        style={{ animation: 'blob 10s infinite' }}
      />
      
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 w-full h-full z-10" 
      />
    </div>
  );
}
