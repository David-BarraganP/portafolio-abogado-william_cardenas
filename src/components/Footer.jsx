import { Scale } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-navy-dark border-t-[3px] border-gold pt-12 pb-8 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-wrap justify-between gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="font-serif text-xl font-bold text-cream mb-1">William Cárdenas</div>
            <div className="font-sans text-[11px] text-gold tracking-[0.2em] uppercase mb-4">Abogado Laboral</div>
            <p className="font-sans text-[13px] text-slate-dim max-w-[260px] leading-[1.7] font-light">
              Defensa de sus derechos laborales con compromiso, experiencia y ética profesional.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <div className="font-sans text-[11px] text-gold tracking-[0.15em] uppercase mb-4">Navegación</div>
            <div className="flex flex-col gap-2.5">
              {[['#home','Inicio'],['#about','Sobre mí'],['#services','Servicios'],['#cases','Logros'],['#contact','Contacto']].map(([href, label]) => (
                <a key={href} href={href} className="font-sans text-[13px] text-slate-dim no-underline hover:text-cream transition-colors">{label}</a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <div className="font-sans text-[11px] text-gold tracking-[0.15em] uppercase mb-4">Contacto</div>
            <div className="flex flex-col gap-2.5">
              <a href="tel:+573000000000" className="font-sans text-[13px] text-slate-dim no-underline hover:text-cream transition-colors">+57 (300) 000-0000</a>
              <a href="mailto:william.cardenas@abogado.co" className="font-sans text-[13px] text-slate-dim no-underline hover:text-cream transition-colors">william.cardenas@abogado.co</a>
              <span className="font-sans text-[13px] text-slate-dim">Bogotá D.C., Colombia</span>
            </div>
          </div>
        </div>

        <div className="border-t border-white/[0.06] pt-6 flex flex-wrap justify-between items-center gap-4">
          <p className="font-sans text-[12px] text-[#3a5a74]">
            © {year} William Cárdenas. Todos los derechos reservados. · Tarjeta Prof. C.S.J.
          </p>
          <Scale size={18} className="text-[#3a5a74]" />
        </div>
      </div>
    </footer>
  );
}
