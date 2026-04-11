import { Star, Trophy } from 'lucide-react';

const logros = [
  { tipo: 'Indemnización', resultado: '$480M', descripcion: 'Recuperados para trabajador víctima de despido sin justa causa tras 18 años de servicio.', detalle: 'Bogotá, 2023' },
  { tipo: 'Reintegro Laboral', resultado: '100%', descripcion: 'Tasa de éxito en casos de reintegro para empleados despedidos durante licencia de maternidad.', detalle: '12 casos, 2021–2024' },
  { tipo: 'Acoso Laboral', resultado: '$95M', descripcion: 'Indemnización lograda para profesional víctima de mobbing sistemático en empresa multinacional.', detalle: 'Medellín, 2022' },
  { tipo: 'Prestaciones Sociales', resultado: '+200', descripcion: 'Trabajadores que recuperaron sus cesantías, primas y horas extras no pagadas.', detalle: 'Casos colectivos, 2020–2024' },
];

const testimonios = [
  { texto: 'El Dr. Cárdenas recuperó mis 8 años de cesantías que mi empresa retenía ilegalmente. Profesional, honesto y efectivo.', nombre: 'María T.', cargo: 'Empleada sector salud' },
  { texto: 'Gracias a su asesoría legal, logramos un acuerdo justo con el sindicato sin llegar a huelga. Altamente recomendado.', nombre: 'Carlos M.', cargo: 'Gerente de RRHH' },
  { texto: 'Me orientó en todo el proceso de mi pensión por invalidez. Sin su ayuda nunca habría podido navegar esa burocracia.', nombre: 'Jorge R.', cargo: 'Trabajador independiente' },
];

export default function Cases() {
  return (
    <section id="cases" className="bg-cream-dark py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-18">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-10 h-px bg-gold" />
            <span className="font-sans text-[11px] tracking-[0.2em] uppercase text-gold">Casos y logros</span>
            <div className="w-10 h-px bg-gold" />
          </div>
          <h2 className="font-serif text-[clamp(32px,4vw,52px)] font-bold text-navy leading-[1.2] mt-16">
            Resultados que <em>hablan</em>
          </h2>
        </div>

        {/* Logros */}
        <div className="grid sm:grid-cols-2 gap-6 mb-20 mt-16">
          {logros.map((l, i) => (
            <div key={i} className="bg-cream p-10 border-l-4 border-gold shadow-sm shadow-navy/5">
              <div className="font-sans text-[11px] tracking-[0.15em] uppercase text-gold mb-3">{l.tipo}</div>
              <div className="font-serif text-5xl font-bold text-navy leading-none mb-4">{l.resultado}</div>
              <p className="font-sans text-[14px] text-slate leading-[1.7] font-light mb-3">{l.descripcion}</p>
              <span className="font-sans text-[11px] text-slate-muted tracking-[0.1em]">{l.detalle}</span>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="flex items-center gap-6 mb-16">
          <div className="flex-1 h-px bg-cream-border" />
          <Trophy size={20} className="text-gold" />
          <div className="flex-1 h-px bg-cream-border" />
        </div>

        {/* Testimonios */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonios.map((t, i) => (
            <div key={i} className="bg-cream p-9 shadow-sm shadow-navy/5 flex flex-col">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, j) => <Star key={j} size={13} fill="#c9a84c" color="#c9a84c" />)}
              </div>
              <p className="font-elegant italic text-[17px] text-[#2d3748] leading-[1.8] flex-1 mb-5">"{t.texto}"</p>
              <div className="border-t border-cream-border pt-4">
                <div className="font-sans text-[13px] font-bold text-navy">{t.nombre}</div>
                <div className="font-sans text-[11px] text-slate-muted mt-1">{t.cargo}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
