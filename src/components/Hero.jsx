import { ArrowRight, Phone, Scale } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-navy-dark bg-texture">
      {/* Gold left accent */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-gold to-transparent" />

      <div className="max-w-6xl mx-auto px-6 pt-28 pb-20 w-full">
        <div className="max-w-2xl">
          {/* Eyebrow */}
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-px bg-gold" />
            <span className="font-sans text-[11px] tracking-[0.25em] uppercase text-gold">Derecho Laboral · Colombia</span>
          </div>

          {/* Heading */}
          <h1 className="font-serif text-[clamp(42px,6vw,72px)] font-bold text-cream leading-[1.1] mb-6">
            Defensa de sus<br />
            <em className="text-gold-light">derechos laborales</em><br />
            con experiencia
          </h1>

          {/* Separator */}
          <div className="flex gap-2 mb-7">
            <div className="w-16 h-0.5 bg-gold" />
            <div className="w-3 h-0.5 bg-gold opacity-40" />
          </div>

          {/* Description */}
          <p className="font-sans text-[17px] text-slate-light leading-[1.8] mb-12 max-w-lg font-light">
            Más de <strong className="text-cream font-normal">10 años</strong> representando trabajadores y empresas
            en Colombia. Especialista en despidos injustificados, acoso laboral, contratos y negociaciones colectivas.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4 mb-16">
            <a href="#contact"
              className="inline-flex items-center gap-2.5 px-8 py-4 bg-gold text-navy-dark font-sans font-bold text-[13px] tracking-[0.12em] uppercase no-underline hover:brightness-110 transition-all">
              Consulta Gratuita <ArrowRight size={16} />
            </a>
            <a href="tel:+57000000000"
              className="inline-flex items-center gap-2.5 px-8 py-4 border border-gold/40 text-cream font-sans text-[13px] tracking-[0.12em] uppercase no-underline hover:border-gold/70 transition-all">
              <Phone size={15} /> Llamar ahora
            </a>
          </div>

          {/* Stats */}
          <div className="flex gap-12 flex-wrap">
            {[
              { num: '+500', label: 'Casos resueltos' },
              { num: '10+', label: 'Años de experiencia' },
              { num: '98%', label: 'Clientes satisfechos' },
            ].map((s, i) => (
              <div key={i}>
                <div className="font-serif text-[36px] font-bold text-gold leading-none">{s.num}</div>
                <div className="font-sans text-[11px] text-slate-light tracking-[0.1em] uppercase mt-1.5">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Decorative scale */}
      <div className="absolute right-[-40px] bottom-[-40px] opacity-[0.03] pointer-events-none">
        <Scale size={400} color="#c9a84c" />
      </div>
    </section>
  );
}
