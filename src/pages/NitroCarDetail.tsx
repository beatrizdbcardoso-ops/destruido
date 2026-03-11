import React from 'react';
import { Gauge, Timer, Bolt, Settings, Share, Globe, Shield, CircleDot, ArrowLeft, Heart, CheckCircle, Circle } from 'lucide-react';
import { motion } from 'motion/react';

const NitroCarDetail = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-[#101422] min-h-screen text-slate-100 font-sans pb-24"
    >
      <header className="relative w-full overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#101422] z-10"></div>
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5 }}
          className="relative h-[60vh] w-full bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1542281286-9e0a16bb7366?q=80&w=2070&auto=format&fit=crop')" }}
        >
          <div className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between p-6">
            <button className="bg-[#101422]/60 backdrop-blur-md p-2 rounded-lg border border-[#0d46f2]/30 text-slate-100">
              <ArrowLeft className="size-5" />
            </button>
            <button className="bg-[#101422]/60 backdrop-blur-md p-2 rounded-lg border border-[#0d46f2]/30 text-slate-100">
              <Heart className="size-5" />
            </button>
          </div>
          <div className="absolute bottom-0 left-0 right-0 z-20 p-6">
            <motion.div 
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="inline-block bg-[#0d46f2] px-3 py-1 mb-2 font-black italic text-xs tracking-widest text-white"
            >
              TUNER SERIES // 001
            </motion.div>
            <motion.h1 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="text-4xl md:text-6xl font-black italic tracking-tighter text-white uppercase leading-none"
            >
              The Night Stalker <span className="block text-[#0d46f2] drop-shadow-[0_0_10px_rgba(13,70,242,0.8)]">Nissan GT-R</span>
            </motion.h1>
          </div>
        </motion.div>
      </header>

      <main className="max-w-7xl mx-auto px-6 -mt-8 relative z-30 space-y-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: Gauge, label: 'Top Speed', value: '205', unit: 'MPH' },
            { icon: Timer, label: '0-60 MPH', value: '2.8', unit: 'SEC' },
            { icon: Bolt, label: 'Power', value: '850', unit: 'HP' },
            { icon: Settings, label: 'Torque', value: '720', unit: 'LB-FT' },
          ].map((stat, i) => (
            <motion.div 
              key={i} 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.8 + i * 0.1 }}
              className="bg-[#101422] border-l-4 border-[#0d46f2] p-4 rounded-lg shadow-[0_0_15px_rgba(13,70,242,0.4)]"
            >
              <div className="flex items-center gap-2 mb-1">
                <stat.icon className="text-[#0d46f2] size-4" />
                <p className="text-[10px] font-bold tracking-widest uppercase text-slate-400">{stat.label}</p>
              </div>
              <p className="text-2xl font-black italic text-white">{stat.value} <span className="text-xs font-normal not-italic text-slate-400">{stat.unit}</span></p>
            </motion.div>
          ))}
        </div>

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div 
            initial={{ x: -30, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h3 className="text-xl font-black italic tracking-tight flex items-center gap-2">
              <span className="w-2 h-6 bg-[#0d46f2]"></span>
              PERFORMANCE SPECS
            </h3>
            <div className="bg-slate-900/50 border border-slate-800 rounded-xl overflow-hidden">
              {[
                { label: 'Weight', value: '3,400 LBS' },
                { label: 'Engine', value: '2.6L RB26DETT I6' },
                { label: 'Drivetrain', value: 'ATTESA E-TS AWD' },
                { label: 'Transmission', value: '6-SPEED MANUAL' },
              ].map((spec, i) => (
                <div key={i} className={`flex justify-between items-center p-4 ${i !== 3 ? 'border-b border-slate-800' : ''}`}>
                  <span className="text-slate-400 font-bold text-xs uppercase tracking-widest">{spec.label}</span>
                  <span className="text-white font-mono">{spec.value}</span>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-4 mt-6">
              <button className="bg-[#0d46f2] hover:bg-[#0d46f2]/90 text-white py-4 rounded-lg font-black italic tracking-widest flex items-center justify-center gap-2 transition-all">
                <CircleDot className="size-5" />
                TEST DRIVE
              </button>
              <button className="bg-slate-800 hover:bg-slate-700 text-white py-4 rounded-lg font-black italic tracking-widest border border-slate-700 flex items-center justify-center gap-2 transition-all">
                <Share className="size-5" />
                SHARE SPECS
              </button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ x: 30, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h3 className="text-xl font-black italic tracking-tight flex items-center gap-2">
              <span className="w-2 h-6 bg-[#0d46f2]"></span>
              MODIFICATIONS
            </h3>
            <div className="grid grid-cols-1 gap-2">
              {[
                { label: 'TWIN TURBO STAGE 3 KIT', value: '+240HP', active: true },
                { label: 'CARBON FIBER AERO PACK', value: '-45KG', active: true },
                { label: 'NOS NITROUS SYSTEM', value: '2X 10LB', active: true },
                { label: 'UNDERGLOW NEON KIT', value: 'LOCKED', active: false },
              ].map((mod, i) => (
                <div key={i} className={`flex items-center justify-between p-4 rounded-lg border ${mod.active ? 'bg-[#0d46f2]/10 border-[#0d46f2]/20' : 'bg-slate-800/30 border-slate-700'}`}>
                  <div className="flex items-center gap-3">
                    {mod.active ? <CheckCircle className="text-[#0d46f2] size-5" /> : <Circle className="text-slate-500 size-5" />}
                    <span className={`font-bold text-sm tracking-wide ${mod.active ? '' : 'text-slate-500'}`}>{mod.label}</span>
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-1 rounded ${mod.active ? 'text-[#0d46f2] bg-[#0d46f2]/20' : 'text-slate-500 bg-slate-700/50'}`}>{mod.value}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </section>
      </main>

      <footer className="bg-slate-900 border-t border-slate-800 p-8 text-center mt-12">
        <div className="flex justify-center gap-6 mb-4">
          <Globe className="text-slate-500 cursor-pointer hover:text-[#0d46f2]" />
          <Share className="text-slate-500 cursor-pointer hover:text-[#0d46f2]" />
          <Shield className="text-slate-500 cursor-pointer hover:text-[#0d46f2]" />
        </div>
        <p className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">© 2024 Tuner X Collective - No Limits</p>
      </footer>
    </motion.div>
  );
};

export default NitroCarDetail;
