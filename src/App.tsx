import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Onboarding from './pages/Onboarding';
import Market from './pages/Market';
import Dashboard from './pages/Dashboard';
import Logistics from './pages/Logistics';
import { Sprout, Menu, X } from 'lucide-react';
import { ThemeProvider } from './components/ThemeProvider';
import { ThemeToggle } from './components/ThemeToggle';
import { LanguageSwitcher } from './components/LanguageSwitcher';
import { useTranslation } from 'react-i18next';
import FarmBridgeAI from './components/FarmBridgeAI';

export default function App() {
  const { t, i18n } = useTranslation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLanguageChange = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  return (
    <ThemeProvider defaultTheme="light" storageKey="farmbridge-theme">
      <Router>
        <div className="min-h-screen flex flex-col bg-[var(--color-background)]">
          {/* Navbar */}
          <header className="sticky top-0 z-50 bg-[var(--color-surface)]/80 backdrop-blur-md border-b border-[var(--color-border)]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
              <Link to="/" className="flex items-center gap-2 text-[var(--color-primary)]">
                <Sprout className="w-6 h-6" />
                <span className="font-heading font-bold text-xl tracking-tight text-[var(--color-text-main)]">Farm<span className="text-[var(--color-primary)]">Bridge</span></span>
              </Link>
              <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
                <Link to="/" className="text-[var(--color-text-main)] hover:text-[var(--color-primary)] transition-colors">{t('nav.home')}</Link>
                <Link to="/market" className="text-[var(--color-text-main)] hover:text-[var(--color-primary)] transition-colors">{t('nav.market')}</Link>
                <Link to="/logistics" className="text-[var(--color-text-main)] hover:text-[var(--color-primary)] transition-colors">{t('nav.logistics')}</Link>
              </nav>
              <div className="flex items-center gap-3 sm:gap-4">
                <LanguageSwitcher />
                <ThemeToggle />
                <span className="text-sm font-mono opacity-80 hidden lg:block">USSD: *347#</span>
                <Link 
                  to="/onboarding" 
                  className="bg-[var(--color-primary)] text-white px-5 py-2 rounded-full font-bold text-sm hover:opacity-90 transition-opacity whitespace-nowrap hidden sm:flex"
                >
                  {t('nav.join')}
                </Link>
                <button 
                  className="md:hidden text-[var(--color-text-main)] hover:text-[var(--color-primary)] transition-colors"
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                  {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
              </div>
            </div>
          </header>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden sticky top-16 z-40 bg-[var(--color-surface)] border-b border-[var(--color-border)] shadow-lg py-4 px-4 flex flex-col gap-4">
              <Link 
                to="/" 
                className="text-lg font-medium text-[var(--color-text-main)] hover:text-[var(--color-primary)] transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {t('nav.home')}
              </Link>
              <Link 
                to="/market" 
                className="text-lg font-medium text-[var(--color-text-main)] hover:text-[var(--color-primary)] transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {t('nav.market')}
              </Link>
              <Link 
                to="/logistics" 
                className="text-lg font-medium text-[var(--color-text-main)] hover:text-[var(--color-primary)] transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {t('nav.logistics')}
              </Link>
              <div className="pt-2 border-t border-[var(--color-border)]">
                <Link 
                  to="/onboarding" 
                  className="bg-[var(--color-primary)] text-white px-5 py-3 rounded-full font-bold text-base flex justify-center hover:opacity-90 transition-opacity"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {t('nav.join')}
                </Link>
              </div>
            </div>
          )}

          {/* Main Content */}
          <main className="flex-1 flex flex-col">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/onboarding" element={<Onboarding />} />
              <Route path="/market" element={<Market />} />
              <Route path="/logistics" element={<Logistics />} />
              <Route path="/dashboard" element={<Dashboard />} />
            </Routes>
          </main>

          {/* Footer */}
          <footer className="bg-[#2D332E] dark:bg-[#121413] text-white py-12 mt-auto border-t border-transparent dark:border-[var(--color-border)]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
              <div>
                <div className="flex items-center gap-2 text-white mb-4">
                  <Sprout className="w-6 h-6" />
                  <span className="font-heading font-bold text-xl tracking-tight">Farm<span className="text-[var(--color-primary)]">Bridge</span></span>
                </div>
                <p className="text-sm opacity-70">
                  {t('footer.slogan')}
                </p>
              </div>
              <div>
                <h4 className="font-heading font-bold mb-4 opacity-50 text-sm uppercase tracking-wider text-white">{t('footer.platform')}</h4>
                <ul className="space-y-2 text-sm opacity-80 text-white">
                  <li><Link to="/market" className="hover:text-[var(--color-primary)]">Marketplace</Link></li>
                  <li><Link to="/advisory" className="hover:text-[var(--color-primary)]">Crop Advisory</Link></li>
                  <li><Link to="/logistics" className="hover:text-[var(--color-primary)]">Cold-Chain Logistics</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-heading font-bold mb-4 opacity-50 text-sm uppercase tracking-wider text-white">{t('footer.access')}</h4>
                <ul className="space-y-2 text-sm opacity-80 text-white">
                  <li><span className="font-mono bg-white/10 px-2 py-0.5 rounded text-xs">*347#</span> USSD</li>
                  <li>WhatsApp Bot</li>
                  <li>Farmer Cooperatives</li>
                </ul>
              </div>
              <div>
                <h4 className="font-heading font-bold mb-4 opacity-50 text-sm uppercase tracking-wider text-white">{t('footer.lang')}</h4>
                <ul className="space-y-2 text-sm opacity-80 flex flex-wrap gap-2 text-white">
                  <li onClick={() => handleLanguageChange('en')} className="bg-white/10 px-3 py-1 rounded-full cursor-pointer hover:bg-[var(--color-primary)] transition-colors">English</li>
                  <li onClick={() => handleLanguageChange('ha')} className="bg-white/10 px-3 py-1 rounded-full cursor-pointer hover:bg-[var(--color-primary)] transition-colors">Hausa</li>
                  <li onClick={() => handleLanguageChange('yo')} className="bg-white/10 px-3 py-1 rounded-full cursor-pointer hover:bg-[var(--color-primary)] transition-colors">Yoruba</li>
                  <li onClick={() => handleLanguageChange('ig')} className="bg-white/10 px-3 py-1 rounded-full cursor-pointer hover:bg-[var(--color-primary)] transition-colors">Igbo</li>
                  <li onClick={() => handleLanguageChange('pid')} className="bg-white/10 px-3 py-1 rounded-full cursor-pointer hover:bg-[var(--color-primary)] transition-colors">Pidgin</li>
                </ul>
              </div>
            </div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-white/10 text-center text-sm opacity-50">
              <p>&copy; {new Date().getFullYear()} FarmBridge. All rights reserved.</p>
            </div>
          </footer>
          <FarmBridgeAI />
        </div>
      </Router>
    </ThemeProvider>
  );
}
