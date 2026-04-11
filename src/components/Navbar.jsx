import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const links = [
  { href: '#home', label: 'Inicio' },
  { href: '#about', label: 'Sobre Mí' },
  { href: '#services', label: 'Servicios' },
  { href: '#cases', label: 'Logros' },
  { href: '#contact', label: 'Contacto' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${scrolled ? 'bg-cream/95 backdrop-blur-sm border-b border-cream-border shadow-sm' : 'bg-transparent border-b border-transparent'}`}>
      <div className="max-w-6xl mx-auto px-6 h-[72px] flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="no-underline flex flex-col">
          <span className="font-serif text-lg font-bold text-navy leading-tight tracking-wide">William Cárdenas</span>
          <span className="font-sans text-[10px] text-gold tracking-[0.2em] uppercase">Abogado Laboral</span>
        </a>

        {/* Desktop */}
        <nav className="hidden md:flex items-center gap-9">
          {links.map(l => (
            <a key={l.href} href={l.href}
              className="font-sans text-[13px] text-slate tracking-[0.1em] uppercase hover:text-navy transition-colors no-underline">
              {l.label}
            </a>
          ))}
          <a href="#contact"
            className="font-sans text-[12px] tracking-[0.12em] uppercase text-cream bg-navy px-5 py-2.5 hover:bg-navy-dark transition-colors no-underline">
            Consulta Gratuita
          </a>
        </nav>

        {/* Mobile */}
        <button onClick={() => setOpen(!open)} className="md:hidden bg-transparent border-none cursor-pointer text-navy">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-cream border-t border-cream-border px-6 py-4 flex flex-col gap-4">
          {links.map(l => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}
              className="font-sans text-[13px] text-navy tracking-[0.1em] uppercase no-underline">
              {l.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
