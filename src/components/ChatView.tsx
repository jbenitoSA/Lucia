import React from 'react';
import { 
  Send, Paperclip, Smile, Bell, Settings, 
  MoreVertical, CheckCircle, Calendar, Clock, 
  CreditCard, MapPin, Users, ArrowLeft, Search as SearchIcon
} from 'lucide-react';
import { MOCK_CONVERSATIONS, Conversation, Message } from '../types';

interface ChatViewProps {
  serviceId: string | null;
  credits: number;
  onConfirm: (amount: number) => void;
}

export const ChatView: React.FC<ChatViewProps> = ({ serviceId, credits, onConfirm }) => {
  const [activeConversationId, setActiveConversationId] = React.useState<string>(
    serviceId ? (serviceId === '1' ? 'c1' : serviceId === '2' ? 'c2' : 'c3') : 'c1'
  );
  const [conversations, setConversations] = React.useState<Conversation[]>(MOCK_CONVERSATIONS);
  const [inputText, setInputText] = React.useState('');
  const [isConfirmedMap, setIsConfirmedMap] = React.useState<Record<string, boolean>>({});

  const activeConversation = conversations.find(c => c.id === activeConversationId) || conversations[0];
  const isConfirmed = isConfirmedMap[activeConversationId] || false;

  const handleSendMessage = () => {
    if (!inputText.trim()) return;
    
    const newMessage: Message = {
      id: Date.now().toString(),
      sender: 'Me',
      text: inputText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isMe: true
    };

    const updatedConversations = conversations.map(c => {
      if (c.id === activeConversationId) {
        return {
          ...c,
          messages: [...c.messages, newMessage],
          lastMessage: inputText,
          time: 'Ahora'
        };
      }
      return c;
    });

    setConversations(updatedConversations);
    setInputText('');
  };

  const handleConfirm = () => {
    if (isConfirmed) return;
    const cost = activeConversation.serviceDetails.cost;
    onConfirm(cost);
    setIsConfirmedMap(prev => ({ ...prev, [activeConversationId]: true }));
    
    const confirmationMsg: Message = {
      id: 'confirm-' + Date.now(),
      sender: 'System',
      text: `¡Acuerdo confirmado! Se han descontado ${cost} créditos de tu billetera.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isMe: false
    };

    const updatedConversations = conversations.map(c => {
      if (c.id === activeConversationId) {
        return {
          ...c,
          messages: [...c.messages, confirmationMsg]
        };
      }
      return c;
    });
    setConversations(updatedConversations);
  };

  const handleShareLocation = () => {
    const locationMsg: Message = {
      id: 'loc-' + Date.now(),
      sender: 'Me',
      text: 'Ubicación compartida',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isMe: true,
      type: 'location',
      location: {
        address: 'Mi ubicación actual',
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=40.4168,-3.7038'
      }
    };

    const updatedConversations = conversations.map(c => {
      if (c.id === activeConversationId) {
        return {
          ...c,
          messages: [...c.messages, locationMsg],
          lastMessage: 'Ubicación compartida',
          time: 'Ahora'
        };
      }
      return c;
    });
    setConversations(updatedConversations);
  };
  return (
    <div className="flex flex-1 h-[calc(100vh-64px)] overflow-hidden">
      {/* Conversations Sidebar */}
      <aside className="w-80 border-r border-primary/10 bg-white flex flex-col">
        <div className="p-6 border-b border-primary/10">
          <div className="flex items-center gap-2 text-primary mb-6">
            <Users className="w-5 h-5" />
            <h2 className="font-bold text-slate-900">CONVERSACIONES</h2>
          </div>
          <div className="relative">
            <input 
              type="text" 
              placeholder="Buscar mensajes..." 
              className="w-full bg-primary/5 border-none rounded-xl px-4 py-2 text-sm focus:ring-1 focus:ring-primary"
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {conversations.map((chat) => (
            <div 
              key={chat.id} 
              onClick={() => setActiveConversationId(chat.id)}
              className={`p-4 flex items-center gap-4 cursor-pointer transition-all ${activeConversationId === chat.id ? 'bg-primary/5 border-r-4 border-primary' : 'hover:bg-slate-50'}`}
            >
              <div className="relative">
                <img src={chat.imageUrl} alt={chat.name} className="w-12 h-12 rounded-full object-cover" referrerPolicy="no-referrer" />
                {chat.status === 'online' && <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full"></div>}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-baseline mb-1">
                  <h4 className="font-bold text-slate-900 text-sm truncate">{chat.name}</h4>
                  <span className="text-[10px] text-slate-400 font-medium">{chat.time}</span>
                </div>
                <p className="text-xs text-slate-500 truncate">{chat.lastMessage}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="p-6 bg-primary/5 flex items-center justify-between">
          <div>
            <div className="text-[10px] font-bold text-primary uppercase tracking-widest mb-1">TUS CRÉDITOS</div>
            <div className="text-lg font-extrabold text-slate-900">{credits.toFixed(1)} <span className="text-xs font-bold text-primary">pts</span></div>
          </div>
          <div className="w-10 h-10 bg-primary text-white rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
            <CreditCard className="w-5 h-5" />
          </div>
        </div>
      </aside>

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col bg-slate-50 relative">
        {/* Chat Header */}
        <header className="bg-white px-8 py-4 flex items-center justify-between border-b border-primary/10 sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <img src={activeConversation.imageUrl} alt={activeConversation.name} className="w-10 h-10 rounded-full object-cover" referrerPolicy="no-referrer" />
            <div>
              <h3 className="font-bold text-slate-900">{activeConversation.name}</h3>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold text-primary uppercase bg-primary/10 px-2 py-0.5 rounded-full">{activeConversation.subject}</span>
                <span className="text-[10px] text-slate-400 font-medium">• 1 Hora = 1 Crédito</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={handleConfirm}
              disabled={isConfirmed}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-sm shadow-lg transition-all ${
                isConfirmed ? 'bg-emerald-500 text-white shadow-emerald-500/20' : 'bg-primary text-white shadow-primary/20'
              }`}
            >
              <CheckCircle className="w-4 h-4" />
              {isConfirmed ? 'Acuerdo Confirmado' : 'Confirmar Acuerdo'}
            </button>
            <button className="text-slate-400 hover:text-primary transition-all">
              <MoreVertical className="w-5 h-5" />
            </button>
          </div>
        </header>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-8 flex flex-col gap-6">
          <div className="flex justify-center">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-slate-200/50 px-3 py-1 rounded-full">HOY</span>
          </div>

          {activeConversation.messages.map((msg) => (
            <div key={msg.id} className={`flex flex-col ${msg.isMe ? 'items-end' : 'items-start'}`}>
              {!msg.isMe && msg.sender !== 'System' && (
                <div className="flex items-end gap-3 mb-1">
                  <img src={activeConversation.imageUrl} alt="Avatar" className="w-8 h-8 rounded-full object-cover" referrerPolicy="no-referrer" />
                  <span className="text-[10px] text-slate-400 font-bold">{msg.timestamp}</span>
                </div>
              )}
              
              {msg.sender === 'System' ? (
                <div className="bg-emerald-50 text-emerald-700 px-4 py-2 rounded-lg text-xs font-medium border border-emerald-100 self-center my-2">
                  {msg.text}
                </div>
              ) : msg.type === 'location' ? (
                <a 
                  href={msg.location?.mapUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-white p-2 rounded-2xl shadow-sm border border-primary/10 max-w-sm overflow-hidden hover:border-primary transition-all group"
                >
                  <img src="https://picsum.photos/seed/map/400/200" alt="Map" className="w-full h-32 object-cover rounded-xl mb-3" referrerPolicy="no-referrer" />
                  <div className="px-2 pb-2 flex items-center justify-between">
                    <div>
                      <h5 className="font-bold text-slate-900 text-xs group-hover:text-primary transition-colors">Ubicación compartida</h5>
                      <p className="text-[10px] text-slate-500">{msg.location?.address}</p>
                    </div>
                    <div className="w-8 h-8 bg-primary/10 text-primary rounded-lg flex items-center justify-center">
                      <MapPin className="w-4 h-4" />
                    </div>
                  </div>
                </a>
              ) : (
                <div className={`max-w-md px-6 py-4 rounded-2xl text-sm leading-relaxed shadow-sm ${
                  msg.isMe ? 'bg-primary text-white rounded-br-none' : 'bg-white text-slate-700 rounded-bl-none border border-primary/5'
                }`}>
                  {msg.text}
                </div>
              )}
              
              {msg.isMe && (
                <div className="mt-1 flex items-center gap-1">
                  <span className="text-[10px] text-slate-400 font-medium">{msg.timestamp} • Leído</span>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Chat Input */}
        <div className="p-6 bg-white border-t border-primary/10">
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }}
            className="bg-slate-50 rounded-2xl p-2 flex items-center gap-2"
          >
            <button 
              type="button" 
              onClick={handleShareLocation}
              className="p-2 text-slate-400 hover:text-primary transition-all"
              title="Compartir ubicación"
            >
              <MapPin className="w-5 h-5" />
            </button>
            <button type="button" className="p-2 text-slate-400 hover:text-primary transition-all">
              <Paperclip className="w-5 h-5" />
            </button>
            <input 
              type="text" 
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Escribe un mensaje..." 
              className="flex-1 bg-transparent border-none focus:ring-0 text-sm py-2"
            />
            <button 
              type="submit"
              className="w-10 h-10 bg-primary text-white rounded-xl flex items-center justify-center shadow-lg shadow-primary/20 hover:scale-105 transition-all"
            >
              <Send className="w-5 h-5" />
            </button>
          </form>
        </div>
      </main>

      {/* Service Details Sidebar */}
      <aside className="w-72 border-l border-primary/10 bg-white p-6 flex flex-col gap-8">
        <h2 className="font-bold text-slate-900 uppercase tracking-wider text-sm">DETALLES DEL SERVICIO</h2>
        
        <div className="bg-primary/5 rounded-3xl p-6 border border-primary/10">
          <div className="text-[10px] font-bold text-primary uppercase tracking-widest mb-2">SERVICIO ACORDADO</div>
          <h3 className="font-bold text-slate-900 text-lg mb-2">{activeConversation.serviceDetails.title}</h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            {activeConversation.serviceDetails.description}
          </p>
        </div>

        <div className="flex flex-col gap-6">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <Calendar className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">FECHA PROPUESTA</div>
              <div className="text-sm font-bold text-slate-900">{activeConversation.serviceDetails.date}</div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">DURACIÓN ESTIMADA</div>
              <div className="text-sm font-bold text-slate-900">{activeConversation.serviceDetails.duration}</div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <CreditCard className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">COSTO TOTAL</div>
              <div className="text-sm font-bold text-primary">{activeConversation.serviceDetails.cost.toFixed(1)} Créditos</div>
            </div>
          </div>
        </div>

        <div className="mt-auto">
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">PARTICIPANTES</div>
          <div className="flex -space-x-2">
            <img src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=100&q=80" alt="User" className="w-8 h-8 rounded-full border-2 border-white object-cover" referrerPolicy="no-referrer" />
            <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80" alt="User" className="w-8 h-8 rounded-full border-2 border-white object-cover" referrerPolicy="no-referrer" />
          </div>
        </div>
      </aside>
    </div>
  );
};
