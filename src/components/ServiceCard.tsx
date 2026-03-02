import React from 'react';
import { Star, MapPin, Clock, Laptop } from 'lucide-react';
import { Service } from '../types';

interface ServiceCardProps {
  service: Service;
  onClick: () => void;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="group flex flex-col bg-white rounded-xl overflow-hidden border border-primary/5 hover:border-primary/30 transition-all hover:shadow-xl hover:shadow-primary/5 cursor-pointer"
    >
      <div className="relative h-48 w-full overflow-hidden">
        <img
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          src={service.imageUrl}
          alt={service.title}
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-2 py-1 rounded-lg flex items-center gap-1 shadow-sm">
          <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
          <span className="text-xs font-bold text-slate-800">{service.rating.toFixed(1)}</span>
        </div>
      </div>
      <div className="p-5 flex flex-col gap-2">
        <h3 className="text-slate-900 font-bold text-lg leading-tight group-hover:text-primary transition-colors">
          {service.title}
        </h3>
        <p className="text-primary font-semibold text-sm">{service.provider}</p>
        <div className="flex items-center gap-4 mt-2 text-slate-500 text-sm">
          <div className="flex items-center gap-1">
            {service.distance === 'Remoto' ? <Laptop className="w-4 h-4" /> : <MapPin className="w-4 h-4" />}
            <span>{service.distance}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{service.duration}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
