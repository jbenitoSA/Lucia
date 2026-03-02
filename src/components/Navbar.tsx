import React from 'react';
import { Search, Bell, UserCircle, ArrowLeftRight } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab, searchQuery, setSearchQuery }) => {
  return (
    <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-primary/10 bg-white px-10 py-3 sticky top-0 z-50">
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-2 text-primary cursor-pointer" onClick={() => setActiveTab('explore')}>
          <ArrowLeftRight className="w-8 h-8" />
          <h2 className="text-slate-900 text-xl font-bold leading-tight tracking-[-0.015em]">TimeShare</h2>
        </div>
        <div className="flex flex-col min-w-72 h-10">
          <div className="flex w-full flex-1 items-stretch rounded-full h-full">
            <div className="text-primary flex border-none bg-primary/10 items-center justify-center pl-4 rounded-l-full">
              <Search className="w-5 h-5" />
            </div>
            <input
              className="flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-r-full text-slate-900 focus:outline-0 focus:ring-0 border-none bg-primary/10 placeholder:text-primary/60 px-4 pl-2 text-base font-normal"
              placeholder="Buscar servicios o habilidades..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (activeTab !== 'explore') setActiveTab('explore');
              }}
            />
          </div>
        </div>
      </div>
      <div className="flex flex-1 justify-end gap-8 items-center">
        <nav className="flex items-center gap-8">
          <button
            onClick={() => setActiveTab('explore')}
            className={`${
              activeTab === 'explore' ? 'text-primary border-b-2 border-primary' : 'text-slate-600 hover:text-primary'
            } text-sm font-semibold leading-normal pb-1 transition-all`}
          >
            Descubrir
          </button>
          <button
            onClick={() => setActiveTab('activity')}
            className={`${
              activeTab === 'activity' ? 'text-primary border-b-2 border-primary' : 'text-slate-600 hover:text-primary'
            } text-sm font-medium leading-normal pb-1 transition-all`}
          >
            Actividad
          </button>
          <button
            onClick={() => setActiveTab('messages')}
            className={`${
              activeTab === 'messages' ? 'text-primary border-b-2 border-primary' : 'text-slate-600 hover:text-primary'
            } text-sm font-medium leading-normal pb-1 transition-all`}
          >
            Mensajes
          </button>
        </nav>
        <div className="flex gap-3">
          <button className="flex items-center justify-center rounded-full h-10 w-10 bg-primary/10 text-primary hover:bg-primary/20 transition-all">
            <Bell className="w-5 h-5" />
          </button>
          <button
            onClick={() => setActiveTab('profile')}
            className="flex items-center justify-center rounded-full h-10 w-10 bg-primary/10 text-primary hover:bg-primary/20 transition-all overflow-hidden border-2 border-primary/20"
          >
            <UserCircle className="w-6 h-6" />
          </button>
        </div>
      </div>
    </header>
  );
};
