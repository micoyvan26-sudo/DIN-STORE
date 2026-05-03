import { motion } from "motion/react";
import { HeroScene } from "../components/Scene3D";
import { Link } from "react-router-dom";
import { ArrowRight, Star, TrendingUp, ShieldCheck, Zap } from "lucide-react";
import { useSiteConfig } from "../hooks/useSiteConfig";

export default function Home() {
  const { config } = useSiteConfig();

  return (
    <div className="relative overflow-hidden">
      {/* Background 3D Scene */}
      <div className="absolute inset-0 h-screen pointer-events-none opacity-50">
        <HeroScene />
      </div>

      {/* Hero Section */}
      <section className="relative h-screen flex flex-col items-center justify-center text-center px-6 pt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="z-10"
        >
          <span className="text-[10px] uppercase tracking-[0.5em] font-bold mb-6 block" style={{ color: config.accentColor || '#f97316' }}>
            EST. 2026 — FUTURE OF LUXURY
          </span>
          <h1 className="text-6xl md:text-8xl font-display font-bold tracking-tighter leading-tight mb-8">
            {config.heroHeadline.split('\n').map((line, i) => (
               <span key={i} className={i % 2 !== 0 ? "text-gradient" : ""}>
                 {line}
                 <br />
               </span>
            ))}
          </h1>
          <p className="max-w-xl mx-auto text-white/40 text-lg mb-10 leading-relaxed font-light">
            {config.heroSubtext}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              to="/shop"
              className="px-10 py-5 bg-white text-black rounded-full font-bold uppercase tracking-widest text-sm hover:scale-105 active:scale-95 transition-all shadow-[0_0_40px_rgba(255,255,255,0.2)] flex items-center gap-2 group"
            >
              Shop Collection <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/blog"
              className="px-10 py-5 glass rounded-full font-bold uppercase tracking-widest text-sm hover:bg-white/10 transition-all border border-white/20"
            >
              Explore Blog
            </Link>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-10 flex flex-col items-center gap-4"
        >
          <span className="text-[10px] uppercase underline-offset-8 tracking-widest opacity-20">Scroll To Explore</span>
          <div className="w-px h-16 bg-gradient-to-b from-white/20 to-transparent" />
        </motion.div>
      </section>

      {/* Featured Section */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.3em] mb-4" style={{ color: config.accentColor || '#f97316' }}>Trending</h2>
            <p className="text-4xl font-display font-bold tracking-tighter">FEATURED PIECES</p>
          </div>
          <Link to="/shop" className="text-xs font-bold uppercase tracking-widest text-white/40 hover:text-white transition-colors border-b border-white/10 pb-2">
            View Catalog
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           {/* Placeholder for Product Cards */}
           {[1, 2, 3].map((i) => (
             <motion.div
               key={i}
               whileHover={{ y: -10 }}
               className="glass rounded-[2rem] p-4 flex flex-col gap-4 group"
             >
               <div className="aspect-square rounded-[1.5rem] bg-white/5 overflow-hidden relative">
                 <img
                   src={`https://picsum.photos/seed/product${i}/800/800`}
                   className="w-full h-full object-cover opacity-50 group-hover:opacity-80 transition-all group-hover:scale-110"
                   alt=""
                   referrerPolicy="no-referrer"
                 />
                 <div className="absolute top-4 right-4 p-3 glass-dark rounded-full">
                   <Star size={14} className="text-orange-400 fill-orange-400" />
                 </div>
               </div>
               <div className="px-4 pb-4">
                 <h3 className="text-xl font-display font-bold tracking-tight mb-1">PROTOTYPE ALPHA-0{i}</h3>
                 <p className="text-white/40 text-sm mb-4">Limited Edition Series</p>
                 <div className="flex justify-between items-center">
                   <span className="font-mono text-lg tracking-tight font-bold">$1,299.00</span>
                   <Link to="/shop" className="p-3 bg-white text-black rounded-full hover:bg-orange-500 hover:text-white transition-colors">
                     <ArrowRight size={18} />
                   </Link>
                 </div>
               </div>
             </motion.div>
           ))}
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-24 bg-white/[0.02] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="flex flex-col gap-4">
            <Zap style={{ color: config.accentColor || '#f97316' }} size={32} />
            <h3 className="font-display font-bold text-xl uppercase tracking-widest">Rapid Delivery</h3>
            <p className="text-white/40 text-sm">Global shipping within 72 hours for all premium orders.</p>
          </div>
          <div className="flex flex-col gap-4">
            <ShieldCheck style={{ color: config.accentColor || '#f97316' }} size={32} />
            <h3 className="font-display font-bold text-xl uppercase tracking-widest">Secure Ledger</h3>
            <p className="text-white/40 text-sm">Every purchase is verified and encrypted via our secure checkout.</p>
          </div>
          <div className="flex flex-col gap-4">
            <TrendingUp style={{ color: config.accentColor || '#f97316' }} size={32} />
            <h3 className="font-display font-bold text-xl uppercase tracking-widest">Market Value</h3>
            <p className="text-white/40 text-sm">Our pieces are designed to retain and grow in value over time.</p>
          </div>
          <div className="flex flex-col gap-4">
            <Star style={{ color: config.accentColor || '#f97316' }} size={32} />
            <h3 className="font-display font-bold text-xl uppercase tracking-widest">Elite Service</h3>
            <p className="text-white/40 text-sm">24/7 dedicated concierge service for DIN members.</p>
          </div>
        </div>
      </section>

      {/* Social Proof / Newsletter */}
      <section className="py-32 px-6 text-center overflow-hidden relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-orange-500/10 rounded-full blur-[120px] pointer-events-none" />
        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           whileInView={{ opacity: 1, scale: 1 }}
           className="relative z-10"
        >
          <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tighter mb-8">JOIN THE FUTURE</h2>
          <p className="text-white/40 max-w-lg mx-auto mb-12 uppercase tracking-widest text-xs font-bold">
            Sign up for the DIN Newsletter to get exclusive early access to drops and member-only pricing.
          </p>
          <form className="max-w-md mx-auto flex gap-2">
            <input
              type="email"
              placeholder="YOUR@EMAIL.COM"
              className="flex-grow glass rounded-full px-8 py-4 text-xs font-mono tracking-widest outline-none focus:border-white/40 transition-colors"
            />
            <button className="px-8 py-4 bg-white text-black rounded-full text-xs font-bold uppercase tracking-widest hover:bg-orange-500 hover:text-white transition-colors">
              Join
            </button>
          </form>
        </motion.div>
      </section>
    </div>
  );
}
