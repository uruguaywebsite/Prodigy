import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Phone, Clock, MapPin } from 'lucide-react';

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');
    
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name');
    const phone = formData.get('phone');
    const email = formData.get('email');
    const service = formData.get('service');
    const message = formData.get('message');

    let text = `¡Hola! Soy *${name}*.%0A`;
    text += `📞 Teléfono: ${phone}%0A`;
    if (email) text += `📧 Email: ${email}%0A`;
    if (service) text += `🔧 Servicio: ${service}%0A`;
    text += `%0A📋 *Proyecto:*%0A${message}`;
    text += `%0A%0A_Solicitud enviada desde la web de Prodigy_`;

    window.open(`https://wa.me/59894022087?text=${text}`, '_blank');

    setStatus('success');
    setTimeout(() => setStatus('idle'), 3000);
  };

  return (
    <section className="py-24 bg-white" id="contacto">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="flex items-center gap-4 mb-4">
          <div className="h-[1px] w-12 bg-primary"></div>
          <p className="font-display text-primary text-sm font-bold tracking-widest">CONTACTO</p>
        </div>
        <h2 className="text-[clamp(2.5rem,4vw,3.5rem)] text-coal mb-16 font-display font-extrabold leading-tight">
          SOLICITE SU PRESUPUESTO
        </h2>

        <div className="grid grid-cols-[1fr_400px] gap-16 max-lg:grid-cols-1">
          <motion.form 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="bg-concrete p-10"
          >
            <div className="grid grid-cols-2 gap-6 mb-6 max-sm:grid-cols-1">
              <div>
                <label htmlFor="name" className="block font-display text-xs font-bold tracking-widest text-coal mb-2">NOMBRE COMPLETO *</label>
                <input type="text" id="name" name="name" required className="w-full p-4 bg-white border border-border focus:outline-none focus:border-primary transition-colors" />
              </div>
              <div>
                <label htmlFor="phone" className="block font-display text-xs font-bold tracking-widest text-coal mb-2">TELÉFONO *</label>
                <input type="tel" id="phone" name="phone" required className="w-full p-4 bg-white border border-border focus:outline-none focus:border-primary transition-colors" />
              </div>
            </div>
            <div className="mb-6">
              <label htmlFor="email" className="block font-display text-xs font-bold tracking-widest text-coal mb-2">CORREO ELECTRÓNICO</label>
              <input type="email" id="email" name="email" className="w-full p-4 bg-white border border-border focus:outline-none focus:border-primary transition-colors" />
            </div>
            <div className="mb-6">
              <label htmlFor="service" className="block font-display text-xs font-bold tracking-widest text-coal mb-2">TIPO DE SERVICIO</label>
              <select id="service" name="service" className="w-full p-4 bg-white border border-border focus:outline-none focus:border-primary transition-colors appearance-none">
                <option value="">Seleccione un servicio</option>
                <option value="construccion">Construcción de Vivienda</option>
                <option value="remodelacion">Remodelación</option>
                <option value="ampliacion">Ampliación</option>
                <option value="obra-civil">Obra Civil</option>
              </select>
            </div>
            <div className="mb-8">
              <label htmlFor="message" className="block font-display text-xs font-bold tracking-widest text-coal mb-2">DETALLES DEL PROYECTO *</label>
              <textarea id="message" name="message" required className="w-full p-4 bg-white border border-border focus:outline-none focus:border-primary transition-colors min-h-[150px] resize-y" />
            </div>
            <button 
              type="submit" 
              className={`w-full p-5 font-display font-bold tracking-widest transition-colors ${status === 'success' ? 'bg-green-600 text-white' : 'bg-primary text-white hover:bg-primary-hover'}`}
            >
              {status === 'success' ? 'MENSAJE ENVIADO' : 'ENVIAR SOLICITUD'}
            </button>
          </motion.form>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-8"
          >
            <div>
              <h4 className="font-display text-sm font-bold tracking-widest text-coal mb-6 border-b border-border pb-4">INFORMACIÓN DE CONTACTO</h4>
              
              <div className="flex items-start gap-4 mb-6">
                <Phone size={20} className="text-primary mt-1" />
                <div>
                  <p className="font-bold text-coal">Teléfono / WhatsApp</p>
                  <a href="https://wa.me/59894022087" target="_blank" rel="noopener noreferrer" className="text-gray-text hover:text-primary transition-colors">094 022 087</a>
                </div>
              </div>
              
              <div className="flex items-start gap-4 mb-6">
                <Clock size={20} className="text-primary mt-1" />
                <div>
                  <p className="font-bold text-coal">Horario de Atención</p>
                  <p className="text-gray-text">Lun - Sáb: 8:00 - 18:00</p>
                </div>
              </div>

              <div className="flex items-start gap-4 mb-6">
                <MapPin size={20} className="text-primary mt-1" />
                <div>
                  <p className="font-bold text-coal">Ubicación</p>
                  <p className="text-gray-text">Montevideo, Uruguay</p>
                </div>
              </div>
            </div>

            <div className="h-[250px] bg-concrete border border-border">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d209577.19569535157!2d-56.37011479453126!3d-34.82861705!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x959f80ffc63bf7d3%3A0x6b321b2e355b4c99!2sMontevideo%2C%20Uruguay!5e0!3m2!1ses-419!2suy!4v1700000000000!5m2!1ses-419!2suy"
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación"
                className="w-full h-full border-none grayscale opacity-80"
              ></iframe>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
