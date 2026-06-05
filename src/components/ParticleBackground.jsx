import { useEffect, useRef } from "react";

function ParticleBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let animationFrameId;

    let width = (canvas.width = canvas.parentElement.offsetWidth);
    let height = (canvas.height = canvas.parentElement.offsetHeight);

    const particles = [];
    const particleCount = Math.min(Math.floor((width * height) / 9000), 120);

    const mouse = {
      x: null,
      y: null,
      radius: 140, // Interaction radius
    };

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.45;
        this.vy = (Math.random() - 0.5) * 0.45;

        // Arch brand: #1793D1 (23, 147, 209), light blue (82, 182, 230), slate white (236, 239, 244)
        const rand = Math.random();
        this.colorChannels = rand > 0.6 ? "23, 147, 209" : (rand > 0.2 ? "82, 182, 230" : "236, 239, 244");
        this.baseAlpha = Math.random() * 0.4 + 0.25;

        const symbols = ["❯", "0", "1", "$", "_", "{}", "[]", "ssh", "linux", "::", "+", "->"];
        this.symbol = symbols[Math.floor(Math.random() * symbols.length)];
        this.fontSize = Math.floor(Math.random() * 5) + 11; // 11px to 15px
      }

      update() {
        // Handle mouse interaction (push away)
        if (mouse.x !== null && mouse.y !== null) {
          const dx = this.x - mouse.x;
          const dy = this.y - mouse.y;
          const distance = Math.hypot(dx, dy);

          if (distance < mouse.radius) {
            const force = (mouse.radius - distance) / mouse.radius;
            const forceX = dx / (distance || 1);
            const forceY = dy / (distance || 1);
            // Gently glide away from cursor
            this.x += forceX * force * 2.5;
            this.y += forceY * force * 2.5;
          }
        }

        // Movement
        this.x += this.vx;
        this.y += this.vy;

        // Wrap or Bounce boundaries
        if (this.x < 0) {
          this.x = 0;
          this.vx *= -1;
        } else if (this.x > width) {
          this.x = width;
          this.vx *= -1;
        }

        if (this.y < 0) {
          this.y = 0;
          this.vy *= -1;
        } else if (this.y > height) {
          this.y = height;
          this.vy *= -1;
        }
      }

      draw() {
        // Slowly fade out particles from top to bottom of canvas
        const fadeFactor = Math.max(0, 1 - this.y / height);
        const finalAlpha = this.baseAlpha * fadeFactor;
        const colorString = `rgba(${this.colorChannels}, ${finalAlpha})`;

        ctx.font = `${this.fontSize}px "JetBrains Mono", monospace`;
        ctx.fillStyle = colorString;
        ctx.shadowBlur = 4 * fadeFactor;
        ctx.shadowColor = `rgba(23, 147, 209, ${finalAlpha * 0.4})`;
        ctx.fillText(this.symbol, this.x, this.y);
        ctx.shadowBlur = 0;
      }
    }

    // Initialize particles
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    const drawLines = () => {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.hypot(dx, dy);

          if (dist < 110) {
            // Fade lines based on the average vertical positions of both particles
            const yMid = (particles[i].y + particles[j].y) / 2;
            const fadeFactor = Math.max(0, 1 - yMid / height);

            const alpha = ((110 - dist) / 110) * 0.12 * fadeFactor;
            if (alpha > 0) {
              ctx.beginPath();
              ctx.moveTo(particles[i].x, particles[i].y);
              ctx.lineTo(particles[j].x, particles[j].y);
              ctx.strokeStyle = `rgba(23, 147, 209, ${alpha})`;
              ctx.lineWidth = 0.6;
              ctx.stroke();
            }
          }
        }
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((particle) => {
        particle.update();
        particle.draw();
      });

      drawLines();

      animationFrameId = requestAnimationFrame(animate);
    };

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    const handleResize = () => {
      if (!canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.offsetWidth;
      height = canvas.height = canvas.parentElement.offsetHeight;

      // Re-initialize particles relative to new width & height
      particles.length = 0;
      const count = Math.min(Math.floor((width * height) / 9000), 120);
      for (let i = 0; i < count; i++) {
        particles.push(new Particle());
      }
    };

    const parent = canvas.parentElement;
    parent.addEventListener("mousemove", handleMouseMove);
    parent.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("resize", handleResize);

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      parent.removeEventListener("mousemove", handleMouseMove);
      parent.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: 0,
        pointerEvents: "none",
      }}
    />
  );
}

export default ParticleBackground;
