import { Link } from "react-router-dom";
import { Github, Twitter, Instagram, ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-12 px-6 bg-black/50">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <Link to="/" className="text-3xl font-display font-bold tracking-tighter mb-4 block">
            DIN<span className="text-orange-500">STORE</span>
          </Link>
          <p className="text-white/40 max-w-sm text-sm leading-relaxed">
            The next generation of luxury ecommerce. Premium products, futuristic design, and immersive 3D shopping experiences.
          </p>
          <div className="flex gap-4 mt-8">
            <a href="#" className="p-3 glass rounded-full hover:bg-white/10 transition-colors"><Twitter size={18} /></a>
            <a href="#" className="p-3 glass rounded-full hover:bg-white/10 transition-colors"><Instagram size={18} /></a>
            <a href="#" className="p-3 glass rounded-full hover:bg-white/10 transition-colors"><Github size={18} /></a>
          </div>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-[0.2em] mb-6 text-orange-500/80">Navigation</h4>
          <ul className="space-y-4 text-sm font-medium">
            <li><Link to="/shop" className="hover:text-white/60 transition-colors">Shop All</Link></li>
            <li><Link to="/blog" className="hover:text-white/60 transition-colors">Market Blog</Link></li>
            <li><Link to="/contact" className="hover:text-white/60 transition-colors">Contact Us</Link></li>
            <li><Link to="/checkout" className="hover:text-white/60 transition-colors">Cart</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-[0.2em] mb-6 text-orange-500/80">Company</h4>
          <ul className="space-y-4 text-sm font-medium">
            <li><a href="#" className="hover:text-white/60 transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-white/60 transition-colors">Terms of Service</a></li>
            <li><a href="#" className="hover:text-white/60 transition-colors">Shipping Info</a></li>
            <li><a href="#" className="hover:text-white/60 transition-colors">FAQ</a></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-xs text-white/20 uppercase tracking-widest">
          © 2026 DIN STORE. ALL RIGHTS RESERVED.
        </p>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="group flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/40 hover:text-white transition-colors"
        >
          Back To Top <ArrowUpRight size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
        </button>
      </div>
    </footer>
  );
}
