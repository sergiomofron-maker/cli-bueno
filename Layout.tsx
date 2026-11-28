import React from 'react';
import { Calendar as CalendarIcon, ShoppingCart, LogOut, Archive, History, Utensils } from 'lucide-react';
import { mockDb } from './mockDb';

interface LayoutProps {
  activeTab: 'calendar' | 'shopping' | 'inventory' | 'history' | 'meals';
  setActiveTab: (tab: 'calendar' | 'shopping' | 'inventory' | 'history' | 'meals') => void;
  onLogout: () => void;
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ activeTab, setActiveTab, onLogout, children }) => {
  const handleLogout = async () => {
    await mockDb.auth.signOut();
    onLogout();
  };

  return (
    <div className="min-h-dvh w-full overflow-x-hidden bg-gray-50 relative">
      <header className="bg-white px-4 py-3 border-b flex justify-between items-center sticky top-0 z-10">
        <h1 className="text-lg font-bold text-orange-600 flex items-center gap-2">
          📋 CLI
        </h1>
        <button onClick={handleLogout} className="text-gray-400 hover:text-gray-600">
          <LogOut size={20} />
        </button>
      </header>

      <main className="min-h-[calc(100dvh-64px)] pb-[calc(6rem+env(safe-area-inset-bottom))]">{children}</main>

      <nav className="fixed inset-x-0 bottom-0 w-full bg-white/95 backdrop-blur border-t border-gray-200 flex justify-around px-1 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] z-20 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
        <button
          onClick={() => setActiveTab('calendar')}
          className={`flex min-w-0 flex-1 flex-col items-center gap-1 px-0.5 ${
            activeTab === 'calendar' ? 'text-orange-600' : 'text-gray-400 hover:text-gray-600'
          }`}
        >
          <CalendarIcon size={22} strokeWidth={activeTab === 'calendar' ? 2.5 : 2} />
          <span className="text-[10px] leading-3 font-medium">Calendario</span>
        </button>

        <button
          onClick={() => setActiveTab('shopping')}
          className={`flex min-w-0 flex-1 flex-col items-center gap-1 px-0.5 ${
            activeTab === 'shopping' ? 'text-orange-600' : 'text-gray-400 hover:text-gray-600'
          }`}
        >
          <ShoppingCart size={22} strokeWidth={activeTab === 'shopping' ? 2.5 : 2} />
          <span className="text-[10px] leading-3 font-medium">Compra</span>
        </button>

        <button
          onClick={() => setActiveTab('inventory')}
          className={`flex min-w-0 flex-1 flex-col items-center gap-1 px-0.5 ${
            activeTab === 'inventory' ? 'text-orange-600' : 'text-gray-400 hover:text-gray-600'
          }`}
        >
          <Archive size={22} strokeWidth={activeTab === 'inventory' ? 2.5 : 2} />
          <span className="text-[10px] leading-3 font-medium">Inventario</span>
        </button>

        <button
          onClick={() => setActiveTab('history')}
          className={`flex min-w-0 flex-1 flex-col items-center gap-1 px-0.5 ${
            activeTab === 'history' ? 'text-orange-600' : 'text-gray-400 hover:text-gray-600'
          }`}
        >
          <History size={22} strokeWidth={activeTab === 'history' ? 2.5 : 2} />
          <span className="text-[10px] leading-3 font-medium">Historial</span>
        </button>

        <button onClick={() => setActiveTab('meals')} className={`flex min-w-0 flex-1 flex-col items-center gap-1 px-0.5 ${activeTab === 'meals' ? 'text-orange-600' : 'text-gray-400 hover:text-gray-600'}`}>
          <Utensils size={22} strokeWidth={activeTab === 'meals' ? 2.5 : 2} />
          <span className="text-[10px] leading-3 font-medium">Comidas</span>
        </button>
      </nav>
    </div>
  );
};

export default Layout;
