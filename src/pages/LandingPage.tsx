import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Bitcoin, Bolt, LayoutGrid, Gauge, ArrowRight, LogIn } from 'lucide-react';
import { motion } from 'motion/react';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#050505] text-white overflow-hidden selection:bg-[#7213aa] selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-8 py-8 flex justify-end">
        <button 
          onClick={() => navigate('/auth')}
          className="flex items-center gap-2 px-6 py-2.5 bg-white/5 backdrop-blur-md border border-white/10 rounded-full hover:bg-white/10 transition-all text-xs font-black uppercase tracking-widest group"
        >
          <LogIn className="size-4 group-hover:text-[#7213aa] transition-colors" />
          Login
        </button>
      </nav>

      {/* Background Accents */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-[20%] -left-[10%] size-[600px] bg-[#7213aa]/10 rounded-full blur-[120px]"></div>
        <div className="absolute -bottom-[20%] -right-[10%] size-[600px] bg-[#0d46f2]/10 rounded-full blur-[120px]"></div>
      </div>

      <main className="relative z-10 max-w-7xl mx-auto px-6 py-20 min-h-screen flex flex-col">
        <div className="flex-1 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-12"
          >
            <span className="text-xs font-bold uppercase tracking-[0.5em] text-slate-500 mb-4 block">
              Multi-Experience Platform v2.0
            </span>
            <h1 className="text-[12vw] md:text-[10vw] font-black italic tracking-tighter uppercase leading-[0.85] mb-6">
              CHOOSE YOUR<br />
              <span className="text-transparent stroke-white stroke-1" style={{ WebkitTextStroke: '1px white' }}>ULTIMATE</span><br />
              <span className="text-[#7213aa] group-hover:text-[#0d46f2] transition-colors duration-1000">REALITY</span>
            </h1>
            <p className="text-slate-400 max-w-xl text-lg md:text-xl font-medium leading-relaxed">
              Navigate between the high-stakes world of decentralized finance and the adrenaline-fueled underground racing scene.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12">
            {/* Crypto Card */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Link
                to="/crypto"
                className="group block relative overflow-hidden rounded-3xl bg-[#1b1121]/40 border border-[#7213aa]/20 p-10 transition-all hover:border-[#7213aa] hover:bg-[#1b1121]/60"
              >
                <div className="flex justify-between items-start mb-12">
                  <div className="bg-[#7213aa] p-4 rounded-2xl shadow-2xl shadow-[#7213aa]/40 group-hover:scale-110 transition-transform">
                    <Bitcoin className="size-8 text-white" />
                  </div>
                  <ArrowRight className="size-8 text-slate-700 group-hover:text-[#7213aa] group-hover:translate-x-2 transition-all" />
                </div>
                <div>
                  <h2 className="text-4xl font-black italic uppercase mb-2">CryptoVision</h2>
                  <p className="text-slate-400 font-medium">Precision market analytics and institutional-grade portfolio management.</p>
                </div>
                <div className="mt-8 flex items-center gap-4">
                  <div className="h-[1px] flex-1 bg-slate-800 group-hover:bg-[#7213aa]/30 transition-colors"></div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-500 group-hover:text-[#7213aa]">Enter Terminal</span>
                </div>
              </Link>
            </motion.div>

            {/* Nitro Card */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <Link
                to="/nitro"
                className="group block relative overflow-hidden rounded-3xl bg-[#0a0c14]/40 border border-[#0d46f2]/20 p-10 transition-all hover:border-[#0d46f2] hover:bg-[#0a0c14]/60"
              >
                <div className="flex justify-between items-start mb-12">
                  <div className="bg-[#0d46f2] p-4 rounded-2xl shadow-2xl shadow-[#0d46f2]/40 group-hover:scale-110 transition-transform">
                    <Bolt className="size-8 text-white" />
                  </div>
                  <ArrowRight className="size-8 text-slate-700 group-hover:text-[#0d46f2] group-hover:translate-x-2 transition-all" />
                </div>
                <div>
                  <h2 className="text-4xl font-black italic uppercase mb-2">NitroDrive</h2>
                  <p className="text-slate-400 font-medium">Underground racing simulation, custom engineering, and drift protocols.</p>
                </div>
                <div className="mt-8 flex items-center gap-4">
                  <div className="h-[1px] flex-1 bg-slate-800 group-hover:bg-[#0d46f2]/30 transition-colors"></div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-500 group-hover:text-[#0d46f2]">Enter Garage</span>
                </div>
              </Link>
            </motion.div>
          </div>
        </div>

        <motion.footer 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-20 flex flex-col md:flex-row justify-between items-center gap-6 border-t border-white/5 pt-10"
        >
          <div className="text-slate-600 text-[10px] font-black uppercase tracking-[0.3em]">
            © 2024 MULTI-APP HUB / ALL RIGHTS RESERVED
          </div>
          <div className="flex gap-8">
            {['Twitter', 'Discord', 'Github'].map(link => (
              <a key={link} href="#" className="text-slate-500 hover:text-white text-[10px] font-black uppercase tracking-widest transition-colors">
                {link}
              </a>
            ))}
          </div>
        </motion.footer>
      </main>
    </div>
  );
};

export default LandingPage;
