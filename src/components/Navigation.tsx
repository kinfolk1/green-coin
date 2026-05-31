import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Zap, Users, Film, Shield, Menu, X } from 'lucide-react';

const navItems = [
  { path: '/', label: 'Home', icon: Zap },
  { path: '/players', label: 'Players', icon: Users },
  { path: '/highlights', label: 'Highlights', icon: Film },
  { path: '/admin', label: 'Admin', icon: Shield },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'glass gold-glow border-b border-gold/20'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-lg glass-gold flex items-center justify-center gold-glow group-hover:gold-glow-strong transition-all">
              <Zap size={20} className="text-gold" />
            </div>
            <div>
              <span
                className="text-xl md:text-2xl font-bold text-gradient-gold"
                style={{ fontFamily: 'Rajdhani, sans-serif', letterSpacing: '0.1em' }}
              >
                SCOUT<span className="text-white">ELITE</span>
              </span>
              <div className="text-[10px] text-white/40 tracking-widest uppercase" style={{ marginTop: '-2px' }}>
                Premium Scouting
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map(({ path, label, icon: Icon }) => {
              const active = location.pathname === path;
              return (
                <Link
                  key={path}
                  to={path}
                  className={`nav-link flex items-center gap-2 text-sm font-medium tracking-wide uppercase transition-colors ${
                    active ? 'text-gold active' : 'text-white/60 hover:text-white'
                  }`}
                  style={{ fontFamily: 'Rajdhani, sans-serif', letterSpacing: '0.12em' }}
                >
                  <Icon size={15} className={active ? 'text-gold' : ''} />
                  {label}
                </Link>
              );
            })}
            <Link
              to="/admin"
              className="btn-gold text-black font-bold text-sm px-5 py-2 rounded-lg tracking-wide uppercase"
              style={{ fontFamily: 'Rajdhani, sans-serif', letterSpacing: '0.1em' }}
            >
              Upload Player
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white/70 hover:text-gold transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden glass border-t border-gold/10">
          <div className="px-4 py-4 space-y-3">
            {navItems.map(({ path, label, icon: Icon }) => {
              const active = location.pathname === path;
              return (
                <Link
                  key={path}
                  to={path}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                    active ? 'glass-gold text-gold' : 'text-white/60 hover:text-white hover:bg-white/5'
                  }`}
                  onClick={() => setMobileOpen(false)}
                  style={{ fontFamily: 'Rajdhani, sans-serif', letterSpacing: '0.1em' }}
                >
                  <Icon size={18} />
                  <span className="font-semibold uppercase tracking-wide">{label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </nav>
  );
}
