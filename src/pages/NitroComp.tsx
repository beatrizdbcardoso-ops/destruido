import React from 'react';
import { Search, User, Gauge, Timer, Bolt, Settings, ArrowLeftRight } from 'lucide-react';
import { motion } from 'motion/react';

const NitroComp = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-[#0a0c14] min-h-screen text-slate-100 font-sans pb-32"
    >
      <nav className="sticky top-0 z-50 border-b border-[#0d46f2]/20 bg-[#0a0c14]/80 backdrop-blur-md px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Gauge className="text-[#0d46f2] size-8" />
          <span className="text-xl font-extrabold tracking-tighter italic">NITRO<span className="text-[#0d46f2]">COMP</span></span>
        </div>
        <div className="hidden md:flex gap-8 text-sm font-bold uppercase tracking-widest">
          <a className="text-[#0d46f2] border-b-2 border-[#0d46f2]" href="#">Battle</a>
          <a className="hover:text-[#0d46f2] transition-colors" href="#">Showroom</a>
          <a className="hover:text-[#0d46f2] transition-colors" href="#">Garage</a>
          <a className="hover:text-[#0d46f2] transition-colors" href="#">Underground</a>
        </div>
        <div className="flex items-center gap-4">
          <Search className="size-6 hover:text-[#0d46f2] cursor-pointer transition-colors" />
          <User className="size-6 hover:text-[#0d46f2] cursor-pointer transition-colors" />
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <motion.div 
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="relative w-full h-[400px] mb-12 flex items-center justify-center overflow-hidden rounded-xl bg-[#1a1d29]"
        >
          <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'linear-gradient(45deg, #111 25%, transparent 25%), linear-gradient(-45deg, #111 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #111 75%), linear-gradient(-45deg, transparent 75%, #111 75%)', backgroundSize: '4px 4px' }}></div>
          
          <motion.div 
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="absolute left-0 top-0 w-1/2 h-full overflow-hidden border-r border-[#0d46f2]/50" 
            style={{ clipPath: 'polygon(0 0, 100% 0, 85% 100%, 0% 100%)' }}
          >
            <img className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" src="https://images.unsplash.com/photo-1580273916550-e323be2ae537?q=80&w=1964&auto=format&fit=crop" alt="Skyline" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0a0c14]/80 to-transparent"></div>
          </motion.div>
          
          <motion.div 
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="absolute right-0 top-0 w-1/2 h-full overflow-hidden border-l border-[#00f2ff]/50" 
            style={{ clipPath: 'polygon(15% 0, 100% 0, 100% 100%, 0% 100%)' }}
          >
            <img className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" src="https://images.unsplash.com/photo-1612544448445-b8232cff3b6c?q=80&w=1974&auto=format&fit=crop" alt="Challenger" />
            <div className="absolute inset-0 bg-gradient-to-l from-[#0a0c14]/80 to-transparent"></div>
          </motion.div>

          <motion.div 
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 12 }}
            transition={{ type: 'spring', delay: 1, stiffness: 200 }}
            className="relative z-10 flex flex-col items-center"
          >
            <div className="bg-[#0d46f2] text-white p-6 rounded-full shadow-[0_0_30px_rgba(13,70,242,0.6)] border border-[#00f2ff]/30">
              <span className="text-5xl font-black italic tracking-tighter">VS</span>
            </div>
          </motion.div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="space-y-4"
          >
            <label className="text-xs font-bold uppercase tracking-widest text-[#0d46f2]">Contender 01</label>
            <select className="w-full bg-[#1a1d29] border border-[#0d46f2]/30 text-white rounded-lg p-4 focus:ring-[#0d46f2] focus:border-[#0d46f2] appearance-none font-bold italic">
              <option>2024 SKYLINE GT-R (R34) MOD</option>
              <option>2023 SUPRA MKV PERFORMANCE</option>
            </select>
          </motion.div>
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.4 }}
            className="space-y-4"
          >
            <label className="text-xs font-bold uppercase tracking-widest text-[#00f2ff]">Contender 02</label>
            <select className="w-full bg-[#1a1d29] border border-[#00f2ff]/30 text-white rounded-lg p-4 focus:ring-[#00f2ff] focus:border-[#00f2ff] appearance-none font-bold italic">
              <option>2024 CHALLENGER SRT DEMON</option>
              <option>2023 MUSTANG DARK HORSE</option>
            </select>
          </motion.div>
        </div>

        <section className="mb-16">
          <motion.h3 
            initial={{ x: -20, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="text-2xl font-black uppercase tracking-tighter italic mb-8 border-l-4 border-[#0d46f2] pl-4"
          >
            Performance Matrix
          </motion.h3>
          <div className="grid grid-cols-1 gap-4">
            {[
              { label: 'Top Speed', v1: '205', v2: '211', unit: 'MPH' },
              { label: '0-60 MPH', v1: '3.2', v2: '2.8', unit: 'SEC' },
              { label: 'Horsepower', v1: '640', v2: '840', unit: 'HP' },
              { label: 'Torque', v1: '590', v2: '770', unit: 'LB-FT' },
            ].map((stat, i) => (
              <motion.div 
                key={i} 
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="grid grid-cols-3 items-center bg-[#1a1d29]/50 p-6 rounded-xl border border-[#0d46f2]/10 hover:border-[#0d46f2]/40 transition-all"
              >
                <div className="text-center">
                  <p className="text-3xl font-black italic text-[#0d46f2]">{stat.v1} <span className="text-xs uppercase font-bold text-slate-400">{stat.unit}</span></p>
                </div>
                <div className="text-center uppercase text-xs font-bold tracking-[0.3em] text-slate-500">{stat.label}</div>
                <div className="text-center">
                  <p className="text-3xl font-black italic text-[#00f2ff]">{stat.v2} <span className="text-xs uppercase font-bold text-slate-400">{stat.unit}</span></p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="flex justify-center mb-12"
        >
          <button className="bg-[#0d46f2] hover:bg-[#0d46f2]/90 text-white px-12 py-4 rounded-lg font-black italic tracking-widest text-xl uppercase skew-x-[-10deg] shadow-[0_10px_30px_rgba(13,70,242,0.4)] transition-transform active:scale-95">
            Lock In The Race
          </button>
        </motion.div>
      </main>
    </motion.div>
  );
};

export default NitroComp;
