import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { ExploreView } from './components/ExploreView';
import { ProfileView } from './components/ProfileView';
import { ChatView } from './components/ChatView';
import { ActivityView } from './components/ActivityView';

export default function App() {
  const [activeTab, setActiveTab] = useState('explore');
  const [credits, setCredits] = useState(12.5);
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);
  const [globalSearchQuery, setGlobalSearchQuery] = useState('');

  const handleServiceClick = (id: string) => {
    setSelectedServiceId(id);
    setActiveTab('messages');
  };

  const handleConfirmAgreement = (amount: number) => {
    setCredits(prev => prev - amount);
  };

  const renderView = () => {
    switch (activeTab) {
      case 'explore':
        return <ExploreView onServiceClick={handleServiceClick} searchQuery={globalSearchQuery} setSearchQuery={setGlobalSearchQuery} />;
      case 'profile':
        return <ProfileView credits={credits} onAddHours={(h) => setCredits(prev => prev + h)} onViewActivity={() => setActiveTab('activity')} />;
      case 'messages':
        return <ChatView serviceId={selectedServiceId} credits={credits} onConfirm={handleConfirmAgreement} />;
      case 'activity':
        return <ActivityView />;
      default:
        return <ExploreView onServiceClick={handleServiceClick} searchQuery={globalSearchQuery} />;
    }
  };

  return (
    <div className="min-h-screen bg-background-light flex flex-col">
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        searchQuery={globalSearchQuery}
        setSearchQuery={setGlobalSearchQuery}
      />
      <div className="flex-1 flex flex-col">
        {renderView()}
      </div>
    </div>
  );
}



