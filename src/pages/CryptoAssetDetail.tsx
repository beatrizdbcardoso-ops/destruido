import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Star, TrendingUp, BarChart2, Newspaper } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { time: '00:00', price: 63200 },
  { time: '04:00', price: 63800 },
  { time: '08:00', price: 63500 },
  { time: '12:00', price: 64500 },
  { time: '16:00', price: 64100 },
  { time: '20:00', price: 64800 },
  { time: '23:59', price: 64231 },
];

const CryptoAssetDetail = () => {
  const { symbol } = useParams();
  const navigate = useNavigate();

  return (
    <div className="bg-[#1b1121] min-h-screen text-slate-100 font-sans pb-32">
      <header className="sticky top-0 z-50 flex items-center bg-[#1b1121]/80 backdrop-blur-md p-4 justify-between border-b border-[#7213aa]/20">
        <button
          onClick={() => navigate(-1)}
          className="text-slate-100 flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-[#7213aa]/10 transition-colors"
        >
          <ArrowLeft className="size-6" />
        </button>
        <div className="flex flex-col items-center">
          <h2 className="text-white text-lg font-bold leading-tight">Bitcoin</h2>
          <span className="text-xs font-medium text-[#7213aa]/70 tracking-widest uppercase">{symbol || 'BTC'}</span>
        </div>
        <div className="flex w-10 items-center justify-end">
          <button className="flex size-10 items-center justify-center rounded-full hover:bg-[#7213aa]/10 transition-colors">
            <Star className="size-6 text-[#7213aa]" />
          </button>
        </div>
      </header>

      <main className="flex-1">
        <section className="flex flex-col items-center py-8 px-4">
          <span className="text-[#7213aa]/60 text-sm font-bold uppercase tracking-wider mb-2">Current Price</span>
          <h1 className="text-white text-5xl font-extrabold tracking-tight mb-2">$64,231.50</h1>
          <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-500 text-sm font-bold">
            <TrendingUp className="size-4" />
            <span>+1.5% (24h)</span>
          </div>
        </section>

        <section className="px-4 mb-6">
          <div className="flex bg-[#7213aa]/10 p-1 rounded-lg mb-6">
            {['1D', '1W', '1M', '1Y', 'ALL'].map((tab) => (
              <button
                key={tab}
                className={`flex-1 py-2 text-sm font-bold rounded-md transition-all ${
                  tab === '1D' ? 'bg-[#7213aa] text-white shadow-sm' : 'text-[#7213aa]/60'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="relative h-64 w-full rounded-xl overflow-hidden bg-[#7213aa]/5 border border-[#7213aa]/20 p-4">
            <div className="absolute top-4 right-4 flex items-center gap-2 z-10">
              <div className="size-2 rounded-full bg-[#7213aa] animate-pulse"></div>
              <span className="text-[10px] font-bold text-[#7213aa] uppercase">Live</span>
            </div>
            
            <div className="h-full w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorPriceDetail" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#7213aa" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#7213aa" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#7213aa10" vertical={false} />
                  <XAxis 
                    dataKey="time" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#7213aa60', fontSize: 10 }} 
                  />
                  <YAxis hide domain={['dataMin - 500', 'dataMax + 500']} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1b1121', border: '1px solid #7213aa40', borderRadius: '8px' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="price" 
                    stroke="#7213aa" 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#colorPriceDetail)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>

        <section className="px-4 mb-8">
          <h3 className="text-slate-100 text-lg font-bold mb-4 flex items-center gap-2">
            <BarChart2 className="size-5 text-[#7213aa]" />
            Key Statistics
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Market Cap', value: '$1.26T' },
              { label: 'Circulating Supply', value: '19.7M BTC' },
              { label: 'All-Time High', value: '$73,750.07' },
              { label: 'Trading Vol (24h)', value: '$32.4B' },
            ].map((stat, i) => (
              <div key={i} className="p-4 rounded-xl bg-[#7213aa]/5 border border-[#7213aa]/10">
                <p className="text-xs font-medium text-[#7213aa]/50 uppercase mb-1">{stat.label}</p>
                <p className="text-base font-bold text-slate-100">{stat.value}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="px-4 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-slate-100 text-lg font-bold flex items-center gap-2">
              <Newspaper className="size-5 text-[#7213aa]" />
              Recent News
            </h3>
            <button className="text-[#7213aa] text-sm font-bold">View All</button>
          </div>
          <div className="space-y-3">
            {[
              { title: 'Institutional Inflows Surge as BTC Stabilizes Above $64k', time: '2 hours ago • CoinDesk', color: 'from-[#7213aa] to-indigo-600' },
              { title: 'Next Halving: What Miners are Doing to Prepare', time: '5 hours ago • Bloomberg', color: 'from-[#7213aa] to-rose-600' },
            ].map((news, i) => (
              <div key={i} className="flex gap-4 p-3 rounded-xl bg-[#7213aa]/5 border border-[#7213aa]/10">
                <div className="size-20 shrink-0 rounded-lg bg-[#7213aa]/20 overflow-hidden">
                  <div className={`w-full h-full bg-gradient-to-br ${news.color} opacity-40`}></div>
                </div>
                <div className="flex flex-col justify-between py-0.5">
                  <h4 className="text-sm font-bold text-slate-100 line-clamp-2">{news.title}</h4>
                  <p className="text-[10px] font-medium text-[#7213aa]/40 uppercase">{news.time}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="fixed bottom-0 left-0 right-0 bg-[#1b1121]/95 backdrop-blur-lg border-t border-[#7213aa]/20 p-4 pb-8 z-50">
        <div className="max-w-md mx-auto flex gap-4">
          <button className="flex-1 h-14 rounded-xl border-2 border-[#7213aa] text-[#7213aa] font-bold hover:bg-[#7213aa]/5 transition-colors">
            Sell {symbol || 'BTC'}
          </button>
          <button className="flex-1 h-14 rounded-xl bg-[#7213aa] text-white font-bold shadow-lg shadow-[#7213aa]/25 hover:brightness-110 transition-all">
            Buy {symbol || 'BTC'}
          </button>
        </div>
      </footer>
    </div>
  );
};

export default CryptoAssetDetail;
