import React from 'react';
import { History, CheckCircle2, ArrowUpRight, Filter } from 'lucide-react';
import { MOCK_ACTIVITY } from '../types';

export const ActivityView: React.FC = () => {
  return (
    <div className="flex-1 px-10 py-8 max-w-5xl mx-auto w-full">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-extrabold text-slate-900">Tu Actividad</h1>
        <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-primary/20 text-sm font-medium text-slate-700">
          <Filter className="w-4 h-4 text-primary" />
          <span>Filtrar</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white p-6 rounded-3xl border border-primary/5 shadow-sm">
          <div className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-2">TOTAL RECIBIDO</div>
          <div className="text-3xl font-extrabold text-emerald-500">24.5h</div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-primary/5 shadow-sm">
          <div className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-2">TOTAL ENTREGADO</div>
          <div className="text-3xl font-extrabold text-primary">18.0h</div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-primary/5 shadow-sm">
          <div className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-2">BALANCE NETO</div>
          <div className="text-3xl font-extrabold text-slate-900">+6.5h</div>
        </div>
      </div>

      <section>
        <div className="flex items-center gap-2 mb-6">
          <History className="w-6 h-6 text-primary" />
          <h3 className="text-xl font-bold text-slate-900">Historial de Intercambios</h3>
        </div>
        <div className="flex flex-col gap-4">
          {[...MOCK_ACTIVITY, ...MOCK_ACTIVITY].map((act, i) => (
            <div key={act.id + i} className="bg-white p-5 rounded-3xl border border-primary/5 shadow-sm flex items-center justify-between hover:border-primary/20 transition-all cursor-pointer">
              <div className="flex items-center gap-4">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${act.type === 'received' ? 'bg-emerald-50 text-emerald-500' : 'bg-primary/5 text-primary'}`}>
                  {act.type === 'received' ? <CheckCircle2 className="w-7 h-7" /> : <ArrowUpRight className="w-7 h-7" />}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-base">
                    {act.type === 'received' ? 'Recibiste' : 'Entregaste'} {act.hours} horas
                  </h4>
                  <p className="text-sm text-slate-500">
                    {act.description} con <span className="text-primary font-semibold">{act.user}</span>
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[10px] text-slate-400 font-medium">{act.date}</span>
                    <span className="text-[10px] text-slate-300">•</span>
                    <span className="text-[10px] text-emerald-500 font-bold uppercase">Completado</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className={`text-xl font-extrabold ${act.type === 'received' ? 'text-emerald-500' : 'text-slate-900'}`}>
                  {act.type === 'received' ? '+' : '-'}{act.hours.toFixed(1)}
                </div>
                <button className="text-[10px] text-primary font-bold hover:underline mt-1">Ver detalles</button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
