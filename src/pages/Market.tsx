import { useState } from 'react';
import { Search, MapPin, TrendingUp, TrendingDown, Bell, Filter } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { cn } from '../lib/utils';
import { useTranslation } from 'react-i18next';

const data = [
  { name: 'Mon', price: 7800 },
  { name: 'Tue', price: 8100 },
  { name: 'Wed', price: 8000 },
  { name: 'Thu', price: 8400 },
  { name: 'Fri', price: 8600 },
  { name: 'Sat', price: 8400 },
  { name: 'Sun', price: 8900 },
];

export default function Market() {
  const [selectedCrop, setSelectedCrop] = useState('Tomatoes');
  const [selectedState, setSelectedState] = useState('Lagos State');
  const [showAlertSet, setShowAlertSet] = useState(false);
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);
  const { t } = useTranslation();

  // Create deterministic pseudo-random variation based on state
  const stateFactor = selectedState.length % 5 + 8; // value between 8 and 12
  const maxPrice = 1000 * stateFactor;
  
  const dynamicData = data.map(d => ({
    ...d,
    price: Math.round((d.price * stateFactor) / 10),
  }));

  const currentPrice = dynamicData[dynamicData.length - 1].price;
  
  return (
    <div className="flex-1 bg-[var(--color-background)] flex">
      {/* Sidebar - Optional filters */}
      <aside className="hidden lg:block w-64 bg-[var(--color-surface)] border-r border-[var(--color-border)] p-6">
        <h3 className="text-xs font-bold uppercase tracking-wider opacity-50 mb-4">{t('market.categories')}</h3>
        <div className="space-y-2">
          {[
            { cat: 'Grains', crop: 'Maize' }, 
            { cat: 'Tubers', crop: 'Cassava' }, 
            { cat: 'Vegetables', crop: 'Tomatoes' }, 
            { cat: 'Fruits', crop: 'Oranges' }, 
            { cat: 'Livestock', crop: 'Poultry' }
          ].map(item => (
            <button 
              key={item.cat} 
              onClick={() => setSelectedCrop(item.crop)}
              className={cn(
                "w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                selectedCrop === item.crop ? "bg-[var(--color-primary)] text-white" : "hover:bg-[var(--color-bg-tint)]"
              )}
            >
              {item.cat}
            </button>
          ))}
        </div>

        <h3 className="text-xs font-bold uppercase tracking-wider opacity-50 mt-8 mb-4">{t('market.location')}</h3>
        <div className="space-y-4">
          <div>
            <select 
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
              className="w-full border border-[var(--color-border)] rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[var(--color-primary)] bg-[var(--color-surface)] shadow-sm dark:bg-[#121413] dark:text-gray-100"
            >
              <optgroup label="North">
                <option>Kano State</option>
                <option>Kaduna State</option>
                <option>Sokoto State</option>
                <option>Borno State</option>
                <option>Bauchi State</option>
                <option>Plateau State</option>
                <option>Benue State</option>
              </optgroup>
              <optgroup label="West">
                <option>Lagos State</option>
                <option>Ogun State</option>
                <option>Oyo State</option>
                <option>Ondo State</option>
                <option>Osun State</option>
                <option>Ekiti State</option>
                <option>Kwara State</option>
              </optgroup>
              <optgroup label="East">
                <option>Enugu State</option>
                <option>Anambra State</option>
                <option>Imo State</option>
                <option>Abia State</option>
                <option>Ebonyi State</option>
                <option>Taraba State</option>
              </optgroup>
              <optgroup label="South">
                <option>Rivers State</option>
                <option>Delta State</option>
                <option>Edo State</option>
                <option>Akwa Ibom State</option>
                <option>Bayelsa State</option>
                <option>Cross River State</option>
              </optgroup>
            </select>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
        <div className="max-w-6xl mx-auto space-y-8">
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-3xl font-heading font-bold">{t('market.title')}</h1>
              <p className="opacity-60 text-sm mt-1">{t('market.subtitle')}</p>
            </div>
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <div className="relative w-full sm:w-64">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 opacity-50 text-[var(--color-text-main)]" />
                <input 
                  type="text" 
                  placeholder={t('market.search')} 
                  className="w-full pl-9 pr-4 py-2 border border-[var(--color-border)] rounded-full text-sm focus:outline-none focus:border-[var(--color-primary)] transition-colors bg-[var(--color-surface)] shadow-sm text-[var(--color-text-main)]"
                />
              </div>
              <button className="p-2 border border-[var(--color-border)] rounded-full bg-[var(--color-surface)] shadow-sm hover:opacity-80 transition-colors sm:hidden">
                <Filter className="w-4 h-4 text-[var(--color-text-main)]" />
              </button>
            </div>
          </div>

          {/* Quick Select & Chart */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-[var(--color-surface)] rounded-[32px] border border-[var(--color-border)] p-6 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="font-heading font-bold text-xl">{selectedCrop} ({t('market.per_bag')})</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-2xl font-mono font-bold text-[var(--color-primary)]">₦ {currentPrice.toLocaleString()}</span>
                    <span className="flex items-center text-xs font-bold text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/30 px-2 py-0.5 rounded-full">
                      <TrendingUp className="w-3 h-3 mr-1" /> +{(stateFactor * 1.5).toFixed(1)}% 7d
                    </span>
                  </div>
                </div>
                <button 
                  onClick={() => { setShowAlertSet(true); setTimeout(() => setShowAlertSet(false), 3000); }}
                  className="flex items-center gap-1 text-xs font-semibold text-[var(--color-primary)] hover:opacity-80 transition-opacity"
                >
                  <Bell className="w-4 h-4" /> {showAlertSet ? t('market.alert_set', 'Alert Set!') : t('market.set_alert', 'Set Alert')}
                </button>
              </div>
              
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={dynamicData}>
                    <defs>
                      <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--color-text-muted)' }} dy={10} />
                    <YAxis dataKey="price" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--color-text-muted)' }} dx={-10} domain={['dataMin - 500', 'dataMax + 500']} />
                    <Tooltip 
                      contentStyle={{ borderRadius: '12px', border: '1px solid var(--color-border)', backgroundColor: 'var(--color-surface)', color: 'var(--color-text-main)', boxShadow: '0 10px 20px rgba(0,0,0,0.1)' }}
                      formatter={(value: number) => [`₦ ${value}`, 'Price']}
                    />
                    <Area type="monotone" dataKey="price" stroke="var(--color-primary)" strokeWidth={3} fillOpacity={1} fill="url(#colorPrice)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-[#2D332E] dark:bg-[#121413] text-white dark:border dark:border-[var(--color-border)] rounded-[32px] p-6 shadow-md shadow-black/10 flex flex-col justify-between">
              <div>
                <h3 className="font-heading font-semibold opacity-60 text-sm uppercase tracking-wider mb-4">{t('market.top_movers')}</h3>
                <div className="space-y-4">
                  <MoverItem name="Maize" price="4,200" trend="up" pct="8.5" />
                  <MoverItem name="Rice (Local)" price="32,000" trend="up" pct="4.2" />
                  <MoverItem name="Cassava" price="2,800" trend="down" pct="2.1" />
                  <MoverItem name="Onions" price="12,500" trend="up" pct="12.0" />
                </div>
              </div>
              <button 
                onClick={() => { setIsGeneratingReport(true); setTimeout(() => setIsGeneratingReport(false), 2000); }}
                className="w-full mt-6 py-3 border border-white/20 rounded-xl text-sm font-semibold hover:bg-white/10 transition-colors text-white"
              >
                {isGeneratingReport ? t('market.generating', 'Generating...') : t('market.view_full')}
              </button>
            </div>
          </div>

          <h3 className="font-heading font-bold text-xl mb-4 mt-12 border-b border-[var(--color-border)] pb-4">{t('market.verified_listings')}</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <ListingCard 
              crop={selectedCrop} location={`Central Market, ${selectedState}`} distance="8km" price={(currentPrice - 200).toLocaleString()} 
              qty="50 bags" farmer="Local Cooperative" score={92} type="sell" t={t}
            />
            <ListingCard 
              crop={selectedCrop} location={`North Trade Hub, ${selectedState}`} distance="15km" price={(currentPrice + 150).toLocaleString()} 
              qty="120 bags" farmer="Independent Farmer" score={89} type="sell" t={t}
            />
            <ListingCard 
              crop="Mixed Produce" location={`Agri Market, ${selectedState}`} distance="22km" price={(currentPrice - 50).toLocaleString()} 
              qty="200 bags" farmer="AgriCorp Seedlings" score={97} type="buy" t={t}
            />
            <ListingCard 
              crop="Tomatoes" location="Jos, Plateau" distance="112km" price="8,400" 
              qty="40 bags" farmer="Ibrahim Farms" score={94} type="sell" t={t}
            />
            <ListingCard 
              crop="Maize" location="Kaduna South" distance="245km" price="4,150" 
              qty="120 bags" farmer="Amina Bio" score={88} type="sell" t={t}
            />
            <ListingCard 
              crop="Rice (Paddy)" location="Makurdi, Benue" distance="310km" price="15,000" 
              qty="200 bags" farmer="Benue Coop" score={98} type="sell" t={t}
            />
          </div>

        </div>
      </div>
    </div>
  );
}

function MoverItem({ name, price, trend, pct }: { name: string, price: string, trend: 'up' | 'down', pct: string }) {
  return (
    <div className="flex justify-between items-center group cursor-pointer text-white">
      <span className="font-medium group-hover:text-[var(--color-primary)] transition-colors">{name}</span>
      <div className="flex flex-col items-end">
        <span className="font-mono text-sm">₦{price}</span>
        <span className={cn(
          "text-[10px] font-bold flex items-center",
          trend === 'up' ? "text-green-400" : "text-red-400"
        )}>
          {trend === 'up' ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
          {pct}%
        </span>
      </div>
    </div>
  );
}

function ListingCard({ crop, location, distance, price, qty, farmer, score, type, t }: any) {
  return (
    <div className="bg-[var(--color-surface)] p-5 rounded-2xl border border-[var(--color-border)] shadow-sm hover:shadow-md transition-all cursor-pointer group">
      <div className="flex justify-between items-start mb-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-primary)] mb-1 block">{t('market.verified')} {type}</span>
          <h4 className="font-heading font-bold text-lg">{crop}</h4>
        </div>
        <div className="bg-[var(--color-bg-tint)] text-[var(--color-primary)] text-xs font-bold px-2 py-1 rounded">
          {qty}
        </div>
      </div>
      
      <div className="flex items-center gap-1 opacity-70 text-sm mb-4">
        <MapPin className="w-4 h-4" /> {location} <span className="mx-1">•</span> {distance}
      </div>

      <div className="flex justify-between items-end border-t border-[var(--color-border)] pt-4">
        <div>
          <p className="text-xs opacity-60">{t('market.posted_by')}</p>
          <div className="flex items-center gap-2 mt-1">
            <span className="font-medium text-sm">{farmer}</span>
            <span className="text-[10px] font-bold bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-1.5 py-0.5 rounded">Score {score}</span>
          </div>
        </div>
        <div className="text-right">
          <p className="font-mono font-bold text-lg">₦{price}</p>
          <p className="text-[10px] opacity-60 uppercase tracking-widest">{t('market.per_bag')}</p>
        </div>
      </div>
    </div>
  );
}
