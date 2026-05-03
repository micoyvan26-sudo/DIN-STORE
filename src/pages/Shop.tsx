import { useState, useEffect } from "react";
import { collection, getDocs, query, orderBy } from "firebase/firestore";
import { db } from "../lib/firebase";
import { Product } from "../types";
import ProductCard from "../components/ProductCard";
import { motion } from "motion/react";
import { Search, Filter, Loader2, Sparkles } from "lucide-react";

export default function Shop() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    async function fetchProducts() {
      try {
        const q = query(collection(db, "products"), orderBy("createdAt", "desc"));
        const snapshot = await getDocs(q);
        const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product));
        setProducts(data);
      } catch (error) {
        console.error("Failed to fetch products:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  const categories = ["All", ...Array.from(new Set(products.map(p => p.category)))];

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = category === "All" || p.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto min-h-screen">
      <header className="mb-16">
        <motion.div
           initial={{ opacity: 0, x: -20 }}
           animate={{ opacity: 1, x: 0 }}
           className="flex items-center gap-3 mb-4"
        >
          <div className="w-10 h-px bg-orange-500" />
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-orange-500">Curated Catalog</span>
        </motion.div>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tighter">
            SHOP THE <span className="text-gradient">FUTURE</span>
          </h1>

          <div className="flex flex-col sm:flex-row gap-4">
             <div className="relative group">
                <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-white transition-colors" size={18} />
                <input
                  type="text"
                  placeholder="SEARCH PIECE..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="glass-dark rounded-full px-14 py-4 text-xs font-mono tracking-widest outline-none focus:border-white/20 w-full sm:w-64 transition-all"
                />
             </div>
             <div className="relative">
                <Filter className="absolute left-6 top-1/2 -translate-y-1/2 text-white/20" size={18} />
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="glass-dark rounded-full pl-14 pr-10 py-4 text-xs font-mono tracking-widest outline-none appearance-none hover:bg-white/5 cursor-pointer transition-all border-none"
                >
                  {categories.map(c => (
                    <option key={c} value={c} className="bg-[#050505]">{c.toUpperCase()}</option>
                  ))}
                </select>
             </div>
          </div>
        </div>
      </header>

      {loading ? (
        <div className="h-96 flex items-center justify-center">
          <Loader2 className="animate-spin text-orange-500" size={40} />
        </div>
      ) : filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="h-96 flex flex-col items-center justify-center text-center">
          <Sparkles className="text-white/10 mb-6" size={64} />
          <h2 className="text-2xl font-display font-bold mb-2">NO PIECES FOUND</h2>
          <p className="text-white/40 text-sm max-w-sm">Try adjusting your search criteria or categories to find what you are looking for.</p>
        </div>
      )}
    </div>
  );
}
