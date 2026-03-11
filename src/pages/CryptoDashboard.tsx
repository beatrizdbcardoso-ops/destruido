import React from 'react';
import { Link } from 'react-router-dom';
import { Search, Bell, TrendingUp, TrendingDown, Star, Bitcoin } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { motion } from 'motion/react';

const data = [
  { name: 'Mon', price: 58200 },
  { name: 'Tue', price: 61000 },
  { name: 'Wed', price: 59500 },
  { name: 'Thu', price: 63000 },
  { name: 'Fri', price: 62000 },
  { name: 'Sat', price: 67890 },
  { name: 'Sun', price: 64321 },
];

const CryptoDashboard = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-[#1b1121] min-h-screen text-slate-100 font-sans pb-24"
    >
      {/* Header Section */}
      <header className="sticky top-0 z-50 bg-[#1b1121]/80 backdrop-blur-md border-b border-[#7213aa]/20 px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="bg-[#7213aa] text-white p-2 rounded-lg">
              <Bitcoin className="size-6" />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-white hidden md:block">CryptoVision</h1>
          </div>
          <div className="flex-1 max-w-xl">
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#7213aa]">
                <Search className="size-5" />
              </div>
              <input
                className="block w-full pl-10 pr-3 py-2 border-none bg-[#7213aa]/20 rounded-xl text-sm placeholder-slate-400 focus:ring-2 focus:ring-[#7213aa] focus:bg-[#7213aa]/15 transition-all"
                placeholder="Search assets, news, or wallets..."
                type="text"
              />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="p-2 text-slate-300 hover:text-[#7213aa] transition-colors">
              <Bell className="size-6" />
            </button>
            <div className="h-10 w-10 rounded-full bg-[#7213aa]/30 flex items-center justify-center border border-[#7213aa]/50 overflow-hidden">
              <img
                className="w-full h-full object-cover"
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"
                alt="User profile"
              />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6">
        {/* KPI Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Market Cap', value: '$2.4T', change: '1.2%', up: true },
            { label: '24h Volume', value: '$85B', change: '0.5%', up: false },
            { label: 'BTC Dominance', value: '52%', change: '0.2%', up: true },
            { label: 'Portfolio', value: '+4.2%', change: '$12,450', up: true, special: true },
          ].map((kpi, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`p-5 rounded-xl flex flex-col gap-1 border border-[#7213aa]/20 ${
                kpi.special ? 'border-2 border-[#7213aa]/40 bg-[#7213aa]/10' : 'bg-[#7213aa]/5'
              }`}
            >
              <span className={`text-xs font-medium uppercase tracking-wider ${kpi.special ? 'text-[#7213aa]' : 'text-slate-400'}`}>
                {kpi.label}
              </span>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-white">{kpi.value}</span>
                <span className={`text-sm font-medium flex items-center ${kpi.up ? 'text-[#0bda76]' : 'text-[#fa6f38]'}`}>
                  {kpi.up ? <TrendingUp className="size-4 mr-1" /> : <TrendingDown className="size-4 mr-1" />}
                  {kpi.change}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Market Trends Chart */}
        <section className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-white">Market Trends</h2>
            <div className="flex gap-2">
              <button className="px-3 py-1 rounded-lg bg-[#7213aa] text-white text-xs font-medium">BTC</button>
              <button className="px-3 py-1 rounded-lg bg-[#7213aa]/10 text-slate-300 text-xs font-medium">ETH</button>
              <button className="px-3 py-1 rounded-lg bg-[#7213aa]/10 text-slate-300 text-xs font-medium">SOL</button>
            </div>
          </div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[#7213aa]/5 border border-[#7213aa]/20 rounded-xl p-6 h-80 relative"
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-3xl font-bold text-white">$64,321.45</p>
                <p className="text-sm text-[#0bda76] font-medium">+5.4% last 7 days</p>
              </div>
              <div className="text-right text-slate-500 text-xs">
                <p>High: $67,890</p>
                <p>Low: $58,200</p>
              </div>
            </div>
            
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#7213aa" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#7213aa" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#7213aa20" vertical={false} />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#94a3b8', fontSize: 12 }} 
                    dy={10}
                  />
                  <YAxis hide domain={['dataMin - 1000', 'dataMax + 1000']} />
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
                    fill="url(#colorPrice)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </section>

        {/* Live Prices Table */}
        <section>
          <div className="flex items-center justify-between mb-4 px-1">
            <h2 className="text-xl font-bold text-white">Live Prices</h2>
            <Link to="/crypto/markets" className="text-[#7213aa] text-sm font-medium hover:underline">View All</Link>
          </div>
          <div className="bg-[#7213aa]/5 border border-[#7213aa]/20 rounded-xl overflow-hidden overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="bg-[#7213aa]/10 border-b border-[#7213aa]/20">
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Asset</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Price</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">24h Change</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-center">Last 24h</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#7213aa]/10">
                {[
                  { name: 'Bitcoin', symbol: 'BTC', price: '$64,321.45', change: '+1.42%', up: true, color: 'bg-orange-500' },
                  { name: 'Ethereum', symbol: 'ETH', price: '$3,425.12', change: '-0.84%', up: false, color: 'bg-blue-500' },
                  { name: 'Solana', symbol: 'SOL', price: '$145.89', change: '+4.12%', up: true, color: 'bg-cyan-500' },
                ].map((asset, i) => (
                  <tr key={i} className="hover:bg-[#7213aa]/10 transition-all group cursor-pointer">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Link to={`/crypto/asset/${asset.symbol}`} className="flex items-center gap-3">
                        <div className={`h-8 w-8 rounded-full ${asset.color}/20 text-white flex items-center justify-center font-bold`}>
                          {asset.symbol[0]}
                        </div>
                        <div>
                          <div className="text-sm font-bold text-white">{asset.name}</div>
                          <div className="text-xs text-slate-500 font-medium uppercase">{asset.symbol}</div>
                        </div>
                      </Link>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-semibold text-white">{asset.price}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <span className={`text-sm font-bold ${asset.up ? 'text-[#0bda76]' : 'text-[#fa6f38]'}`}>{asset.change}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex justify-center">
                        <div className={`w-24 h-8 ${asset.up ? 'bg-[#0bda76]/10' : 'bg-[#fa6f38]/10'} rounded flex items-center justify-center overflow-hidden`}>
                          <svg className="w-full h-full" viewBox="0 0 100 40">
                            <polyline
                              fill="none"
                              points={asset.up ? "0,30 20,25 40,32 60,15 80,18 100,5" : "0,10 20,20 40,15 60,35 80,25 100,38"}
                              stroke={asset.up ? "#0bda76" : "#fa6f38"}
                              strokeWidth="2"
                            />
                          </svg>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <button className="text-[#7213aa] hover:text-[#7213aa]/80 transition-colors">
                        <Star className="size-5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </motion.div>
  );
};

export default CryptoDashboard;
