import { Briefcase, Shield, FileText, Users, AlertTriangle, DollarSign } from 'lucide-react';

const services = [
  { icon: <Briefcase size={28} />, title: 'Despidos Injustificados', desc: 'Representación y defensa ante despidos sin justa causa. Gestión de indemnizaciones, reintegros y procesos ante el Juzgado Laboral.' },
  { icon: <AlertTriangle size={28} />, title: 'Acoso Laboral', desc: 'Asesoría y acompañamiento en casos de mobbing, hostigamiento y discriminación en el entorno de trabajo.' },
  { icon: <FileText size={28} />, title: 'Contratos Laborales', desc: 'Revisión, redacción y negociación de contratos de trabajo, cláusulas de confidencialidad y liquidaciones.' },
  { icon: <Users size={28} />, title: 'Negociaciones Colectivas', desc: 'Asesoría a sindicatos y empresas en convenciones colectivas, pactos laborales y solución de conflictos.' },
  { icon: <Shield size={28} />, title: 'Seguridad Social', desc: 'Reclamaciones ante pensiones, ARL, EPS. Reconocimiento de incapacidades, invalidez y pensiones de sobrevivientes.' },
  { icon: <DollarSign size={28} />, title: 'Reclamación de Prestaciones', desc: 'Cobro de cesantías, primas, vacaciones, horas extras y demás acreencias laborales no pagadas.' },
];

export default function Services() {
  return (
    <section id="services" className="bg-navy py-24 px-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-gold to-transparent" />

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-18">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-10 h-px bg-gold" />
            <span className="font-sans text-[11px] tracking-[0.2em] uppercase text-gold">Áreas de práctica</span>
            <div className="w-10 h-px bg-gold" />
          </div>
          <h2 className="font-serif text-[clamp(32px,4vw,52px)] font-bold text-cream leading-[1.2]">
            Servicios <em className="text-gold">legales</em>
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mt-16">
          {services.map((s, i) => (
            <div key={i}
              className={`p-12 border-t border-gold/15 hover:bg-gold/[0.07] transition-colors duration-300 cursor-default
                ${i % 3 !== 0 ? 'sm:border-l border-gold/15' : ''}
              `}>
              <div className="text-gold mb-5">{s.icon}</div>
              <h3 className="font-serif text-xl font-semibold text-cream mb-3">{s.title}</h3>
              <p className="font-sans text-[14px] text-slate-light leading-[1.8] font-light">{s.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <p className="font-sans text-slate-light text-[15px] mb-6">¿No encuentra lo que busca? Contáctenos para una evaluación personalizada.</p>
          <a href="#contact"
            className="inline-block px-9 py-3.5 border border-gold text-gold font-sans text-[12px] tracking-[0.15em] uppercase no-underline hover:bg-gold hover:text-navy-dark transition-all duration-200">
            Consultar otro caso
          </a>
        </div>
      </div>
    </section>
  );
}
