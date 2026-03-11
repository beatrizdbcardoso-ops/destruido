import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Clock, MapPin, User, Verified, Flag, ArrowLeft, Settings, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

const NitroBooking = () => {
  const navigate = useNavigate();
  const [selectedDate, setSelectedDate] = useState(5);
  const [selectedTime, setSelectedTime] = useState('21:30');
  const [pilotName, setPilotName] = useState('');

  const days = [
    { day: 29, current: false },
    { day: 30, current: false },
    { day: 1, current: true },
    { day: 2, current: true },
    { day: 3, current: true },
    { day: 4, current: true },
    { day: 5, current: true },
    { day: 6, current: true },
    { day: 7, current: true },
    { day: 8, current: true },
    { day: 9, current: true },
    { day: 10, current: true },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="bg-[#1b1121] min-h-screen text-slate-100 font-sans pb-12"
    >
      <header className="flex items-center bg-black/20 backdrop-blur-md p-4 pb-2 justify-between border-b border-[#7213aa]/20 sticky top-0 z-50">
        <button 
          onClick={() => navigate(-1)}
          className="text-[#7213aa] flex size-12 shrink-0 items-center justify-center cursor-pointer hover:text-[#00d4ff] transition-colors"
        >
          <ArrowLeft className="size-6" />
        </button>
        <h2 className="text-white text-xl font-extrabold italic tracking-tighter flex-1 text-center">NITRO<span className="text-[#7213aa]">DRIVE</span></h2>
        <div className="size-12 flex items-center justify-center">
          <Settings className="text-[#00d4ff] size-6" />
        </div>
      </header>

      <div className="px-4 py-4">
        <div className="relative overflow-hidden rounded-xl min-h-[240px] border border-[#7213aa]/30 group">
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
            style={{ backgroundImage: "linear-gradient(to top, rgba(27, 17, 33, 1) 10%, rgba(27, 17, 33, 0.2) 100%), url('https://images.unsplash.com/photo-1580273916550-e323be2ae537?q=80&w=1964&auto=format&fit=crop')" }}
          ></div>
          <div className="relative h-full flex flex-col justify-end p-6 bg-gradient-to-t from-[#1b1121] via-transparent to-transparent">
            <div className="inline-block px-2 py-1 bg-[#00d4ff] text-[#1b1121] text-[10px] font-black uppercase tracking-widest rounded-sm mb-2 w-max">Now Available</div>
            <h1 className="text-white tracking-tighter text-3xl font-black italic leading-none">SCHEDULE YOUR<br/>HIGH-SPEED EXPERIENCE</h1>
            <p className="text-slate-300 text-sm mt-2 font-medium">Model: Skyline GT-R R34 V-Spec II</p>
          </div>
        </div>
      </div>

      <main className="flex flex-col gap-8">
        <section className="px-4">
          <div className="flex items-center gap-2 mb-4">
            <Calendar className="text-[#7213aa] size-5" />
            <h3 className="text-white text-lg font-bold italic tracking-tight uppercase">Select Your Date</h3>
          </div>
          <div className="bg-slate-900/40 rounded-xl border border-[#7213aa]/20 p-4 shadow-[0_0_10px_rgba(114,19,170,0.5)]">
            <div className="flex flex-col gap-0.5">
              <div className="flex items-center p-1 justify-between mb-2">
                <button className="text-[#00d4ff] hover:text-white transition-colors">
                  <ChevronLeft className="size-5" />
                </button>
                <p className="text-white text-base font-black italic uppercase tracking-widest flex-1 text-center">October 2024</p>
                <button className="text-[#00d4ff] hover:text-white transition-colors">
                  <ChevronRight className="size-5" />
                </button>
              </div>
              <div className="grid grid-cols-7 gap-1">
                {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day) => (
                  <p key={day} className="text-[#7213aa] text-[11px] font-black flex h-10 w-full items-center justify-center">{day}</p>
                ))}
                {days.map((d, idx) => (
                  <button 
                    key={idx} 
                    onClick={() => d.current && setSelectedDate(d.day)}
                    className={`h-10 w-full text-sm font-bold rounded-lg transition-all ${
                      !d.current ? 'text-slate-500 opacity-30 cursor-not-allowed' : 
                      selectedDate === d.day ? 'bg-[#7213aa] text-white shadow-[0_0_15px_rgba(114,19,170,0.6)]' : 
                      'text-white hover:bg-[#7213aa]/20'
                    }`}
                  >
                    {d.day}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="px-4">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="text-[#00d4ff] size-5" />
            <h3 className="text-white text-lg font-bold italic tracking-tight uppercase">Select Time Slot</h3>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
            {['20:00', '21:30', '23:00', '00:30'].map((time) => (
              <button 
                key={time} 
                onClick={() => setSelectedTime(time)}
                className={`flex-shrink-0 px-6 py-3 rounded-lg border font-bold italic transition-all hover:scale-105 active:scale-95 ${
                  time === selectedTime ? 'border-[#00d4ff] bg-[#00d4ff]/20 text-[#00d4ff]' : 'border-[#7213aa]/40 bg-[#7213aa]/10 text-white'
                }`}
              >
                {time}
              </button>
            ))}
          </div>
        </section>

        <section className="px-4">
          <div className="flex items-center gap-2 mb-4">
            <MapPin className="text-[#7213aa] size-5" />
            <h3 className="text-white text-lg font-bold italic tracking-tight uppercase">Race Track / Location</h3>
          </div>
          <div className="grid grid-cols-1 gap-4">
            <div className="relative rounded-xl border-2 border-[#7213aa] overflow-hidden h-32 group cursor-pointer">
              <img className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=2070&auto=format&fit=crop" alt="Garage" />
              <div className="absolute inset-0 bg-[#1b1121]/60 flex items-center p-4">
                <div>
                  <h4 className="text-white font-black italic text-lg uppercase leading-none">THE UNDERGROUND GARAGE</h4>
                  <p className="text-[#00d4ff] text-xs font-bold mt-1 uppercase tracking-tighter">Drift Protocol Enabled</p>
                </div>
                <Verified className="text-[#7213aa] ml-auto size-8" />
              </div>
            </div>
          </div>
        </section>

        <section className="px-4">
          <div className="flex items-center gap-2 mb-4">
            <User className="text-[#00d4ff] size-5" />
            <h3 className="text-white text-lg font-bold italic tracking-tight uppercase">Driver Details</h3>
          </div>
          <div className="space-y-4">
            <div>
              <label className="text-[10px] font-black uppercase text-[#7213aa] mb-1 block ml-1">Pilot Name</label>
              <input 
                value={pilotName}
                onChange={(e) => setPilotName(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#00d4ff] focus:ring-1 focus:ring-[#00d4ff] placeholder:text-white/20 font-bold italic transition-all" 
                placeholder="DOMINIC TORETTO" 
                type="text" 
              />
            </div>
          </div>
        </section>

        <section className="px-4 pt-4">
          <button 
            disabled={!pilotName}
            className={`w-full group relative overflow-hidden py-5 rounded-xl font-black italic uppercase tracking-[0.2em] transition-all active:scale-95 ${
              pilotName ? 'bg-[#7213aa] text-white shadow-[0_0_20px_rgba(114,19,170,0.5)]' : 'bg-slate-800 text-slate-500 cursor-not-allowed'
            }`}
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              CONFIRM BOOKING
              <Flag className="size-6" />
            </span>
          </button>
        </section>
      </main>
    </motion.div>
  );
};

export default NitroBooking;
