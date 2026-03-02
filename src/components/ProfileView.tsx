import React from 'react';
import { 
  Wallet, Plus, History, Calendar, CheckCircle2, 
  ArrowUpRight, Settings, User, Briefcase, Users 
} from 'lucide-react';
import { MOCK_ACTIVITY } from '../types';

interface ProfileViewProps {
  credits: number;
  onAddHours: (h: number) => void;
  onViewActivity: () => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({ credits, onAddHours, onViewActivity }) => {
  return (
    <div className="flex flex-1 px-10 py-8 gap-8">
      {/* Profile Sidebar */}
      <aside className="w-72 flex flex-col gap-6 shrink-0">
        <div className="bg-white rounded-3xl p-8 flex flex-col items-center text-center shadow-sm border border-primary/5">
          <div className="relative mb-4">
            <div className="w-32 h-32 rounded-full border-4 border-primary/20 p-1">
              <img 
                src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80" 
                alt="Profile" 
                className="w-full h-full rounded-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute bottom-0 right-0 bg-primary text-white text-[10px] font-bold px-2 py-0.5 rounded-full border-2 border-white">
              SILVER
            </div>
          </div>
          <h2 className="text-xl font-bold text-slate-900">Alex Johnson</h2>
          <p className="text-sm text-slate-500 mt-2 leading-relaxed">
            Apasionado por el diseño UI/UX y la enseñanza de idiomas. Intercambio tiempo por aprendizaje.
          </p>
          <div className="flex flex-col w-full gap-2 mt-6">
            <button className="flex items-center justify-center gap-2 w-full py-2.5 bg-primary text-white rounded-xl font-semibold text-sm">
              <User className="w-4 h-4" />
              Editar Perfil
            </button>
            <button className="flex items-center justify-center gap-2 w-full py-2.5 bg-primary/5 text-primary rounded-xl font-semibold text-sm">
              <Settings className="w-4 h-4" />
              Ajustes
            </button>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-4 shadow-sm border border-primary/5">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 px-2">MENÚ</h3>
          <nav className="flex flex-col gap-1">
            <button 
              onClick={onViewActivity}
              className="flex items-center gap-3 px-4 py-3 rounded-xl bg-primary/10 text-primary font-semibold text-sm w-full text-left"
            >
              <Wallet className="w-5 h-5" />
              Billetera
            </button>
            <button className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 hover:bg-primary/5 hover:text-primary transition-all text-sm font-medium">
              <Briefcase className="w-5 h-5" />
              Habilidades
            </button>
            <button className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 hover:bg-primary/5 hover:text-primary transition-all text-sm font-medium">
              <Users className="w-5 h-5" />
              Red de Contactos
            </button>
          </nav>
        </div>
      </aside>

      {/* Main Profile Content */}
      <main className="flex-1 flex flex-col gap-8">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-extrabold text-slate-900">Mi Perfil</h1>
          <div className="flex items-center gap-2 text-slate-400 text-sm">
            <Calendar className="w-4 h-4" />
            <span>Actualizado hoy</span>
          </div>
        </div>

        {/* Wallet Card */}
        <div className="bg-primary rounded-[2.5rem] p-10 text-white relative overflow-hidden shadow-2xl shadow-primary/20">
          <div className="relative z-10">
            <div className="flex items-center gap-2 opacity-80 mb-4">
              <Wallet className="w-5 h-5" />
              <span className="text-sm font-bold uppercase tracking-wider">BILLETERA DE TIEMPO</span>
            </div>
            <div className="flex items-baseline gap-4 mb-2">
              <span className="text-7xl font-extrabold">{Math.floor(credits)}</span>
              <span className="text-3xl font-bold">Horas</span>
            </div>
            <p className="text-white/70 max-w-md text-sm leading-relaxed mb-8">
              Saldo disponible para intercambiar por nuevas habilidades o servicios.
            </p>
            <div className="flex gap-4">
              <button 
                onClick={() => onAddHours(1)}
                className="flex items-center gap-2 bg-white text-primary px-6 py-3 rounded-2xl font-bold text-sm shadow-lg hover:scale-105 transition-all"
              >
                <Plus className="w-5 h-5" />
                Añadir Horas
              </button>
              <button className="flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 px-6 py-3 rounded-2xl font-bold text-sm transition-all">
                <History className="w-5 h-5" />
                Historial
              </button>
            </div>
          </div>
          {/* Abstract background shapes */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-20 -mt-20 blur-3xl"></div>
          <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-white/5 rounded-full -ml-48 -mb-48 blur-3xl"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Skills */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-primary" />
                <h3 className="font-bold text-slate-900">Habilidades Ofrecidas</h3>
              </div>
              <button className="text-primary text-sm font-bold">Gestionar</button>
            </div>
            <div className="flex flex-wrap gap-2">
              {['Diseño UI/UX', 'Figma Professional', 'Inglés C1', 'React Native', 'Copywriting'].map(skill => (
                <span key={skill} className="px-4 py-2 bg-white border border-primary/10 rounded-xl text-sm font-medium text-slate-700 shadow-sm">
                  {skill}
                </span>
              ))}
              <button className="px-4 py-2 bg-primary/5 text-primary rounded-xl text-sm font-bold border border-primary/10">
                + Nueva
              </button>
            </div>
          </section>

          {/* Stats */}
          <section>
            <div className="flex items-center gap-2 mb-4">
              <ArrowUpRight className="w-5 h-5 text-primary" />
              <h3 className="font-bold text-slate-900">Estadísticas de Impacto</h3>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-6 rounded-3xl border border-primary/5 shadow-sm text-center">
                <div className="text-3xl font-extrabold text-primary mb-1">12</div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">INTERCAMBIOS</div>
              </div>
              <div className="bg-white p-6 rounded-3xl border border-primary/5 shadow-sm text-center">
                <div className="text-3xl font-extrabold text-primary mb-1">48h</div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">TIEMPO DONADO</div>
              </div>
            </div>
          </section>
        </div>

        {/* Recent Activity */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <History className="w-5 h-5 text-primary" />
              <h3 className="font-bold text-slate-900">Actividad Reciente</h3>
            </div>
            <button onClick={onViewActivity} className="text-primary text-sm font-bold">Ver todo</button>
          </div>
          <div className="flex flex-col gap-3">
            {MOCK_ACTIVITY.map(act => (
              <div key={act.id} className="bg-white p-4 rounded-3xl border border-primary/5 shadow-sm flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${act.type === 'received' ? 'bg-emerald-50 text-emerald-500' : 'bg-primary/5 text-primary'}`}>
                    {act.type === 'received' ? <CheckCircle2 className="w-6 h-6" /> : <ArrowUpRight className="w-6 h-6" />}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">
                      {act.type === 'received' ? 'Recibiste' : 'Entregaste'} {act.hours} horas
                    </h4>
                    <p className="text-xs text-slate-500">
                      {act.description} con <span className="text-primary font-medium">{act.user}</span>
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <div className={`font-bold ${act.type === 'received' ? 'text-emerald-500' : 'text-slate-900'}`}>
                    {act.type === 'received' ? '+' : '-'}{act.hours.toFixed(2)}
                  </div>
                  <div className="text-[10px] text-slate-400 font-medium">{act.date}</div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};
