import React from 'react';
import { Flower2, GraduationCap, Heart, Home, Dog, Code, ChevronDown } from 'lucide-react';
import { Category } from '../types';

interface SidebarProps {
  selectedCategory: Category | 'All';
  setSelectedCategory: (category: Category | 'All') => void;
  creditsRange: number;
  setCreditsRange: (val: number) => void;
}

const CATEGORIES = [
  { name: 'Jardinería', icon: Flower2 },
  { name: 'Enseñanza', icon: GraduationCap },
  { name: 'Bienestar', icon: Heart },
  { name: 'Hogar', icon: Home },
  { name: 'Mascotas', icon: Dog },
  { name: 'Tecnología', icon: Code },
];

export const Sidebar: React.FC<SidebarProps> = ({ selectedCategory, setSelectedCategory, creditsRange, setCreditsRange }) => {
  return (
    <aside className="w-64 flex flex-col gap-8 shrink-0">
      <div>
        <h3 className="text-slate-900 text-sm font-bold uppercase tracking-wider mb-4 px-3">Categorías</h3>
        <nav className="flex flex-col gap-1">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const isActive = selectedCategory === cat.name;
            return (
              <button
                key={cat.name}
                onClick={() => setSelectedCategory(cat.name as Category)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${
                  isActive ? 'bg-primary text-white font-medium' : 'text-slate-600 hover:bg-primary/10 hover:text-primary'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{cat.name}</span>
              </button>
            );
          })}
        </nav>
      </div>
      <div className="border-t border-primary/10 pt-8">
        <h3 className="text-slate-900 text-sm font-bold uppercase tracking-wider mb-4 px-3">Filtros</h3>
        <div className="flex flex-col gap-4 px-3">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold text-slate-500">UBICACIÓN</span>
            <button className="flex items-center justify-between px-3 py-2 rounded-lg bg-white border border-primary/20 text-sm">
              <span>Cerca de mí</span>
              <ChevronDown className="w-4 h-4 text-primary" />
            </button>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold text-slate-500">CRÉDITOS</span>
            <div className="flex items-center gap-2">
              <input
                className="w-full h-1.5 bg-primary/20 rounded-lg appearance-none cursor-pointer accent-primary"
                type="range"
                min="0"
                max="50"
                value={creditsRange}
                onChange={(e) => setCreditsRange(parseInt(e.target.value))}
              />
            </div>
            <div className="flex justify-between text-[10px] font-bold text-primary">
              <span>0</span>
              <span>{creditsRange === 50 ? '50+' : creditsRange}</span>
            </div>
          </div>
          <button 
            onClick={() => {setSelectedCategory('All'); setCreditsRange(50);}}
            className="mt-4 text-xs font-bold text-primary hover:underline text-left"
          >
            Limpiar todos los filtros
          </button>
        </div>
      </div>
    </aside>
  );
};
