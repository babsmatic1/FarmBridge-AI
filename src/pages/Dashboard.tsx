import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Leaf, LogOut, TrendingUp, Truck, Users, MessageSquare, LayoutDashboard } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { auth } from '../lib/firebase';
import { signOut } from 'firebase/auth';
import Messages from '../components/Messages';

export default function Dashboard() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'messages'>('overview');

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (user) {
        setUser(user);
      } else {
        navigate('/onboarding');
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  const handleLogout = async () => {
    await signOut(auth);
    navigate('/');
  };

  if (!user) return <div className="p-8 text-center">Loading...</div>;

  return (
    <div className="flex-1 bg-[var(--color-background)] min-h-screen">
      {/* Dashboard Header */}
      <div className="bg-[var(--color-surface)] border-b border-[var(--color-border)] py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-heading font-bold text-[var(--color-text-main)]">
              Welcome back!
            </h1>
            <p className="text-[var(--color-text-muted)] text-sm">{user.email}</p>
          </div>
          
          <div className="flex bg-[var(--color-bg-tint)] rounded-xl p-1 border border-[var(--color-border)]">
             <button
               onClick={() => setActiveTab('overview')}
               className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${activeTab === 'overview' ? 'bg-[var(--color-primary)] text-white shadow' : 'text-[var(--color-text-main)] hover:bg-black/5 dark:hover:bg-white/5'}`}
             >
               <LayoutDashboard className="w-4 h-4" /> Overview
             </button>
             <button
               onClick={() => setActiveTab('messages')}
               className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${activeTab === 'messages' ? 'bg-[var(--color-primary)] text-white shadow' : 'text-[var(--color-text-main)] hover:bg-black/5 dark:hover:bg-white/5'}`}
             >
               <MessageSquare className="w-4 h-4" /> Messages
             </button>
          </div>

          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 text-sm font-semibold text-red-500 hover:text-red-600 transition-colors bg-red-50 dark:bg-red-900/10 px-4 py-2 rounded-xl"
          >
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>
      </div>

      {/* Dashboard Content */}
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8 space-y-8">
        
        {activeTab === 'overview' ? (
          <>
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[24px] p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                   <h3 className="text-sm font-bold uppercase tracking-wider opacity-60">Active Listings</h3>
                   <div className="w-10 h-10 bg-green-50 dark:bg-green-900/30 text-[var(--color-primary)] rounded-full flex items-center justify-center">
                     <Leaf className="w-5 h-5" />
                   </div>
                </div>
                <p className="text-4xl font-heading font-bold text-[var(--color-text-main)]">3</p>
                <p className="text-sm text-[var(--color-text-muted)] mt-2">Tomatoes, Maize, Cassava</p>
              </div>

              <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[24px] p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                   <h3 className="text-sm font-bold uppercase tracking-wider opacity-60">Total Earnings</h3>
                   <div className="w-10 h-10 bg-blue-50 dark:bg-blue-900/30 text-blue-500 rounded-full flex items-center justify-center">
                     <TrendingUp className="w-5 h-5" />
                   </div>
                </div>
                <p className="text-4xl font-mono font-bold text-[var(--color-text-main)]">₦ 450K</p>
                <p className="text-sm text-[var(--color-text-muted)] mt-2">Past 30 days</p>
              </div>

              <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[24px] p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                   <h3 className="text-sm font-bold uppercase tracking-wider opacity-60">Deliveries</h3>
                   <div className="w-10 h-10 bg-orange-50 dark:bg-orange-900/30 text-orange-500 rounded-full flex items-center justify-center">
                     <Truck className="w-5 h-5" />
                   </div>
                </div>
                <p className="text-4xl font-heading font-bold text-[var(--color-text-main)]">1</p>
                <p className="text-sm text-[var(--color-text-muted)] mt-2">In transit (TRK-1250)</p>
              </div>
            </div>

            {/* Action Panel */}
            <div className="bg-[var(--color-bg-tint)] rounded-[24px] p-8 border border-[var(--color-border)] text-center">
              <Leaf className="w-12 h-12 text-[var(--color-primary)] mx-auto mb-4" />
              <h2 className="text-2xl font-heading font-bold mb-2">Ready to list new produce?</h2>
              <p className="text-[var(--color-text-muted)] max-w-lg mx-auto mb-6">Your farm score is high, buyers are looking for fresh vegetables in your area right now.</p>
              <button onClick={() => navigate('/market')} className="bg-[var(--color-primary)] text-white px-6 py-3 rounded-xl font-semibold hover:opacity-90 transition-opacity">
                Go to Market
              </button>
            </div>
          </>
        ) : (
          <Messages />
        )}

      </div>
    </div>
  );
}
