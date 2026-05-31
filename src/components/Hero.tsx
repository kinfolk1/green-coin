import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Play, Star, TrendingUp, Users } from 'lucide-react';
import { motion } from 'framer-motion';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  color: string;
  life: number;
  maxLife: number;
}

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const colors = ['#c9a227', '#00d4ff', '#ffffff', '#e8c547', '#0099ff'];

    const spawnParticle = (): Particle => ({
      x: Math.random() * canvas.width,
      y: canvas.height + 10,
      vx: (Math.random() - 0.5) * 1.5,
      vy: -(Math.random() * 2 + 0.5),
      size: Math.random() * 3 + 1,
      opacity: 0,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 0,
      maxLife: Math.random() * 200 + 100,
    });

    // Initialize particles
    for (let i = 0; i < 80; i++) {
      const p = spawnParticle();
      p.y = Math.random() * canvas.height;
      p.life = Math.random() * p.maxLife;
      particlesRef.current.push(p);
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw subtle radial gradient backdrop
      const grd = ctx.createRadialGradient(
        canvas.width / 2, canvas.height / 2, 0,
        canvas.width / 2, canvas.height / 2, canvas.width * 0.7
      );
      grd.addColorStop(0, 'rgba(201, 162, 39, 0.04)');
      grd.addColorStop(0.5, 'rgba(0, 212, 255, 0.02)');
      grd.addColorStop(1, 'transparent');
      ctx.fillStyle = grd;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particlesRef.current.forEach((p, idx) => {
        p.life++;
        p.x += p.vx;
        p.y += p.vy;

        const lifeRatio = p.life / p.maxLife;
        p.opacity = lifeRatio < 0.1
          ? lifeRatio * 10
          : lifeRatio > 0.9
          ? (1 - lifeRatio) * 10
          : 1;

        ctx.save();
        ctx.globalAlpha = p.opacity * 0.7;
        ctx.shadowBlur = 6;
        ctx.shadowColor = p.color;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        if (p.life >= p.maxLife) {
          particlesRef.current[idx] = spawnParticle();
        }
      });

      // Draw connecting lines
      for (let i = 0; i < particlesRef.current.length; i++) {
        for (let j = i + 1; j < particlesRef.current.length; j++) {
          const dx = particlesRef.current[i].x - particlesRef.current[j].x;
          const dy = particlesRef.current[i].y - particlesRef.current[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.save();
            ctx.globalAlpha = (1 - dist / 120) * 0.08;
            ctx.strokeStyle = '#c9a227';
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(particlesRef.current[i].x, particlesRef.current[i].y);
            ctx.lineTo(particlesRef.current[j].x, particlesRef.current[j].y);
            ctx.stroke();
            ctx.restore();
          }
        }
      }

      animRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animRef.current);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Particle Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none"
        style={{ opacity: 0.8 }}
      />

      {/* Dark radial overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(10,10,15,0) 0%, rgba(10,10,15,0.7) 70%, #0a0a0f 100%)',
        }}
      />

      {/* Animated blur orbs */}
      <div
        className="absolute animate-glow-pulse"
        style={{
          width: '600px',
          height: '600px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(201,162,39,0.08) 0%, transparent 70%)',
          top: '10%',
          left: '-10%',
          filter: 'blur(60px)',
        }}
      />
      <div
        className="absolute animate-glow-pulse"
        style={{
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0,212,255,0.08) 0%, transparent 70%)',
          bottom: '10%',
          right: '-5%',
          filter: 'blur(60px)',
          animationDelay: '1.5s',
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center max-w-6xl mx-auto px-4">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center gap-2 glass-gold rounded-full px-5 py-2 mb-8"
        >
          <Star size={14} className="text-gold" />
          <span className="text-gold text-sm font-semibold tracking-widest uppercase"
            style={{ fontFamily: 'Rajdhani, sans-serif' }}>
            Premium Sports Scouting Platform
          </span>
          <Star size={14} className="text-gold" />
        </motion.div>

        {/* Main Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <h1
            className="text-7xl md:text-9xl font-bold leading-none mb-4"
            style={{ fontFamily: 'Rajdhani, sans-serif', letterSpacing: '0.05em' }}
          >
            <span className="text-white">SCOUT</span>
            <span className="text-gradient-gold"> ELITE</span>
          </h1>
          <div className="section-divider mb-6" />
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-xl md:text-3xl text-white/80 mb-4 font-light"
          style={{ fontFamily: 'Rajdhani, sans-serif', letterSpacing: '0.05em' }}
        >
          Discover the Next Generation of Champions
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-white/40 text-base md:text-lg max-w-2xl mx-auto mb-12"
        >
          The world's most premium platform for identifying, profiling, and showcasing elite multi-sport athletes to top college programs and professional scouts.
        </motion.p>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="flex justify-center gap-8 md:gap-16 mb-12"
        >
          {[
            { icon: Users, val: '500+', label: 'Athletes' },
            { icon: TrendingUp, val: '12', label: 'Sports' },
            { icon: Star, val: '98%', label: 'Scout Rate' },
          ].map(({ icon: Icon, val, label }) => (
            <div key={label} className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <Icon size={14} className="text-gold" />
              </div>
              <div className="text-2xl md:text-3xl font-bold text-gradient-gold"
                style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                {val}
              </div>
              <div className="text-white/40 text-xs tracking-widest uppercase">{label}</div>
            </div>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            to="/players"
            className="btn-gold inline-flex items-center gap-2 text-black font-bold px-8 py-4 rounded-xl text-lg tracking-wide"
            style={{ fontFamily: 'Rajdhani, sans-serif', letterSpacing: '0.08em' }}
          >
            <Users size={20} />
            View Athletes
          </Link>
          <Link
            to="/highlights"
            className="btn-electric inline-flex items-center gap-2 text-white font-bold px-8 py-4 rounded-xl text-lg tracking-wide"
            style={{ fontFamily: 'Rajdhani, sans-serif', letterSpacing: '0.08em' }}
          >
            <Play size={20} />
            Watch Highlights
          </Link>
          <Link
            to="/admin"
            className="glass gold-glow inline-flex items-center gap-2 text-gold font-bold px-8 py-4 rounded-xl text-lg tracking-wide hover:gold-glow-strong transition-all"
            style={{ fontFamily: 'Rajdhani, sans-serif', letterSpacing: '0.08em', border: '1px solid rgba(201,162,39,0.4)' }}
          >
            Upload Profile
          </Link>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30"
      >
        <span className="text-xs tracking-widest uppercase" style={{ fontFamily: 'Rajdhani, sans-serif' }}>Scroll</span>
        <ChevronDown size={16} className="animate-bounce" />
      </motion.div>
    </section>
  );
}
