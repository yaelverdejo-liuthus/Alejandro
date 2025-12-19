import React, { useState, useEffect } from 'react';
import { Menu, X, Code, Palette, Zap, Mail, Github, Linkedin, ChevronRight, Terminal } from 'lucide-react';

/* --- UTILIDADES & HOOKS ---
  Simulación de animaciones simples al hacer scroll
*/
const useScrollReveal = () => {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = React.useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => setIsVisible(entry.isIntersecting));
    });
    const currentRef = domRef.current;
    if (currentRef) observer.observe(currentRef);
    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, []);

  return [domRef, isVisible];
};

const FadeInSection = ({ children, delay = "0" }) => {
  const [ref, isVisible] = useScrollReveal();
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-1000 ease-out transform ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      {children}
    </div>
  );
};

/* --- COMPONENTES UI --- */

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Inicio', href: '#home' },
    { name: 'Sobre mí', href: '#about' },
    { name: 'Servicios', href: '#services' },
    { name: 'Contacto', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <a href="#" className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
          Dev<span className="text-gray-800">Alejandro</span>.
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="text-gray-600 hover:text-indigo-600 font-medium transition-colors">
              {link.name}
            </a>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-gray-600 focus:outline-none">
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg py-4 px-4 flex flex-col space-y-4 animate-fade-in-down">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={() => setIsOpen(false)}
              className="text-gray-600 hover:text-indigo-600 font-medium text-lg border-b border-gray-100 pb-2"
            >
              {link.name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center bg-gray-50 overflow-hidden">
      {/* Background Decorative Blobs */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-indigo-50 rounded-bl-[10rem] opacity-60 pointer-events-none"></div>
      <div className="absolute bottom-20 left-20 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <FadeInSection>
          <span className="inline-block px-4 py-2 rounded-full bg-indigo-100 text-indigo-700 font-semibold text-sm mb-6">
            Disponible para proyectos freelance
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 tracking-tight mb-6">
            Transformando ideas en <br />
            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Realidad Digital
            </span>
          </h1>
          <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto mb-10">
            Diseño interfaces limpias y escribo código eficiente. Especializado en crear experiencias web rápidas y responsivas.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="#services" className="px-8 py-4 bg-indigo-600 text-white rounded-lg font-bold hover:bg-indigo-700 transition-all shadow-lg hover:shadow-indigo-500/30 flex items-center justify-center gap-2">
              Ver Servicios <ChevronRight size={20} />
            </a>
            <a href="#contact" className="px-8 py-4 bg-white text-gray-800 border border-gray-200 rounded-lg font-bold hover:border-gray-400 hover:bg-gray-50 transition-all">
              Contactar
            </a>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInSection>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute inset-0 bg-indigo-600 rounded-2xl transform rotate-3 opacity-10"></div>
              <div className="relative bg-gray-100 rounded-2xl p-8 h-96 flex items-center justify-center border border-gray-200 shadow-sm overflow-hidden">
                <div className="text-center">
                   <div className="w-32 h-32 bg-indigo-500 rounded-full mx-auto mb-6 flex items-center justify-center text-white">
                      <Terminal size={48} />
                   </div>
                   <h3 className="font-bold text-gray-400 uppercase tracking-widest text-sm">Perfil del Desarrollador</h3>
                </div>
              </div>
            </div>
            
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Hola, soy Alejandro M.
              </h2>
              <h3 className="text-xl text-indigo-600 font-semibold mb-6">
                Desarrollador Web Full Stack & Diseñador UI
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Tengo más de 5 años de experiencia construyendo aplicaciones web. Mi enfoque se centra en la simplicidad, la eficiencia y la accesibilidad. Me apasiona resolver problemas complejos con código limpio y crear interfaces que los usuarios disfruten usar.
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Cuando no estoy programando, me encontrarás explorando nuevas tecnologías, contribuyendo a proyectos open source o disfrutando de un buen café mientras leo sobre diseño minimalista.
              </p>
              
              <div className="flex gap-4">
                <SocialIcon icon={<Github size={20} />} href="#" />
                <SocialIcon icon={<Linkedin size={20} />} href="#" />
                <SocialIcon icon={<Mail size={20} />} href="#contact" />
              </div>
            </div>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
};

const SocialIcon = ({ icon, href }) => (
  <a href={href} className="p-3 bg-gray-50 text-gray-600 rounded-full hover:bg-indigo-600 hover:text-white transition-all duration-300">
    {icon}
  </a>
);

const Services = () => {
  const services = [
    {
      icon: <Palette size={32} />,
      title: "Diseño UI/UX",
      description: "Interfaces modernas e intuitivas centradas en la experiencia del usuario. Diseño sistemas visuales coherentes y atractivos."
    },
    {
      icon: <Code size={32} />,
      title: "Desarrollo Frontend",
      description: "Implementación pixel-perfect utilizando React y Tailwind. Sitios rápidos, accesibles y optimizados para SEO."
    },
    {
      icon: <Zap size={32} />,
      title: "Optimización Web",
      description: "Auditoría y mejora del rendimiento web. Core Web Vitals, tiempos de carga reducidos y mejores prácticas de código."
    }
  ];

  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-indigo-600 font-semibold tracking-wider uppercase text-sm">Lo que hago</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Mis Servicios</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <FadeInSection key={index} delay={index * 200}>
              <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group cursor-default">
                <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulación de envío
    const btn = e.target.querySelector('button');
    const originalText = btn.innerText;
    btn.innerText = '¡Enviado!';
    btn.classList.add('bg-green-600');
    setTimeout(() => {
        btn.innerText = originalText;
        btn.classList.remove('bg-green-600');
        e.target.reset();
    }, 2000);
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInSection>
          <div className="bg-indigo-900 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row">
            
            {/* Info Side */}
            <div className="md:w-5/12 p-10 md:p-12 text-white bg-indigo-800 relative overflow-hidden">
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-indigo-600 rounded-full opacity-50 blur-2xl"></div>
              <h3 className="text-2xl font-bold mb-6">Hablemos de tu proyecto</h3>
              <p className="text-indigo-200 mb-8 leading-relaxed">
                ¿Tienes una idea en mente? Estoy listo para ayudarte a llevarla al siguiente nivel. Escríbeme y responderé en breve.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-indigo-700 rounded-lg flex items-center justify-center">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-indigo-300 uppercase">Email</p>
                    <p className="font-medium">contacto@ejemplofalso.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-indigo-700 rounded-lg flex items-center justify-center">
                    <Github size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-indigo-300 uppercase">Github</p>
                    <p className="font-medium">/alejandro-dev</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Form Side */}
            <div className="md:w-7/12 p-10 md:p-12 bg-white">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Nombre</label>
                    <input type="text" required className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 outline-none transition-all" placeholder="Tu nombre" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                    <input type="email" required className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 outline-none transition-all" placeholder="tucorreo@ejemplo.com" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Mensaje</label>
                  <textarea required rows="4" className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 outline-none transition-all resize-none" placeholder="Cuéntame sobre tu proyecto..."></textarea>
                </div>
                <button type="submit" className="w-full py-4 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 transition-colors shadow-lg hover:shadow-indigo-500/30">
                  Enviar Mensaje
                </button>
              </form>
            </div>

          </div>
        </FadeInSection>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="bg-gray-50 border-t border-gray-200 py-12">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
      <div className="text-2xl font-bold text-gray-900">
        Dev<span className="text-indigo-600">Alejandro</span>.
      </div>
      <p className="text-gray-500 text-sm">
        © {new Date().getFullYear()} Alejandro M. Todos los derechos reservados.
      </p>
      <div className="flex space-x-6">
        <a href="#" className="text-gray-400 hover:text-indigo-600 transition-colors">Privacy</a>
        <a href="#" className="text-gray-400 hover:text-indigo-600 transition-colors">Terms</a>
      </div>
    </div>
  </footer>
);

/* --- MAIN APP --- */

export default function App() {
  return (
    <div className="font-sans text-gray-900 bg-white selection:bg-indigo-100 selection:text-indigo-700">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}