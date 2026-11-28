import React, { useState, useEffect } from 'react';
import Login from './Login';
import Calendar from './Calendar';
import ShoppingList from './ShoppingList';
import Inventory from './Inventory';
import History from './History';
import ManualMeals from './ManualMeals';
import Layout from './Layout';
import { mockDb } from './mockDb';
import { User } from './types';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'calendar' | 'shopping' | 'inventory' | 'history' | 'meals'>('calendar');
  const [calendarWeekOffset, setCalendarWeekOffset] = useState<0 | 1>(0);

  useEffect(() => {
    checkUser();
  }, []);

  useEffect(() => {
    if (!user) return;
    mockDb.weeklyHistory.syncOnAppOpen(user.id, new Date());
  }, [user]);

  const checkUser = () => {
    const u = mockDb.auth.getUser();
    setUser(u);
    setLoading(false);
  };

  if (loading) return null;

  return (
    <HashRouter>
      {!user ? (
        <Login onLogin={checkUser} />
      ) : (
        <Layout activeTab={activeTab} setActiveTab={setActiveTab} onLogout={() => setUser(null)}>
          {activeTab === 'calendar' ? (
            <Calendar
              userId={user.id}
              weekOffset={calendarWeekOffset}
              onWeekOffsetChange={setCalendarWeekOffset}
            />
          ) : activeTab === 'shopping' ? (
            <ShoppingList userId={user.id} />
          ) : activeTab === 'history' ? (
            <History userId={user.id} />
          ) : activeTab === 'meals' ? (
            <ManualMeals userId={user.id} />
          ) : (
            <Inventory userId={user.id} />
          )}
        </Layout>
      )}
    </HashRouter>
  );
};

export default App;
