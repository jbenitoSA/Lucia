import React, { useState } from 'react';
import { Sidebar } from './Sidebar';
import { ServiceCard } from './ServiceCard';
import { MOCK_SERVICES, Category } from '../types';
import { ListFilter } from 'lucide-react';

export const ExploreView: React.FC<{ 
  onServiceClick: (id: string) => void, 
  searchQuery: string,
  setSearchQuery: (query: string) => void
}> = ({ onServiceClick, searchQuery, setSearchQuery }) => {
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('Jardinería');
  const [creditsRange, setCreditsRange] = useState(50);

  const filteredServices = MOCK_SERVICES.filter(service => {
    const matchesCategory = selectedCategory === 'All' || service.category === selectedCategory;
    const matchesSearch = service.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          service.provider.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCredits = service.duration <= creditsRange;
    return matchesCategory && matchesSearch && matchesCredits;
  });

  return (
    <div className="flex flex-1 px-10 py-8 gap-8">
      <Sidebar 
        selectedCategory={selectedCategory} 
        setSelectedCategory={setSelectedCategory} 
        creditsRange={creditsRange}
        setCreditsRange={setCreditsRange}
      />
      <main className="flex-1">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-slate-900 text-3xl font-extrabold tracking-tight">Explorar Servicios</h1>
          <div className="flex gap-4 items-center">
            <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-primary/20 text-sm font-medium text-slate-700">
              <ListFilter className="w-4 h-4 text-primary" />
              <span>Relevancia</span>
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.length > 0 ? (
            filteredServices.map((service) => (
              <ServiceCard key={service.id} service={service} onClick={() => onServiceClick(service.id)} />
            ))
          ) : (
            <div className="col-span-full py-20 text-center">
              <p className="text-slate-400 font-medium">No se encontraron servicios que coincidan con tu búsqueda.</p>
              <button 
                onClick={() => {setSearchQuery(''); setSelectedCategory('All'); setCreditsRange(50);}}
                className="mt-4 text-primary font-bold hover:underline"
              >
                Limpiar filtros
              </button>
            </div>
          )}
        </div>
        <div className="mt-12 flex justify-center">
          <button className="px-6 py-2 bg-primary text-white rounded-full font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
            Cargar más servicios
          </button>
        </div>
      </main>
    </div>
  );
};
