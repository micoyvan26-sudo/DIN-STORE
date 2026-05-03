import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight, Calendar, User } from "lucide-react";

export default function Blog() {
  const posts = [
    { id: 1, title: "The Rise of Digital Collectibles", date: "MAR 12, 2026", author: "DR. ARCH", image: "https://picsum.photos/seed/blog1/800/500", excerpt: "How blockchain and 3D printing are merging to create the ultimate luxury market." },
    { id: 2, title: "Materiality in a Virtual World", date: "FEB 28, 2026", author: "S. VOSS", image: "https://picsum.photos/seed/blog2/800/500", excerpt: "Exploring the tactile sensations of digital twins and their physical counterparts." },
    { id: 3, title: "Cyber-Minimalism: Less is More", date: "JAN 15, 2026", author: "DIN TEAM", image: "https://picsum.photos/seed/blog3/800/500", excerpt: "Why the future of design is stripping away the unnecessary noise." },
  ];

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto min-h-screen">
      <header className="mb-20">
         <span className="text-xs font-bold uppercase tracking-[0.3em] text-orange-500 mb-4 block">The Chronicle</span>
         <h1 className="text-5xl md:text-8xl font-display font-bold tracking-tighter">
            INSIGHTS & <span className="text-gradient">DROPS</span>
         </h1>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        {posts.map((post, idx) => (
          <motion.article
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="group cursor-pointer"
          >
            <div className="aspect-[16/10] rounded-[2.5rem] overflow-hidden glass mb-8 border-white/5 relative">
               <img src={post.image} alt="" className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700" referrerPolicy="no-referrer" />
               <div className="absolute top-6 left-6 flex gap-2">
                  <span className="px-4 py-2 glass-dark rounded-full text-[9px] uppercase font-bold tracking-widest backdrop-blur-md">Insight</span>
               </div>
            </div>

            <div className="flex items-center gap-6 text-[10px] font-bold uppercase tracking-widest text-white/30 mb-4">
               <span className="flex items-center gap-2"><Calendar size={12} /> {post.date}</span>
               <span className="flex items-center gap-2"><User size={12} /> {post.author}</span>
            </div>

            <h2 className="text-3xl font-display font-bold tracking-tighter mb-4 group-hover:text-orange-500 transition-colors uppercase leading-tight">
               {post.title}
            </h2>
            <p className="text-white/40 text-sm leading-relaxed mb-8 font-light">
               {post.excerpt}
            </p>

            <Link to="#" className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white hover:text-orange-500 transition-colors">
               Read Transmission <ArrowRight size={14} />
            </Link>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
