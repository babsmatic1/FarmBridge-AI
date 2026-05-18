import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Leaf, TrendingUp, Truck, ShieldCheck, MapPin, Quote, Star, CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

import AminaImg from '../assets/images/regenerated_image_1779081245261.png';
import SilasImg from '../assets/images/regenerated_image_1779081248754.jpg';
import IfeanyiImg from '../assets/images/regenerated_image_1779111180440.jpg';
import FavourImg from '../assets/images/regenerated_image_1779111206797.jpg';
import DeestinctImg from '../assets/images/regenerated_image_1779111210761.png';

const TESTIMONIALS = [
  {
    quote: "Before FarmBridge, I lost a third of my tomatoes on the road to Lagos. Now, a cold-chain truck picks them up right from my farm in Jos, and the money is in my account the same day.",
    name: "Amina Bello",
    role: "Tomato Farmer, Plateau State",
    image: AminaImg
  },
  {
    quote: "The direct market access has changed my life. I no longer rely on middlemen who dictate prices. FarmBridge gives me control over my own harvest.",
    name: "Chukwudi Eze",
    role: "Cassava Farmer, Enugu State",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=300"
  },
  {
    quote: "Since I started using the AI Crop Advisory, my yam yield has increased by 40%. The planting calendar is a game changer for erratic weather.",
    name: "Oluwaseun Adebayo",
    role: "Yam Farmer, Oyo State",
    image: "https://images.unsplash.com/photo-1531384441138-2736e62e0919?auto=format&fit=crop&q=80&w=300"
  }
];

export default function Home() {
  const { t } = useTranslation();
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative py-24 px-4 sm:px-6 lg:px-8 bg-[var(--color-primary)] dark:bg-[#1A2515] overflow-hidden border-b dark:border-[var(--color-border)]"
      >
        {/* Abstract Nature Pattern Overlay */}
        <div className="absolute right-[-40px] bottom-[-80px] opacity-10 pointer-events-none">
          <svg width="400" height="400" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M100 20C100 20 140 60 140 100C140 140 100 180 100 180C100 180 60 140 60 100C60 60 100 20 100 20Z" fill="white"/>
            <path d="M160 60C160 60 190 90 190 120C190 150 160 180 160 180C160 180 130 150 130 120C130 90 160 60 160 60Z" fill="white"/>
          </svg>
        </div>
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          <div>
            <span className="inline-block py-1 px-3 rounded-full bg-white/20 text-white text-xs font-bold tracking-widest uppercase mb-6 backdrop-blur-sm border border-white/20">{t('home.empowering', 'Empowering Nigerian Farmers')}</span>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-heading font-extrabold text-white leading-[1.1] tracking-tight mb-6" dangerouslySetInnerHTML={{ __html: t('home.title') }} />
            <p className="text-lg sm:text-xl text-white opacity-90 mb-8 max-w-lg">
              {t('home.subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/onboarding" className="bg-[var(--color-accent)] text-white px-8 py-4 rounded-full font-bold text-lg flex items-center justify-center gap-2 hover:opacity-90 transition-all shadow-lg">
                {t('home.join_farmer')} <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/market" className="bg-white/10 text-white border border-white/20 px-8 py-4 rounded-full font-bold text-lg flex items-center justify-center gap-2 hover:bg-white/20 backdrop-blur-sm transition-all shadow-sm">
                {t('home.explore_market')}
              </Link>
            </div>
            
            <div className="mt-10 flex flex-wrap items-center gap-6 text-sm font-mono text-white opacity-80">
              <span className="flex items-center gap-2"><ShieldCheck className="w-5 h-5 text-[var(--color-accent)]" /> {t('home.escrow')}</span>
              <span className="flex items-center gap-2"><MapPin className="w-5 h-5 text-[var(--color-accent)]" /> {t('home.states')}</span>
            </div>
          </div>
          
          <div className="relative h-[400px] sm:h-[500px] lg:h-[600px] rounded-[32px] overflow-hidden shadow-2xl w-full group border-4 border-white/10">
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10"></div>
            <img 
              src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=1600" 
              alt="Nigerian farmers in field" 
              className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute bottom-8 left-8 right-8 z-20 flex justify-between items-end">
              <div>
                <p className="text-white text-xs font-bold uppercase tracking-wider mb-2 drop-shadow-md flex items-center gap-1"><CheckCircle2 className="w-4 h-4 text-green-400" /> Verified listing</p>
                <h3 className="text-white text-3xl font-bold font-heading drop-shadow-md">Tomatoes (Jos)</h3>
              </div>
              <div className="bg-[var(--color-surface)]/95 backdrop-blur-sm px-4 py-2 rounded-xl flex flex-col items-end shadow-lg">
                <span className="font-mono font-bold text-xl text-[var(--color-primary)]">₦ 8,400/basket</span>
                <span className="text-xs font-bold text-[var(--color-text-muted)]">94% quality Nutrient match</span>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Featured On Section */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="py-10 border-b border-[var(--color-border)] bg-[var(--color-surface)]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-bold uppercase tracking-widest text-[var(--color-text-muted)] mb-6">{t('home.supported_by', 'Supported By & Featured On')}</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-300">
            <span className="font-heading font-bold text-xl text-[var(--color-text-main)]">CBN AgriFinance</span>
            <span className="font-heading font-bold text-xl text-[var(--color-text-main)]">Flourish Ventures</span>
            <span className="font-heading font-bold text-xl text-[var(--color-text-main)]">Lagos Food Bank</span>
            <span className="font-heading font-bold text-xl text-[var(--color-text-main)]">NAFDAC</span>
          </div>
        </div>
      </motion.section>

      {/* About Us Section */}
      <motion.section 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1 relative">
            <div className="w-full h-[500px] rounded-[32px] overflow-hidden">
               <img 
                 src="https://impact-logistics.in/assets/img/industry/Agriculture-supply-chain-main.jpeg" 
                 alt="Warehouse logistics" 
                 className="w-full h-full rounded-[10px] object-cover p-[10px]"
               />
            </div>
            <div className="absolute -bottom-8 -right-8 bg-white dark:bg-[var(--color-surface)] p-6 rounded-3xl shadow-xl border border-[var(--color-border)] max-w-xs">
              <p className="font-serif text-4xl font-bold text-[var(--color-primary)] mb-2">{t('home.loss_stat', '40-60%')}</p>
              <p className="text-sm font-bold text-[var(--color-text-main)]">{t('home.loss_desc', 'Post-harvest loss reduction across our network.')}</p>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="text-sm font-bold uppercase tracking-widest text-[var(--color-primary)] mb-3">{t('home.about_tag', 'About Us')}</h2>
            <h3 className="text-4xl md:text-5xl font-heading font-bold mb-6 text-[var(--color-text-main)] leading-tight">{t('home.about_title', 'Closing the gap from farm to table.')}</h3>
            <p className="text-lg text-[var(--color-text-muted)] mb-6 leading-relaxed">
              {t('home.about_p1', 'Nigeria produces abundant food, yet loses up to 60% post-harvest due to fragmented supply chains and poor storage. Smallholder farmers lack direct market access, forcing reliance on middlemen.')}
            </p>
            <p className="text-lg text-[var(--color-text-muted)] mb-8 leading-relaxed">
              {t('home.about_p2', 'FarmBridge is changing this. We provide an AI-powered platform that directly connects rural farmers with urban consumers and industrial buyers, complemented by real-time logistics and fast micro-credit.')}
            </p>
            <Link to="/about" className="inline-flex items-center gap-2 text-lg font-bold text-[var(--color-primary)] hover:underline underline-offset-4">
              {t('home.read_story', 'Read our full story')} <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </motion.section>

      {/* How It Works Section */}
      <motion.section 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="py-24 px-4 sm:px-6 lg:px-8 bg-[var(--color-bg-tint)] border-y border-[var(--color-border)]"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold uppercase tracking-widest text-[var(--color-primary)] mb-3">{t('home.how_it_works', 'How It Works')}</h2>
            <h3 className="text-3xl md:text-4xl font-heading font-bold mb-4 text-[var(--color-text-main)]">{t('home.pipeline', 'A seamless agricultural pipeline.')}</h3>
            <p className="text-lg text-[var(--color-text-muted)] max-w-2xl mx-auto">{t('home.pipeline_desc', 'From seed to sale, we provide the tools necessary to maximize yield and profit.')}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative">
            {/* Connecting line (desktop only) */}
            <div className="hidden lg:block absolute top-[60px] left-[10%] right-[10%] h-0.5 bg-[var(--color-border)] z-0"></div>
            
            <StepCard 
              num="01"
              title={t('home.step1_title', 'Join & Get Advisory')}
              desc={t('home.step1_desc', 'Onboard via web or USSD (*347#). Receive AI-driven soil health insights and planting advice.')}
            />
            <StepCard 
              num="02"
              title={t('home.step2_title', 'List & Match')}
              desc={t('home.step2_desc', 'List your harvest. Our live market pricing engine ensures you get fair value, matching you with verified buyers.')}
            />
            <StepCard 
              num="03"
              title={t('home.step3_title', 'Deliver & Earn')}
              desc={t('home.step3_desc', 'Book via our cold-chain network. Funds are held in escrow and released upon successful delivery.')}
            />
          </div>
        </div>
      </motion.section>

      {/* Features Grid */}
      <motion.section 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full"
      >
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold uppercase tracking-widest text-[var(--color-primary)] mb-3">{t('home.cap_tag', 'Capabilities')}</h2>
          <h3 className="text-3xl md:text-4xl font-heading font-bold mb-4 text-[var(--color-text-main)]">{t('home.features_title', 'Platform Features')}</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <FeatureCard 
            icon={<TrendingUp className="w-6 h-6 text-[var(--color-primary)]" />}
            title={t('home.feat1_title', 'Live Market Pricing')}
            desc={t('home.feat1_desc', 'Real-time commodity prices across LGAs. Know what your crops are worth before harvest.')}
          />
          <FeatureCard 
            icon={<ShieldCheck className="w-6 h-6 text-[var(--color-accent)]" />}
            title={t('home.feat2_title', 'Direct Marketplace')}
            desc={t('home.feat2_desc', 'Connect directly to verified buyers with escrow payments. Support for Hausa, Yoruba, Igbo, and Pidgin.')}
          />
          <FeatureCard 
            icon={<Truck className="w-6 h-6 text-[#2C2C2A] dark:text-white" />}
            title={t('home.feat3_title', 'Cold-Chain Logistics')}
            desc={t('home.feat3_desc', 'Book refrigerated trucks, find nearby cold storage, and track deliveries to reduce post-harvest losses.')}
          />
          <FeatureCard 
            icon={<Leaf className="w-6 h-6 text-[var(--color-primary)]" />}
            title={t('home.feat4_title', 'AI Crop Advisory')}
            desc={t('home.feat4_desc', 'Soil health, planting calendars, pest alerts, and yield forecasting powered by satellite data.')}
          />
          <FeatureCard 
            icon={<MapPin className="w-6 h-6 text-[var(--color-accent)]" />}
            title={t('home.feat5_title', 'Food Desert Mapping')}
            desc={t('home.feat5_desc', 'Identify and intervene in under-supplied regions in real-time.')}
          />
          <FeatureCard 
            icon={<Leaf className="w-6 h-6 text-[var(--color-primary)]" />}
            title={t('home.feat6_title', 'FarmBridge AI Chat')}
            desc={t('home.feat6_desc', 'Get instant advice on market trends, crop seasons, and troubleshooting directly from our intelligent AI.')}
          />
        </div>
      </motion.section>

      {/* Testimonial Section */}
      <motion.section 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="py-24 px-4 sm:px-6 lg:px-8 bg-[var(--color-primary)] dark:bg-[#1A2515] text-white relative overflow-hidden border-y dark:border-[var(--color-border)]"
      >
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/micro-carbon.png')]"></div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <Quote className="w-16 h-16 mx-auto mb-8 text-[var(--color-accent)] opacity-50" />
          
          <div className="relative min-h-[400px] md:min-h-[350px] flex flex-col justify-center items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="w-full flex flex-col items-center justify-center"
              >
                <h3 className="text-[25px] font-heading font-bold leading-tight mb-10 w-full px-8">
                  "{TESTIMONIALS[activeTestimonial].quote}"
                </h3>
                <div className="flex flex-col items-center justify-center">
                  <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-white/20 mb-4 bg-white/10">
                     <img src={TESTIMONIALS[activeTestimonial].image} alt={TESTIMONIALS[activeTestimonial].name} className="w-full h-full object-cover p-[10px]" />
                  </div>
                  <p className="text-lg font-bold">{TESTIMONIALS[activeTestimonial].name}</p>
                  <p className="text-sm opacity-80 uppercase tracking-widest mt-1">{TESTIMONIALS[activeTestimonial].role}</p>
                  <div className="flex gap-1 mt-3">
                    {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-[var(--color-accent)] text-[var(--color-accent)]" />)}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Slider Navigation */}
            <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between pointer-events-none px-0 sm:px-4">
              <button 
                onClick={prevTestimonial}
                className="pointer-events-auto bg-black/20 hover:bg-black/40 text-white rounded-full p-2 backdrop-blur-sm transition-all shadow-lg"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button 
                onClick={nextTestimonial}
                className="pointer-events-auto bg-black/20 hover:bg-black/40 text-white rounded-full p-2 backdrop-blur-sm transition-all shadow-lg"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </div>
          
          <div className="flex justify-center gap-2 mt-8">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveTestimonial(i)}
                className={cn(
                  "w-3 h-3 rounded-full transition-all",
                  activeTestimonial === i ? "bg-[var(--color-accent)] scale-125" : "bg-white/30 hover:bg-white/50"
                )}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>

        </div>
      </motion.section>

      {/* The Team Section */}
      <motion.section 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full"
      >
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold uppercase tracking-widest text-[var(--color-primary)] mb-3">{t('home.leadership', 'Leadership')}</h2>
          <h3 className="text-3xl md:text-4xl font-heading font-bold mb-4 text-[var(--color-text-main)]">{t('home.team_title', 'The Team Behind FarmBridge')}</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <TeamCard 
            name="Abdullahi Babatunde"
            role="Co-Founder"
            image={SilasImg}
            imageClassName="p-[10px]"
          />
          <TeamCard 
            name="Ifeanyi Afulukwe"
            role="Founder"
            image={IfeanyiImg}
          />
          <TeamCard 
            name="Favour Osayuwamen"
            role="Lead Agronomist"
            image={FavourImg}
          />
           <TeamCard 
            name="Deestinct Academy"
            role="Founding Company"
            image={DeestinctImg}
          />
        </div>
      </motion.section>
      
      {/* CTA Section */}
      <motion.section 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="py-20 px-4 text-center bg-[var(--color-bg-tint)] border-t border-[var(--color-border)]"
      >
        <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6 text-[var(--color-text-main)]">{t('home.cta_title', 'Ready to transform your farm?')}</h2>
        <p className="text-lg text-[var(--color-text-muted)] mb-8 max-w-xl mx-auto">{t('home.cta_desc', 'Join thousands of farmers already maximizing their yield and profits on FarmBridge.')}</p>
        <Link to="/onboarding" className="inline-flex bg-[var(--color-primary)] text-white px-8 py-4 rounded-full font-bold text-lg items-center justify-center gap-2 hover:opacity-90 transition-all shadow-lg">
          {t('home.get_started', 'Get Started Now')}
        </Link>
      </motion.section>
    </div>
  );
}

function StepCard({ num, title, desc }: { num: string, title: string, desc: string }) {
  return (
    <div className="relative z-10 flex flex-col items-center text-center">
      <div className="w-32 h-32 rounded-full bg-white dark:bg-[var(--color-surface)] border-8 border-[var(--color-bg-tint)] flex items-center justify-center mb-6 shadow-sm z-10 relative">
        <span className="font-heading font-extrabold text-4xl text-[var(--color-primary)]">{num}</span>
      </div>
      <h4 className="font-heading font-bold text-2xl mb-3 text-[var(--color-text-main)]">{title}</h4>
      <p className="text-[var(--color-text-muted)] leading-relaxed">{desc}</p>
    </div>
  );
}

function FeatureCard({ icon, title, desc }: { icon: ReactNode, title: string, desc: string }) {
  return (
    <div className="bg-[var(--color-surface)] p-8 rounded-[32px] shadow-sm border border-[var(--color-border)] hover:shadow-md transition-shadow group">
      <div className="w-14 h-14 bg-[var(--color-bg-tint)] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="font-heading font-bold text-xl mb-3 text-[var(--color-text-main)]">{title}</h3>
      <p className="text-[var(--color-text-muted)] leading-relaxed text-sm">{desc}</p>
    </div>
  );
}

function TeamCard({ name, role, image, imageClassName }: { name: string, role: string, image: string, imageClassName?: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="w-48 h-48 rounded-full overflow-hidden mb-6 shadow-lg border-4 border-white dark:border-[var(--color-border)]">
        <img src={image} alt={name} className={cn("w-full h-full object-cover", imageClassName)} />
      </div>
      <h4 className="font-heading font-bold text-xl text-[var(--color-text-main)]">{name}</h4>
      <p className="text-[var(--color-primary)] font-bold text-sm uppercase tracking-wider mt-1">{role}</p>
    </div>
  );
}
