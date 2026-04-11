import { useState, useRef } from 'react';
import { Phone, Mail, MapPin, Clock, ArrowRight, CheckCircle, AlertCircle, Loader, Target } from 'lucide-react';
import emailjs from '@emailjs/browser';


const SERVICE_ID  = 'service_iwrvvua';   // Email Services → tu Service ID
const TEMPLATE_ID = 'template_9rrpiu4';  // Email Templates → tu Template ID
const PUBLIC_KEY  = 'lrALKDg-6kMjjNKrs';      // Account → Public Key

const contactInfo = [
  { icon: <Phone size={18} />, label: 'Teléfono / WhatsApp', value: '+57 (300) 000-0000', href: 'tel:+573000000000' },
  { icon: <Mail size={18} />, label: 'Correo electrónico', value: 'william.cardenas@abogado.co', href: 'https://mail.google.com/mail/u/0/?to=wcardenas270@unab.edu.co&fs=1&tf=cm'},
  { icon: <MapPin size={18} />, label: 'Oficina', value: 'Cra. 7 No. 32-40, Of. 502\nBogotá D.C., Colombia', href: null },
  { icon: <Clock size={18} />, label: 'Horario de atención', value: 'Lun – Vie: 8:00 am – 6:00 pm\nSáb: 9:00 am – 12:00 pm', href: null },
];

const caseTypes = [
  'Despido injustificado',
  'Acoso laboral',
  'Contratos laborales',
  'Prestaciones sociales',
  'Seguridad social / Pensión',
  'Otro',
];

export default function Contact() {
  const formRef = useRef(null);
  const [status, setStatus] = useState('idle'); // idle | loading | success | error

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');

    // Los nombres de los campos del formulario deben coincidir
    // con las variables del template en EmailJS: {{nombre}}, {{email}}, etc.
    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY)
      .then(() => {
        setStatus('success');
        formRef.current.reset();
      })
      .catch(() => {
        setStatus('error');
      });
  };

  return (
    <section id="contact" className="bg-cream py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-18">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-10 h-px bg-gold" />
            <span className="font-sans text-[11px] tracking-[0.2em] uppercase text-gold">Contáctenos</span>
            <div className="w-10 h-px bg-gold" />
          </div>
          <h2 className="font-serif text-[clamp(32px,4vw,52px)] font-bold text-navy leading-[1.2] mt-16 mb-4">
            Primera consulta <em>gratuita</em>
          </h2>
          <p className="font-sans text-[16px] text-slate max-w-md mx-auto font-light leading-relaxed">
            Cuéntenos su situación laboral. Evaluamos su caso sin costo y le orientamos sobre las mejores opciones legales.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-start mt-16">
          {/* Info */}
          <div>
            <h3 className="font-serif text-2xl font-semibold text-navy mb-8">Información de contacto</h3>

            <div className="flex flex-col gap-7 mb-12"
            >
              {contactInfo.map((c, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-11 h-11 bg-navy/5 flex items-center justify-center text-navy flex-shrink-0">
                    {c.icon}
                  </div>
                  <div>
                    <div className="font-sans text-[11px] tracking-[0.1em] uppercase text-gold mb-1.5"
                    >{c.label}</div>
                    {c.href
                      ? <a href={c.href} target="_blank" rel="noreferrer" className="font-sans text-[15px] text-[#2d3748] no-underline hover:text-navy transition-colors">{c.value}</a>
                      : <p className="font-sans text-[15px] text-[#2d3748] font-light whitespace-pre-line">{c.value}</p>
                    }
                  </div>
                </div>
              ))}
            </div>

            <div className="p-5 bg-navy/5 border-l-[3px] border-gold">
              <p className="font-sans text-[13px] text-slate leading-[1.7]">
                <strong className="text-navy">Confidencialidad garantizada.</strong> Toda la información compartida está protegida por el secreto profesional del abogado.
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="bg-navy p-12 relative">
            <div className="absolute -top-[3px] -left-[3px] right-[3px] bottom-[3px] border border-gold opacity-30 pointer-events-none" />

            <h3 className="font-serif text-[22px] font-semibold text-cream mb-8">Solicitar consulta gratuita</h3>

            {/* Mensaje de éxito */}
            {status === 'success' && (
              <div className="flex items-start gap-3 p-4 bg-green-500/10 border border-green-500/30 mb-6">
                <CheckCircle size={18} className="text-green-400 flex-shrink-0 mt-0.5" />
                <p className="font-sans text-[14px] text-green-300">
                  ¡Mensaje enviado! Le contactaremos a la brevedad. Gracias por su confianza.
                </p>
              </div>
            )}

            {/* Mensaje de error */}
            {status === 'error' && (
              <div className="flex items-start gap-3 p-4 bg-red-500/10 border border-red-500/30 mb-6">
                <AlertCircle size={18} className="text-red-400 flex-shrink-0 mt-0.5" />
                <p className="font-sans text-[14px] text-red-300">
                  Ocurrió un error al enviar. Por favor escríbanos directamente a nuestro correo.
                </p>
              </div>
            )}

            <form ref={formRef} className="flex flex-col gap-5" onSubmit={handleSubmit}>

              {/* Nombre — name="nombre" debe coincidir con {{nombre}} en el template */}
              <div>
                <label className="block font-sans text-[11px] tracking-[0.12em] uppercase text-gold mb-2">Nombre completo</label>
                <input type="text" name="nombre" placeholder="Juan García" required
                  className="w-full px-4 py-3 bg-white/[0.07] border border-white/10 text-cream font-sans text-[14px] outline-none focus:border-gold/50 transition-colors placeholder:text-slate-dim" />
              </div>

              {/* Email — name="email" coincide con {{email}} */}
              <div>
                <label className="block font-sans text-[11px] tracking-[0.12em] uppercase text-gold mb-2">Correo electrónico</label>
                <input type="email" name="email" placeholder="juan@email.com" required
                  className="w-full px-4 py-3 bg-white/[0.07] border border-white/10 text-cream font-sans text-[14px] outline-none focus:border-gold/50 transition-colors placeholder:text-slate-dim" />
              </div>

              {/* Teléfono — name="telefono" coincide con {{telefono}} */}
              <div>
                <label className="block font-sans text-[11px] tracking-[0.12em] uppercase text-gold mb-2">Teléfono</label>
                <input type="tel" name="telefono" placeholder="+57 300 000 0000"
                  className="w-full px-4 py-3 bg-white/[0.07] border border-white/10 text-cream font-sans text-[14px] outline-none focus:border-gold/50 transition-colors placeholder:text-slate-dim" />
              </div>

              {/* Tipo de caso — name="tipo_caso" coincide con {{tipo_caso}} */}
              <div>
                <label className="block font-sans text-[11px] tracking-[0.12em] uppercase text-gold mb-2">Tipo de caso</label>
                <select name="tipo_caso" required
                  className="w-full px-4 py-3 bg-navy border border-white/10 text-cream font-sans text-[14px] outline-none focus:border-gold/50 transition-colors">
                  <option value="">Seleccione...</option>
                  {caseTypes.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>

              {/* Mensaje — name="mensaje" coincide con {{mensaje}} */}
              <div>
                <label className="block font-sans text-[11px] tracking-[0.12em] uppercase text-gold mb-2">Descripción breve del caso</label>
                <textarea rows={4} name="mensaje" placeholder="Cuéntenos brevemente su situación..." required
                  className="w-full px-4 py-3 bg-white/[0.07] border border-white/10 text-cream font-sans text-[14px] outline-none focus:border-gold/50 transition-colors resize-vertical placeholder:text-slate-dim" />
              </div>

              <button type="submit" disabled={status === 'loading'}
                className="flex items-center justify-center gap-2.5 py-4 bg-gold text-navy-dark font-sans font-bold text-[13px] tracking-[0.12em] uppercase border-none cursor-pointer hover:brightness-110 transition-all mt-2 disabled:opacity-60 disabled:cursor-not-allowed">
                {status === 'loading'
                  ? <><Loader size={16} className="animate-spin" /> Enviando...</>
                  : <>Enviar solicitud <ArrowRight size={16} /></>
                }
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
