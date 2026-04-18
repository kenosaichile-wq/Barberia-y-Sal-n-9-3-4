/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Scissors, 
  User, 
  MapPin, 
  Phone, 
  Clock, 
  ArrowRight, 
  Menu,
  X,
  Sparkles,
  UserRound,
  Quote
} from "lucide-react";
import React, { useState } from "react";

const IMAGES = {
  logo: "https://lh3.googleusercontent.com/aida/ADBb0uh3lkB6slLLvzFbMGpXn5UMa9kTf2jsBEZjfeJfr5TasKUBjgSdQMAB697YeiVyJK7i8bgngtlgfUgLOMXkrcrkPNCWFy4q-KIlYNzF9gOPqHi_rU4rNmwi6sPuYq_zBWyKuST96qaJ5EyO3N4z886VS2GpqFm8u9iYPwSJ1cOnPakskxifFz8eGgw_1q6jweTY7NIV_-G5Z_1OXJWjF6ErP55BoxVFUIeXAK85cksZ8PDnQC0CCLnug9p6w8HMs0TqSqQVmJRds1Q",
  hero: "https://lh3.googleusercontent.com/aida/ADBb0uiUG620GHHKCfxJywwF76lDe7EcKTUmydopGHiPVIi0tv68U-VjNt6yu__nXzGHz557sh3TvltTVpAtv3pWXX_3hOzDtnldhyNUK2YRf5AAT1VHW1dF0s30is9nacrBsqOHf1hrTEMziB0-mD074-ieKdteW7IHI5_K9RYfybM2m1C1D_6shr8fRtcjiAaILfMq8VgMhWXGFSq_qVBHXQ5ORm-xsyIf7CGLd2zID5P-IP9wn95DzJq8VGic8wAZkU2Mb84JdQzTjok=s4000",
  about: "https://lh3.googleusercontent.com/aida/ADBb0ugnbkyC0CZATN84RUXUzBHIFhdZlqwRK4aIILg2r5q9gjJyBQqu9zmEhAXhClwemqYbP7Jk8vmQNKoUdu84vVIL1lByS-BVRQGQsYTrHiJHNvfHtO6ZUaJ1Y1-CmV7zA_9--jDPagzWVVon9aOpVJ8UbuwH_bZGeNWnlhAdYw1rwroILw3o-qrxpeONL6vMbmkmMi9BzWzqkNpUh_d4aaOH97JwdO65A4QKDAfNIWY0EUQPjxrIFeS7yeAz3wftjwDWrqhqc88ibUk",
  map: "https://lh3.googleusercontent.com/aida/ADBb0uidSVpIgGHbh16J_j-ojuG1vwt7Mu2GeG7pDMNmUgGUvI1DdgEsOXLBk06BlU-iT5zyP2_gVc-fxn6BNW6HjmbgQH36vKnlL-5HGcFQhsLX7p7N04PaLjItCuVUobk2BQRYGmvwfLUt5xhz0LHPOrmOC90hKOd7AojB9Ax5Tu0wQUq63K6EIEilfSUy7JdxNIzDB_eIrCNmXY38o_ujtZwjEDve6HXRY7MJPja8d5WwXzX91yhBhsiBFagXAQo2Ot6IRQxxsJzwtO0"
};

const SectionHeading = ({ children, title }: { children?: React.ReactNode, title: string }) => (
  <div className="mb-12">
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="font-display text-4xl md:text-5xl font-bold text-primary mb-4"
    >
      {title}
    </motion.h2>
    {children}
  </div>
);

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen bg-background text-zinc-300">
      {/* Navigation */}
      <header className="fixed top-0 w-full z-50 bg-[#131313]/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <img 
              src={IMAGES.logo} 
              alt="Logo" 
              className="h-10 w-10 rounded-full object-cover border border-primary/20"
              referrerPolicy="no-referrer"
            />
            <span className="font-display text-xl font-bold text-primary tracking-tight hidden sm:block">
              Barbería y Salón 9 3/4
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            {['Servicios', 'Nosotros', 'Equipo', 'Contacto'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                className="text-sm font-bold uppercase tracking-widest text-zinc-400 hover:text-primary transition-colors"
              >
                {item}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <button className="hidden sm:block bg-primary text-on-primary text-xs font-black uppercase tracking-widest px-6 py-2.5 rounded hover:bg-white transition-all transform hover:scale-105 active:scale-95">
              Reservar Hora
            </button>
            <button 
              className="md:hidden text-zinc-300"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-surface border-b border-white/5 p-6 flex flex-col gap-4"
          >
            {['Servicios', 'Nosotros', 'Equipo', 'Contacto'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                onClick={() => setIsMenuOpen(false)}
                className="text-lg font-bold uppercase tracking-widest text-zinc-400 hover:text-primary transition-colors"
              >
                {item}
              </a>
            ))}
            <button className="w-full bg-primary text-on-primary text-sm font-black uppercase tracking-widest py-4 rounded">
              Reservar Hora
            </button>
          </motion.div>
        )}
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative h-screen flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/40 to-background z-10" />
            <motion.img 
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              transition={{ duration: 20, repeat: Infinity, repeatType: "reverse" }}
              src={IMAGES.hero} 
              alt="Barber Shop Interior" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="relative z-20 text-center px-6 max-w-4xl">
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="font-display text-6xl md:text-8xl font-bold text-white mb-6 leading-[0.9] tracking-tight"
            >
              Barbería y <br />
              <span className="text-primary italic">Salón 9 3/4</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl md:text-2xl text-zinc-400 font-medium mb-10 max-w-2xl mx-auto"
            >
              Donde cada corte cuenta. Una experiencia de barbería premium diseñada para el hombre moderno.
            </motion.p>
            <motion.button 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-primary text-on-primary font-bold uppercase tracking-widest px-10 py-5 rounded-lg text-lg flex items-center gap-3 mx-auto transition-all shadow-[0_0_20px_rgba(233,195,73,0.3)]"
            >
              Reserva tu hora
              <ArrowRight size={24} />
            </motion.button>
          </div>
        </section>

        {/* About Section */}
        <section id="nosotros" className="py-24 px-6 md:py-32 bg-[#0e0e0e]">
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 md:items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-2 md:order-1"
            >
              <SectionHeading title="El Arte del Cuidado Masculino" />
              <div className="space-y-6 text-lg text-zinc-400 leading-relaxed">
                <p>
                  En Barbería y Salón 9 3/4, no solo ofrecemos cortes de cabello, brindamos una experiencia completa. Nuestro ambiente está diseñado para ser un refugio exclusivo donde la atención personalizada es primordial.
                </p>
                <p>
                  Nuestros barberos expertos dominan las técnicas clásicas y las tendencias contemporáneas, asegurando que cada cliente salga sintiéndose renovado y con un estilo impecable.
                </p>
              </div>
              <button className="mt-10 border border-white/20 text-primary font-bold uppercase tracking-widest text-sm px-8 py-4 rounded-lg hover:bg-primary hover:text-on-primary transition-all">
                Conoce nuestra historia
              </button>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="order-1 md:order-2"
            >
              <div className="relative group">
                <div className="absolute inset-0 bg-accent/20 rounded-2xl transition-transform group-hover:translate-x-4 group-hover:translate-y-4 -z-10" />
                <img 
                  src={IMAGES.about} 
                  alt="Barber working" 
                  className="rounded-2xl shadow-2xl w-full h-[600px] object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Services Section */}
        <section id="servicios" className="py-24 px-6 md:py-32">
          <div className="max-w-7xl mx-auto">
            <div className="text-center">
              <SectionHeading title="Nuestros Servicios">
                <p className="text-zinc-400 text-lg max-w-2xl mx-auto">Técnica impecable y productos de primera calidad para un resultado excepcional.</p>
              </SectionHeading>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: <Scissors size={40} />, title: "Corte Clásico", desc: "Técnicas tradicionales para un look atemporal y elegante." },
                { icon: <UserRound size={40} />, title: "Fade / Degradado", desc: "Transiciones perfectas y pulidas para un estilo moderno." },
                { icon: <User size={40} />, title: "Arreglo de Barba", desc: "Perfilado, recorte y cuidado con toallas calientes." },
                { icon: <Sparkles size={40} />, title: "Tratamientos", desc: "Cuidado capilar y facial con productos premium." },
              ].map((service, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-10 bg-surface rounded-2xl border border-white/5 hover:border-primary/30 transition-all hover:-translate-y-2 group"
                >
                  <div className="text-primary mb-6 group-hover:scale-110 transition-transform duration-500">
                    {service.icon}
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white mb-4 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-zinc-500 leading-relaxed">
                    {service.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-24 px-6 bg-[#0a0a0a]">
          <div className="max-w-7xl mx-auto">
            <SectionHeading title="La Voz de Nuestros Clientes" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { quote: "El profesional entendió bien lo que necesitaba y el resultado fue excelente. Muy buen ambiente.", author: "Eduardo A." },
                { quote: "Mi hijo con condición TEA fue tratado con mucha paciencia. El corte quedó espectacular. Volveremos sin duda.", author: "Daniela M." },
                { quote: "Great fade and scissor cut. Attention to detail is amazing. Best spot in the area.", author: "Stelios S." }
              ].map((t, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="p-8 bg-surface rounded-2xl relative border border-white/5"
                >
                  <Quote className="text-accent/20 absolute top-6 right-6" size={48} />
                  <p className="text-zinc-400 italic mb-8 relative z-10 text-lg">"{t.quote}"</p>
                  <div>
                    <h4 className="font-bold text-primary">— {t.author}</h4>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact/Map Section */}
        <section id="contacto" className="py-24 px-6 md:py-32">
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <SectionHeading title="Encuéntranos" />
              <div className="space-y-10">
                <div className="flex gap-6">
                  <div className="h-14 w-14 rounded-full bg-accent/20 flex items-center justify-center text-primary shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">Dirección</h3>
                    <p className="text-zinc-400 text-lg">Gran Av. José Miguel Carrera 5350,<br />local B, San Miguel.</p>
                  </div>
                </div>
                
                <div className="flex gap-6">
                  <div className="h-14 w-14 rounded-full bg-accent/20 flex items-center justify-center text-primary shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">Teléfono / WhatsApp</h3>
                    <p className="text-zinc-400 text-lg">+56 9 4232 3756</p>
                  </div>
                </div>
                
                <div className="flex gap-6">
                  <div className="h-14 w-14 rounded-full bg-accent/20 flex items-center justify-center text-primary shrink-0">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">Horario</h3>
                    <p className="text-zinc-400 text-lg">Abierto hasta las 20:00 hrs.</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-surface rounded-3xl overflow-hidden h-[500px] border border-white/5 relative shadow-inner"
            >
              <img 
                src={IMAGES.map} 
                alt="Mapa San Miguel" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#050505] pt-20 pb-10 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <img 
            src={IMAGES.logo} 
            alt="Logo Footer" 
            className="h-20 w-20 rounded-full mb-8"
            referrerPolicy="no-referrer"
          />
          <h2 className="font-display text-2xl font-bold text-primary mb-12">
            Barbería y Salón 9 3/4
          </h2>

          <div className="flex flex-wrap justify-center gap-x-12 gap-y-6 mb-16">
            {['Servicios', 'Nosotros', 'Equipo', 'Contacto'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                className="text-xs font-black uppercase tracking-[0.2em] text-zinc-500 hover:text-accent transition-colors"
              >
                {item}
              </a>
            ))}
          </div>

          <p className="text-zinc-600 text-[10px] uppercase tracking-widest">
            © 2024 Barbería y Salón 9 3/4. The Digital Speakeasy.
          </p>
        </div>
      </footer>
    </div>
  );
}
