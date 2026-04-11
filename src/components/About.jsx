import { CheckCircle, Award, BookOpen } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="bg-cream py-24 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-20 items-center">

        {/* Left visual */}
        <div className="relative">
          <div className="bg-navy p-14 relative">
            <div className="absolute -top-[3px] -left-[3px] right-[3px] bottom-[3px] border border-gold opacity-40 pointer-events-none" />
            <p className="font-elegant italic text-[15px] text-slate-light leading-[1.8] mb-8">
              "La justicia laboral no es un privilegio, es un derecho fundamental que cada trabajador merece defender con la mejor asesoría legal posible."
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gold flex items-center justify-center">
                <span className="font-serif text-navy-dark font-bold text-lg">WC</span>
              </div>
              <div>
                <div className="font-serif text-cream text-base font-semibold">William Cárdenas</div>
                <div className="font-sans text-gold text-[11px] tracking-[0.15em] uppercase">Abogado Laboral</div>
              </div>
            </div>
          </div>
          <div className="bg-gold px-8 py-6 ml-8">
            <div className="font-serif text-[28px] font-bold text-navy-dark">10+</div>
            <div className="font-sans text-[11px] tracking-[0.15em] uppercase text-navy-dark opacity-70">Años de trayectoria</div>
          </div>
        </div>

        {/* Right text */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-gold" />
            <span className="font-sans text-[11px] tracking-[0.2em] uppercase text-gold">Sobre mí</span>
          </div>
          <h2 className="font-serif text-[clamp(32px,4vw,48px)] font-bold text-navy leading-[1.2] mb-6">
            Compromiso y<br /><em>experiencia</em> a su favor
          </h2>
          <p className="font-sans text-[16px] text-slate leading-[1.9] mb-4 font-light">
            Abogado egresado de la Universidad Externado de Colombia, con especialización en Derecho Laboral y Seguridad Social.
            Durante más de una década he representado a trabajadores y empresas en procesos laborales ante el Ministerio del Trabajo y los Juzgados del Circuito.
          </p>
          <p className="font-sans text-[16px] text-slate leading-[1.9] mb-9 font-light">
            Mi enfoque es brindar asesoría clara, honesta y efectiva, garantizando que cada cliente conozca y ejerza sus derechos con respaldo legal sólido.
          </p>

          <div className="flex flex-col gap-4 mb-9">
            {[
              { icon: <BookOpen size={16} />, text: 'Especialización en Derecho Laboral — U. Externado' },
              { icon: <Award size={16} />, text: 'Tarjeta profesional No. 123.456 del C.S.J.' },
              { icon: <CheckCircle size={16} />, text: 'Miembro del Colegio de Abogados Laboralistas de Colombia' },
            ].map((c, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="text-gold mt-0.5 flex-shrink-0">{c.icon}</span>
                <span className="font-sans text-[14px] text-slate">{c.text}</span>
              </div>
            ))}
          </div>

          <a href="#contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-navy text-cream font-sans font-bold text-[12px] tracking-[0.12em] uppercase no-underline hover:bg-navy-dark transition-colors">
            Agendar consulta
          </a>
        </div>
      </div>
    </section>
  );
}
