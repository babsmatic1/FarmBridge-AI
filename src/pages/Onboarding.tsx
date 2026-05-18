import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sprout, CheckCircle2, ChevronRight, Phone, LeafyGreen, ShieldCheck } from 'lucide-react';
import { cn } from '../lib/utils';
import { useTranslation } from 'react-i18next';
import { auth, db } from '../lib/firebase';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';

type Step = 'language' | 'identity' | 'farm' | 'crops' | 'verify' | 'done';
const STEPS: Step[] = ['language', 'identity', 'farm', 'crops', 'verify', 'done'];

export default function Onboarding() {
  const [stepIndex, setStepIndex] = useState(0);
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();
  const currentStep = STEPS[stepIndex];
  const { t } = useTranslation();

  const handleNext = async () => {
    if (currentStep === 'identity') {
      if (!formData.name || !formData.email || !formData.password) {
        setError('Please fill in all required fields');
        return;
      }
    }
    
    if (currentStep === 'done') {
      setLoading(true);
      setError('');
      try {
        const userCred = await createUserWithEmailAndPassword(auth, formData.email, formData.password);
        await updateProfile(userCred.user, { displayName: formData.name });
        
        // Save initial user profile placeholder
        await setDoc(doc(db, 'users', userCred.user.uid), {
           name: formData.name,
           phone: formData.phone,
           email: formData.email,
           createdAt: new Date().toISOString()
        });
        
        navigate('/dashboard');
      } catch (err: any) {
        setError(err.message || 'Failed to create account');
      } finally {
        setLoading(false);
      }
      return;
    }

    if (stepIndex < STEPS.length - 1) {
      setError('');
      setStepIndex(stepIndex + 1);
    }
  };

  return (
    <div className="flex-1 bg-[var(--color-background)] flex flex-col items-center justify-center py-12 px-4 sm:px-6">
      
      {/* Progress Header */}
      <div className="w-full max-w-2xl mb-8 flex justify-between items-center relative">
        <div className="absolute left-0 top-1/2 -mt-[1px] w-full h-[2px] bg-black/10 dark:bg-white/10 -z-10"></div>
        <div 
          className="absolute left-0 top-1/2 -mt-[1px] h-[2px] bg-[var(--color-primary)] -z-10 transition-all duration-500"
          style={{ width: `${(stepIndex / (STEPS.length - 1)) * 100}%` }}
        ></div>
        
        {STEPS.map((step, idx) => {
          const isActive = idx === stepIndex;
          const isPast = idx < stepIndex;
          return (
            <div key={idx} className="flex flex-col items-center justify-center group gap-2">
              <div className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-colors",
                isActive ? "bg-[var(--color-surface)] border-[var(--color-primary)] text-[var(--color-primary)]" : 
                isPast ? "bg-[var(--color-primary)] border-[var(--color-primary)] text-white" : 
                "bg-[var(--color-surface)] border-[var(--color-border)] text-[var(--color-text-main)] opacity-40"
              )}>
                {isPast ? <CheckCircle2 className="w-5 h-5" /> : idx + 1}
              </div>
              <span className={cn(
                "text-xs font-heading font-semibold uppercase tracking-wider",
                isActive ? "text-[var(--color-primary)]" : 
                isPast ? "text-[var(--color-text-main)]" : 
                "text-[var(--color-text-muted)] opacity-50"
              )}>
                {step}
              </span>
            </div>
          )
        })}
      </div>

      <div className="w-full max-w-xl bg-[var(--color-surface)] rounded-[32px] shadow-sm border border-[var(--color-border)] p-8 sm:p-10">
        <div className="flex flex-col items-center text-center mb-8">
          <div className="w-12 h-12 bg-[var(--color-bg-tint)] rounded-2xl flex items-center justify-center mb-4">
            <Sprout className="w-6 h-6 text-[var(--color-primary)]" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-heading font-bold mb-2">
            {currentStep === 'language' && t('onboarding.welcome')}
            {currentStep === 'identity' && t('onboarding.identity')}
            {currentStep === 'farm' && t('onboarding.farm')}
            {currentStep === 'crops' && t('onboarding.crops')}
            {currentStep === 'verify' && t('onboarding.verify')}
            {currentStep === 'done' && t('onboarding.done')}
          </h2>
          <p className="text-sm opacity-60">
            {currentStep === 'language' && t('onboarding.welcome_sub')}
            {currentStep === 'identity' && t('onboarding.identity_sub')}
            {currentStep === 'farm' && t('onboarding.farm_sub')}
            {currentStep === 'crops' && t('onboarding.crops_sub')}
            {currentStep === 'verify' && t('onboarding.verify_sub')}
            {currentStep === 'done' && t('onboarding.done_sub')}
          </p>
        </div>

        {/* Dynamic Content */}
        <div className="min-h-[200px] flex flex-col justify-center">
          {currentStep === 'language' && <LanguageStep />}
          {currentStep === 'identity' && <IdentityStep data={formData} update={(d: any) => setFormData({...formData, ...d})} />}
          {currentStep === 'farm' && <FarmStep />}
          {currentStep === 'crops' && <CropsStep />}
          {currentStep === 'verify' && <VerifyStep />}
          {currentStep === 'done' && <DoneStep />}
        </div>

        <div className="mt-8">
          {error && <p className="text-red-500 text-sm font-semibold mb-4 text-center">{error}</p>}
          <button 
            disabled={loading}
            onClick={handleNext}
            className="w-full bg-[var(--color-text-main)] text-[var(--color-surface)] py-4 rounded-xl font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading ? 'Processing...' : (currentStep === 'done' ? t('onboarding.go_dashboard') : t('onboarding.continue'))} <ChevronRight className="w-5 h-5" />
          </button>

          {currentStep === 'language' && (
            <div className="mt-6 pt-6 border-t border-[var(--color-border)] text-center">
              <p className="text-xs opacity-60 mb-3">{t('onboarding.continue_ussd')}</p>
              <div className="bg-[var(--color-bg-tint)] text-[var(--color-primary)] font-mono py-3 rounded-lg border border-[var(--color-primary)]/20 font-bold tracking-widest text-lg flex items-center justify-center gap-2">
                <Phone className="w-5 h-5" /> *347#
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Sub-components for steps to keep it clean

function LanguageStep() {
  const languages = ['English', 'Hausa', 'Yoruba', 'Igbo', 'Pidgin'];
  const [selected, setSelected] = useState('English');
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
      {languages.map(lang => (
        <button
          key={lang}
          onClick={() => setSelected(lang)}
          className={cn(
            "py-3 px-4 rounded-xl font-medium text-sm transition-all border",
            selected === lang 
              ? "border-[var(--color-primary)] bg-[var(--color-primary)]/10 text-[var(--color-primary)]" 
              : "border-[var(--color-border)] hover:border-[var(--color-text-main)] hover:bg-[var(--color-background)] hover:text-[var(--color-text-main)]"
          )}
        >
          {lang}
        </button>
      ))}
    </div>
  );
}

function IdentityStep({ data, update }: { data: any, update: any }) {
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wide opacity-60 mb-2">Full Name *</label>
        <input value={data.name} onChange={e => update({name: e.target.value})} type="text" placeholder="e.g. Ibrahim Musa" className="w-full border border-[var(--color-border)] rounded-xl px-4 py-3 focus:outline-none focus:border-[var(--color-primary)] transition-colors bg-[var(--color-surface)]" />
      </div>
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wide opacity-60 mb-2">Email Address *</label>
        <input value={data.email} onChange={e => update({email: e.target.value})} type="email" placeholder="name@example.com" className="w-full border border-[var(--color-border)] rounded-xl px-4 py-3 focus:outline-none focus:border-[var(--color-primary)] transition-colors bg-[var(--color-surface)]" />
      </div>
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wide opacity-60 mb-2">Phone Number</label>
        <input value={data.phone} onChange={e => update({phone: e.target.value})} type="tel" placeholder="080..." className="w-full border border-[var(--color-border)] rounded-xl px-4 py-3 focus:outline-none focus:border-[var(--color-primary)] transition-colors bg-[var(--color-surface)] font-mono" />
      </div>
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wide opacity-60 mb-2">Password *</label>
        <input value={data.password} onChange={e => update({password: e.target.value})} type="password" placeholder="Create a secure password" className="w-full border border-[var(--color-border)] rounded-xl px-4 py-3 focus:outline-none focus:border-[var(--color-primary)] transition-colors bg-[var(--color-surface)]" />
      </div>
    </div>
  );
}

function FarmStep() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wide opacity-60 mb-2">State</label>
          <select className="w-full border border-[var(--color-border)] rounded-xl px-4 py-3 focus:outline-none focus:border-[var(--color-primary)] transition-colors bg-[var(--color-surface)] appearance-none text-[var(--color-text-main)]">
            <option>Kano State</option>
            <option>Benue State</option>
            <option>Ogun State</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wide opacity-60 mb-2">LGA</label>
          <input type="text" placeholder="LGA" className="w-full border border-[var(--color-border)] rounded-xl px-4 py-3 focus:outline-none focus:border-[var(--color-primary)] transition-colors bg-[var(--color-surface)]" />
        </div>
      </div>
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wide opacity-60 mb-2">Farm Size (Hectares)</label>
        <div className="flex gap-2 items-center">
          <input type="range" min="1" max="50" className="w-full accent-[var(--color-primary)]" />
          <span className="font-mono text-sm opacity-80 min-w-[30px]">10</span>
        </div>
      </div>
    </div>
  );
}

function CropsStep() {
  const crops = ['Tomatoes', 'Maize', 'Rice', 'Cassava', 'Yam', 'Sorghum'];
  const [selected, setSelected] = useState<string[]>(['Maize']);
  
  const toggle = (c: string) => setSelected(prev => prev.includes(c) ? prev.filter(x => x !== c) : [...prev, c]);

  return (
    <div className="flex flex-wrap gap-2 justify-center">
      {crops.map(crop => (
        <button
          key={crop}
          onClick={() => toggle(crop)}
          className={cn(
            "py-2 px-4 rounded-full font-medium text-sm flex items-center gap-2 transition-all border",
            selected.includes(crop)
              ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-[var(--color-surface)] shadow-md shadow-[var(--color-primary)]/20" 
              : "border-[var(--color-border)] hover:border-[var(--color-primary)] hover:text-[var(--color-text-main)]"
          )}
        >
          {selected.includes(crop) && <LeafyGreen className="w-4 h-4" />}
          {crop}
        </button>
      ))}
    </div>
  );
}

function VerifyStep() {
  return (
    <div className="text-center space-y-6">
      <div className="inline-flex w-16 h-16 bg-blue-50 dark:bg-blue-900/30 text-blue-500 dark:text-blue-400 rounded-full items-center justify-center">
        <ShieldCheck className="w-8 h-8" />
      </div>
      <p className="text-sm opacity-80 mb-4">We've sent a 6-digit code to your phone number via SMS/WhatsApp.</p>
      <div className="flex justify-center gap-2">
        {[1,2,3,4,5,6].map(i => (
          <input key={i} type="text" maxLength={1} className="w-12 h-14 text-center text-xl font-mono font-bold border border-[var(--color-border)] rounded-lg focus:outline-none focus:border-[var(--color-primary)] focus:ring-2 ring-[var(--color-primary)]/20 bg-[var(--color-surface)] text-[var(--color-text-main)]" />
        ))}
      </div>
    </div>
  );
}

function DoneStep() {
  return (
    <div className="text-center space-y-4">
      <div className="relative inline-block">
        <svg className="w-32 h-32 transform -rotate-90">
           <circle cx="64" cy="64" r="56" fill="transparent" stroke="currentColor" className="text-[var(--color-bg-tint)]" strokeWidth="12" />
           <circle cx="64" cy="64" r="56" fill="transparent" stroke="currentColor" className="text-[var(--color-primary)]" strokeWidth="12" strokeDasharray="351.858" strokeDashoffset="80" strokeLinecap="round" />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-heading font-black text-[var(--color-primary)]">78</span>
          <span className="text-[10px] font-bold uppercase tracking-wider opacity-50">Score</span>
        </div>
      </div>
      <div className="bg-[var(--color-bg-tint)] p-4 rounded-xl text-left border border-[var(--color-primary)]/20">
        <h4 className="font-bold text-sm text-[var(--color-primary)] mb-1">Your FarmScore is Initialized</h4>
        <p className="text-xs opacity-80 leading-relaxed text-[var(--color-text-main)]">Based on your farm size and location, you have a baseline score of 78. Complete a successful sale to unlock harvest loans and microfinance features.</p>
      </div>
    </div>
  );
}
