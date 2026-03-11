import React from 'react';
import { Search, Bell, TrendingUp, Wallet, Eye } from 'lucide-react';
import { motion } from 'motion/react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';

const allocationData = [
  { name: 'BTC', value: 45, color: '#f97316' },
  { name: 'ETH', value: 30, color: '#3b82f6' },
  { name: 'SOL', value: 15, color: '#a855f7' },
  { name: 'Others', value: 10, color: '#94a3b8' },
];

const performanceData = [
  { month: 'Jan', growth: 40 },
  { month: 'Feb', growth: 60 },
  { month: 'Mar', growth: 45 },
  { month: 'Apr', growth: 85 },
  { month: 'May', growth: 55 },
  { month: 'Jun', growth: 100 },
];

const CryptoPortfolio = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-[#1b1121] min-h-screen text-slate-100 font-sans pb-24"
    >
      {/* Header Navigation */}
      <header className="sticky top-0 z-50 bg-[#1b1121]/80 backdrop-blur-md border-b border-[#7213aa]/10">
        <div className="flex items-center p-4 justify-between max-w-2xl mx-auto w-full">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#7213aa]/20 overflow-hidden">
            <div className="bg-[#7213aa]/40 w-full h-full flex items-center justify-center">
              <Eye className="size-5 text-[#7213aa]" />
            </div>
          </div>
          <h2 className="text-slate-100 text-lg font-bold leading-tight tracking-tight flex-1 ml-3">CryptoVision</h2>
          <div className="flex gap-2">
            <button className="flex size-10 items-center justify-center rounded-full bg-slate-800 text-slate-100">
              <Search className="size-5" />
            </button>
            <button className="relative flex size-10 items-center justify-center rounded-full bg-slate-800 text-slate-100">
              <Bell className="size-5" />
              <span className="absolute top-2.5 right-2.5 size-2 bg-[#7213aa] rounded-full border-2 border-[#1b1121]"></span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        {/* Total Balance Card */}
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="relative overflow-hidden rounded-xl bg-gradient-to-br from-[#7213aa] to-[#7213aa]/60 p-6 text-white shadow-xl shadow-[#7213aa]/20"
        >
          <div className="relative z-10 flex flex-col gap-1">
            <p className="text-white/80 text-sm font-medium">Total Balance</p>
            <div className="flex items-baseline gap-2">
              <h1 className="text-4xl font-bold tracking-tight">$12,450.00</h1>
              <span className="text-xs font-bold bg-white/20 px-2 py-0.5 rounded-full">+ 4.3%</span>
            </div>
            <div className="mt-4 flex items-center gap-2">
              <TrendingUp className="text-emerald-400 size-5" />
              <p className="text-emerald-300 text-sm font-semibold">+ $520.20 <span className="text-white/60 font-normal ml-1">last 24h</span></p>
            </div>
          </div>
          {/* Decorative circle */}
          <div className="absolute -right-10 -bottom-10 size-40 bg-white/10 rounded-full blur-3xl"></div>
        </motion.div>

        {/* Asset Allocation */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold">Asset Allocation</h2>
            <button className="text-[#7213aa] text-sm font-medium">Details</button>
          </div>
          <div className="bg-slate-800 p-5 rounded-xl border border-[#7213aa]/5">
            <div className="h-48 w-full mb-6">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={allocationData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {allocationData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1b1121', border: '1px solid #7213aa40', borderRadius: '8px' }}
                    itemStyle={{ color: '#fff' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {allocationData.map((item, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className={`size-3 rounded-full`} style={{ backgroundColor: item.color }}></div>
                  <span className="text-sm text-[#b493c8]">{item.name} {item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Portfolio List */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold">Your Assets</h2>
            <span className="text-xs text-[#b493c8]">3 Tokens</span>
          </div>
          <div className="space-y-3">
            {[
              { name: 'Bitcoin', symbol: '0.142 BTC', value: '$5,602.50', pnl: '+ $1,240.00 PNL', up: true, color: 'text-orange-500', bg: 'bg-orange-500/10' },
              { name: 'Ethereum', symbol: '1.250 ETH', value: '$3,735.00', pnl: '+ $410.20 PNL', up: true, color: 'text-blue-500', bg: 'bg-blue-500/10' },
              { name: 'Solana', symbol: '12.50 SOL', value: '$1,867.50', pnl: '- $12.40 PNL', up: false, color: 'text-purple-500', bg: 'bg-purple-500/10' },
            ].map((asset, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center justify-between p-4 bg-slate-800 rounded-xl border border-[#7213aa]/5"
              >
                <div className="flex items-center gap-3">
                  <div className={`size-10 rounded-full ${asset.bg} flex items-center justify-center ${asset.color}`}>
                    <Wallet className="size-5" />
                  </div>
                  <div>
                    <p className="font-bold">{asset.name}</p>
                    <p className="text-xs text-[#b493c8]">{asset.symbol}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold">{asset.value}</p>
                  <p className={`text-xs font-medium ${asset.up ? 'text-emerald-500' : 'text-rose-500'}`}>{asset.pnl}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Monthly Performance Chart */}
        <section>
          <h2 className="text-lg font-bold mb-4">Monthly Performance</h2>
          <div className="bg-slate-800 p-5 rounded-xl border border-[#7213aa]/5">
            <div className="h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={performanceData}>
                  <XAxis 
                    dataKey="month" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#b493c8', fontSize: 10 }} 
                  />
                  <YAxis hide />
                  <Tooltip 
                    cursor={{ fill: '#7213aa10' }}
                    contentStyle={{ backgroundColor: '#1b1121', border: '1px solid #7213aa40', borderRadius: '8px' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Bar dataKey="growth" fill="#7213aa" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 pt-4 border-t border-[#7213aa]/10 flex justify-between items-center">
              <p className="text-xs text-[#b493c8]">Avg. Growth</p>
              <p className="text-sm font-bold text-emerald-500">+12.4%</p>
            </div>
          </div>
        </section>
      </main>
    </motion.div>
  );
};

export default CryptoPortfolio;
