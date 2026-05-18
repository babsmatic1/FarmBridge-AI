import { MapPin, Truck, ChevronRight, ShieldCheck, ThermometerSnowflake, Package } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useState } from 'react';

export default function Logistics() {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState<'request' | 'track'>('request');
  const [quoteCalculated, setQuoteCalculated] = useState(false);
  const [trackingStatus, setTrackingStatus] = useState(false);
  const [trackingId, setTrackingId] = useState('');

  return (
    <div className="flex-1 bg-[var(--color-background)] py-12 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="text-center">
          <h2 className="text-sm font-bold uppercase tracking-widest text-[var(--color-primary)] mb-3">FarmBridge Logistics</h2>
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6 text-[var(--color-text-main)]">Cold-Chain Network</h1>
          <p className="text-lg text-[var(--color-text-muted)] max-w-2xl mx-auto">Book reliable, refrigerated transportation for your agricultural produce. Reduce post-harvest loss and reach buyers faster.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-2">
            <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[32px] p-6 sm:p-8 shadow-sm">
              <div className="flex gap-4 border-b border-[var(--color-border)] pb-6 mb-6">
                <button 
                  onClick={() => setActiveTab('request')}
                  className={`flex-1 py-3 text-center rounded-xl font-bold transition-all ${activeTab === 'request' ? 'bg-[var(--color-primary)] text-white' : 'bg-[var(--color-bg-tint)] text-[var(--color-text-main)] hover:bg-black/5 dark:hover:bg-white/5'}`}
                >
                  Request Truck
                </button>
                <button 
                  onClick={() => setActiveTab('track')}
                  className={`flex-1 py-3 text-center rounded-xl font-bold transition-all ${activeTab === 'track' ? 'bg-[var(--color-primary)] text-white' : 'bg-[var(--color-bg-tint)] text-[var(--color-text-main)] hover:bg-black/5 dark:hover:bg-white/5'}`}
                >
                  Track Delivery
                </button>
              </div>

              {activeTab === 'request' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wide opacity-60 mb-2">Pickup Location</label>
                      <div className="relative">
                        <MapPin className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 opacity-50 text-[var(--color-text-main)]" />
                        <input type="text" placeholder="Select farm or state..." className="w-full pl-12 pr-4 py-4 border border-[var(--color-border)] rounded-xl focus:outline-none focus:border-[var(--color-primary)] bg-transparent text-[var(--color-text-main)] transition-colors" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wide opacity-60 mb-2">Drop-off Hub</label>
                      <div className="relative">
                        <Package className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 opacity-50 text-[var(--color-text-main)]" />
                        <select className="w-full pl-12 pr-4 py-4 border border-[var(--color-border)] rounded-xl focus:outline-none focus:border-[var(--color-primary)] bg-[var(--color-surface)] text-[var(--color-text-main)] transition-colors appearance-none">
                          <option>Lagos Central Hub</option>
                          <option>Kano Regional Hub</option>
                          <option>Enugu Distribution Center</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wide opacity-60 mb-2">Produce Type & Quantity</label>
                    <div className="flex gap-4">
                      <select className="w-1/2 lg:w-2/3 px-4 py-4 border border-[var(--color-border)] rounded-xl focus:outline-none focus:border-[var(--color-primary)] bg-[var(--color-surface)] text-[var(--color-text-main)] transition-colors appearance-none">
                        <option>Tomatoes (Requires Cooling)</option>
                        <option>Onions (Dry)</option>
                        <option>Maize (Dry)</option>
                        <option>Leafy Greens (Intense Cooling)</option>
                      </select>
                      <input type="number" placeholder="No. of bags" className="w-1/2 lg:w-1/3 px-4 py-4 border border-[var(--color-border)] rounded-xl focus:outline-none focus:border-[var(--color-primary)] bg-transparent text-[var(--color-text-main)] transition-colors" />
                    </div>
                  </div>

                  <div className="p-4 bg-blue-50 dark:bg-blue-900/20 text-blue-800 dark:text-blue-300 rounded-xl flex gap-3 text-sm">
                    <ThermometerSnowflake className="w-5 h-5 shrink-0 mt-0.5" />
                    <p>Based on your selected produce, a temperature-controlled <strong>refrigerated truck (2°C - 5°C)</strong> will be dispatched to prevent spoilage.</p>
                  </div>

                  <button 
                    onClick={() => { setQuoteCalculated(true); setTimeout(() => setQuoteCalculated(false), 5000); }}
                    className="w-full bg-[var(--color-primary)] text-white py-4 rounded-xl font-bold hover:opacity-90 transition-opacity mt-4"
                  >
                    {quoteCalculated ? 'Quote: ₦45,000 (Dispatching driver...)' : 'Calculate Quote'}
                  </button>
                </div>
              )}

              {activeTab === 'track' && (
                <div className="space-y-6 text-center py-8">
                   <div className="max-w-xs mx-auto mb-6 relative">
                     <input 
                       type="text" 
                       value={trackingId}
                       onChange={(e) => {
                         setTrackingId(e.target.value);
                         setTrackingStatus(false);
                       }}
                       placeholder="Enter tracking ID (e.g. TRK-892)" 
                       className="w-full pl-4 pr-12 py-4 border border-[var(--color-border)] rounded-xl focus:outline-none focus:border-[var(--color-primary)] bg-transparent text-[var(--color-text-main)] transition-colors font-mono text-center uppercase" 
                     />
                     <button 
                       onClick={() => setTrackingStatus(true)}
                       className="absolute right-2 top-2 bottom-2 bg-[var(--color-primary)] text-white px-4 rounded-lg hover:opacity-90"
                     >
                       <ChevronRight className="w-5 h-5" />
                     </button>
                   </div>
                   
                   {trackingStatus ? (
                     <div className="text-left mt-8 p-6 border border-[var(--color-border)] rounded-2xl bg-[var(--color-surface)] shadow-sm max-w-sm mx-auto">
                       <h4 className="font-bold mb-6 font-mono text-[var(--color-primary)] border-b border-[var(--color-border)] pb-2">{trackingId.toUpperCase() || 'TRK-1250'} Status</h4>
                       <div className="space-y-4">
                         <div className="flex items-center gap-3">
                           <div className="w-8 h-8 rounded-full bg-green-100 dark:bg-green-900/30 text-green-600 flex items-center justify-center shrink-0">✓</div>
                           <div>
                             <p className="font-bold text-sm">Picked up from Jos</p>
                             <p className="text-xs opacity-60">Today, 08:30 AM</p>
                           </div>
                         </div>
                         <div className="w-px h-6 bg-[var(--color-border)] ml-4"></div>
                         <div className="flex items-center gap-3">
                           <div className="w-8 h-8 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center shrink-0">
                             <Truck className="w-4 h-4" />
                           </div>
                           <div>
                             <p className="font-bold text-sm">In Transit (Kaduna Expressway)</p>
                             <p className="text-xs opacity-60">Current Temp: 3.2°C</p>
                           </div>
                         </div>
                         <div className="w-px h-6 bg-[var(--color-border)] ml-4"></div>
                         <div className="flex items-center gap-3">
                           <div className="w-8 h-8 rounded-full bg-[var(--color-bg-tint)] text-[var(--color-text-main)] flex items-center justify-center shrink-0 opacity-50">
                             <MapPin className="w-4 h-4" />
                           </div>
                           <div className="opacity-50">
                             <p className="font-bold text-sm">Estimated Delivery (Lagos Hub)</p>
                             <p className="text-xs">Tomorrow, 14:00 PM</p>
                           </div>
                         </div>
                       </div>
                     </div>
                   ) : (
                     <p className="text-sm opacity-60">
                       Try entering <span className="font-mono bg-[var(--color-bg-tint)] px-1 rounded cursor-pointer hover:opacity-80 transition-opacity" onClick={() => { setTrackingId('TRK-1250'); setTrackingStatus(true); }}>TRK-1250</span> from your recent tomato dispatch.
                     </p>
                   )}
                </div>
              )}
            </div>
          </div>

          <div className="space-y-6">
             <div className="bg-[#2D332E] dark:bg-[#121413] text-white p-8 rounded-[32px] shadow-lg">
               <h3 className="font-heading font-bold text-xl mb-4">Why our network?</h3>
               <ul className="space-y-4">
                 <li className="flex items-start gap-3">
                   <ThermometerSnowflake className="w-5 h-5 text-[var(--color-primary)] shrink-0 mt-0.5" />
                   <div>
                     <span className="font-bold block">Cold-Chain Guaranteed</span>
                     <span className="text-sm opacity-70">Real-time temperature tracking during transit.</span>
                   </div>
                 </li>
                 <li className="flex items-start gap-3">
                   <ShieldCheck className="w-5 h-5 text-[var(--color-accent)] shrink-0 mt-0.5" />
                   <div>
                     <span className="font-bold block">Fully Insured</span>
                     <span className="text-sm opacity-70">Goods are insured against spoilage and accidents.</span>
                   </div>
                 </li>
                 <li className="flex items-start gap-3">
                   <Truck className="w-5 h-5 text-gray-300 shrink-0 mt-0.5" />
                   <div>
                     <span className="font-bold block">Verified Drivers</span>
                     <span className="text-sm opacity-70">Vetted logistics partners across 36 states.</span>
                   </div>
                 </li>
               </ul>
             </div>

             <div className="border border-[var(--color-border)] bg-[var(--color-surface)] p-6 rounded-[32px] flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest opacity-60 block mb-1">Active Deliveries</span>
                  <span className="text-3xl font-mono font-bold text-[var(--color-primary)]">1,248</span>
                </div>
                <div className="w-12 h-12 bg-[var(--color-bg-tint)] rounded-full flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-[var(--color-primary)]" />
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
