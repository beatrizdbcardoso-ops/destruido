import React from 'react';
import { Bolt, Wrench, Gauge, ArrowLeft, ArrowRight, Share, Video, Mic } from 'lucide-react';
import { motion } from 'motion/react';

const NitroHome = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-[#0a0c14] min-h-screen text-slate-100 font-sans pb-20"
    >
      {/* Top Navigation */}
      <header className="fixed top-0 w-full z-50 bg-[#161b2c]/70 backdrop-blur-md border-b border-[#0d46f2]/20">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <motion.div 
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="flex items-center gap-2"
          >
            <Bolt className="text-[#0d46f2] size-8" />
            <h1 className="text-2xl font-black tracking-tighter italic">NITRO<span className="text-[#0d46f2] underline">DRIVE</span></h1>
          </motion.div>
          <nav className="hidden md:flex gap-8 text-sm font-bold uppercase tracking-widest">
            <a href="#" className="hover:text-[#0d46f2] transition-colors">Garagem</a>
            <a href="#" className="hover:text-[#0d46f2] transition-colors">Modelos</a>
            <a href="#" className="hover:text-[#0d46f2] transition-colors">Galeria</a>
            <a href="#" className="hover:text-[#0d46f2] transition-colors">Contato</a>
          </nav>
          <motion.button 
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="bg-[#0d46f2] hover:bg-[#0d46f2]/80 text-white px-6 py-2 rounded-full font-bold text-sm transition-all shadow-lg shadow-[#0d46f2]/30"
          >
            ENTRAR NA CORRIDA
          </motion.button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-start overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0c14] via-[#0a0c14]/60 to-transparent z-10"></div>
          <motion.img
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5 }}
            src="https://images.unsplash.com/photo-1603584173870-7f3ca99a4741?q=80&w=2069&auto=format&fit=crop"
            alt="High speed sports car"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-20 max-w-7xl mx-auto px-6 w-full">
          <div className="max-w-2xl space-y-6">
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-[#0d46f2]/20 border border-[#0d46f2]/50 px-3 py-1 rounded text-[#0d46f2] text-xs font-bold tracking-[0.2em] uppercase"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0d46f2] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0d46f2]"></span>
              </span>
              Live Now: Underground Circuit
            </motion.div>
            <motion.h1 
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-6xl md:text-8xl font-black italic leading-none tracking-tighter uppercase"
            >
              EXPERIMENTE A <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0d46f2] to-[#00f2ff]">VELOCIDADE</span>
            </motion.h1>
            <motion.p 
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-xl md:text-2xl text-slate-400 font-light max-w-lg border-l-4 border-[#0d46f2] pl-4"
            >
              Adrenalina, Potência e Cultura Urbana. Domine as ruas com o que há de mais avançado em performance.
            </motion.p>
            <motion.div 
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="flex flex-wrap gap-4 pt-4"
            >
              <button className="bg-[#0d46f2] text-white px-10 py-4 rounded-lg font-black uppercase italic tracking-wider hover:scale-105 transition-transform shadow-[0_0_25px_rgba(13,70,242,0.6)]">
                Explorar Garagem
              </button>
              <button className="bg-[#161b2c]/70 backdrop-blur-md border border-slate-700 px-10 py-4 rounded-lg font-black uppercase italic tracking-wider hover:bg-slate-800 transition-colors">
                Ver Vídeo
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Sobre a Garagem */}
      <section className="py-24 relative bg-[#0a0c14] z-30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <motion.div 
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              className="lg:w-1/2 space-y-8"
            >
              <h2 className="text-4xl font-black italic uppercase tracking-tight">
                <span className="text-[#0d46f2]">#01</span> SOBRE A GARAGEM
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-6 bg-[#0a0c14] border border-slate-800 rounded-xl space-y-3 hover:border-[#0d46f2]/50 transition-colors group">
                  <Wrench className="text-[#0d46f2] size-8 group-hover:scale-110 transition-transform" />
                  <h3 className="font-bold text-lg uppercase italic">Engenharia de Ponta</h3>
                  <p className="text-slate-400 text-sm">Motores customizados e calibragem de precisão para máxima resposta em pista.</p>
                </div>
                <div className="p-6 bg-[#0a0c14] border border-slate-800 rounded-xl space-y-3 hover:border-[#0d46f2]/50 transition-colors group">
                  <Gauge className="text-[#0d46f2] size-8 group-hover:scale-110 transition-transform" />
                  <h3 className="font-bold text-lg uppercase italic">Performance Extrema</h3>
                  <p className="text-slate-400 text-sm">Sistemas de Nitro G2 e aerodinâmica ativa para quebrar recordes de tempo.</p>
                </div>
              </div>
              <p className="text-slate-300 leading-relaxed text-lg">
                Nossa garagem não é apenas um lugar para consertar carros. É o epicentro da revolução automotiva urbana. Cada parafuso, cada solda e cada linha de código é otimizada para um único propósito: <span className="text-white font-bold">VENCER.</span>
              </p>
            </motion.div>
            <motion.div 
              initial={{ x: 50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              className="lg:w-1/2 relative"
            >
              <div className="absolute -inset-4 bg-[#0d46f2]/20 blur-3xl rounded-full"></div>
              <img
                src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=2070&auto=format&fit=crop"
                alt="Mechanical workshop"
                className="relative rounded-2xl border-2 border-slate-800 grayscale hover:grayscale-0 transition-all duration-700"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Nossos Modelos */}
      <section className="py-24 bg-[#0a0c14]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-12">
            <div className="space-y-2">
              <p className="text-[#0d46f2] font-bold tracking-[0.3em] uppercase text-xs">The Fleet</p>
              <h2 className="text-5xl font-black italic uppercase">Nossos Modelos</h2>
            </div>
            <div className="hidden md:flex gap-4">
              <button className="p-3 border border-slate-800 rounded-full hover:border-[#0d46f2] text-slate-400 hover:text-[#0d46f2] transition-all">
                <ArrowLeft className="size-6" />
              </button>
              <button className="p-3 bg-[#0d46f2] rounded-full text-white shadow-lg shadow-[#0d46f2]/20">
                <ArrowRight className="size-6" />
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'The Ghost', specs: 'V6 TWIN TURBO | 650HP', id: '01', desc: 'Chassi em fibra de carbono e suspensão magnética para dominar curvas fechadas.', img: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=2070&auto=format&fit=crop' },
              { name: 'Night Stalker', specs: 'V8 SUPERCHARGED | 820HP', id: '02', desc: 'Pura força bruta. O predador das retas com sistema de escape em titânio.', img: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?q=80&w=2070&auto=format&fit=crop' },
              { name: 'Urban Samurai', specs: 'ROTARY RE-DEFINED | 450HP', id: '03', desc: 'Agilidade incomparável. Perfeito para o drift urbano e perseguições intensas.', img: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?q=80&w=2070&auto=format&fit=crop' },
            ].map((car, i) => (
              <motion.div 
                key={i} 
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative overflow-hidden rounded-xl bg-[#161b2c] border border-slate-800 transition-all hover:-translate-y-2 hover:border-[#0d46f2]"
              >
                <div className="h-64 overflow-hidden">
                  <img src={car.img} alt={car.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-2xl font-black italic uppercase">{car.name}</h3>
                      <p className="text-[#0d46f2] text-xs font-bold">{car.specs}</p>
                    </div>
                    <span className="text-slate-600 font-black text-4xl">{car.id}</span>
                  </div>
                  <p className="text-slate-400 text-sm">{car.desc}</p>
                  <button className="w-full py-3 bg-slate-800 group-hover:bg-[#0d46f2] text-white font-bold uppercase transition-colors rounded-lg">Ficha Técnica</button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-[#0a0c14] border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <Bolt className="text-[#0d46f2] size-8" />
            <span className="text-xl font-black tracking-tighter italic">NITRODRIVE</span>
          </div>
          <div className="flex gap-6">
            <Share className="text-slate-500 hover:text-white cursor-pointer" />
            <Video className="text-slate-500 hover:text-white cursor-pointer" />
            <Mic className="text-slate-500 hover:text-white cursor-pointer" />
          </div>
          <p className="text-slate-600 text-sm">© 2024 NITRODRIVE Performance Lab. All rights reserved.</p>
        </div>
      </footer>
    </motion.div>
  );
};

export default NitroHome;
