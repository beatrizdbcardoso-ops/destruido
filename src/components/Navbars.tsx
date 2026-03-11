import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutGrid, TrendingUp, Wallet, Newspaper, Settings, Zap, Warehouse, ArrowLeftRight, Trophy, User } from 'lucide-react';
import { cn } from '../lib/utils';

export const CryptoNavbar = () => {
  const location = useLocation();
  
  const navItems = [
    { icon: LayoutGrid, label: 'Dashboard', path: '/crypto' },
    { icon: TrendingUp, label: 'Markets', path: '/crypto/markets' },
    { icon: Wallet, label: 'Portfolio', path: '/crypto/portfolio' },
    { icon: Newspaper, label: 'News', path: '/crypto/news' },
    { icon: Settings, label: 'Account', path: '/crypto/settings' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-[#1b1121]/90 backdrop-blur-lg border-t border-[#7213aa]/20 safe-area-bottom z-50">
      <div className="max-w-xl mx-auto flex items-center justify-around p-2">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={cn(
              "flex flex-col items-center gap-1 transition-colors",
              location.pathname === item.path ? "text-[#7213aa]" : "text-slate-500 hover:text-[#7213aa]"
            )}
          >
            <item.icon className={cn("size-6", location.pathname === item.path && "fill-current")} />
            <span className="text-[10px] font-bold uppercase tracking-tighter">{item.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
};

export const NitroNavbar = () => {
  const location = useLocation();
  
  const navItems = [
    { icon: Zap, label: 'Race', path: '/nitro' },
    { icon: Warehouse, label: 'Garage', path: '/nitro/garage' },
    { icon: ArrowLeftRight, label: 'Battle', path: '/nitro/battle', center: true },
    { icon: Trophy, label: 'Stats', path: '/nitro/stats' },
    { icon: User, label: 'Profile', path: '/nitro/profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-[#0a0c14]/95 border-t border-[#0d46f2]/30 pb-6 pt-3 px-6 flex justify-between items-center z-50">
      {navItems.map((item) => (
        item.center ? (
          <Link
            key={item.path}
            to={item.path}
            className="bg-[#0d46f2] text-white p-3 rounded-full -mt-12 border-4 border-[#0a0c14] shadow-lg"
          >
            <item.icon className="size-6" />
          </Link>
        ) : (
          <Link
            key={item.path}
            to={item.path}
            className={cn(
              "flex flex-col items-center gap-1 transition-colors",
              location.pathname === item.path ? "text-[#0d46f2]" : "text-slate-500"
            )}
          >
            <item.icon className="size-6" />
            <span className="text-[10px] uppercase font-bold tracking-tighter">{item.label}</span>
          </Link>
        )
      ))}
    </nav>
  );
};
