import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../lib/firebase";
import { Product } from "../types";
import { ProductView3D } from "../components/Scene3D";
import { useCart } from "../hooks/useCart";
import { motion } from "motion/react";
import { ArrowLeft, ShoppingCart, ShieldCheck, Truck, RotateCcw, Plus, Minus, Share2 } from "lucide-react";
import { formatPrice, cn } from "../lib/utils";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState("");

  useEffect(() => {
    async function fetchProduct() {
      if (!id) return;
      try {
        const docRef = doc(db, "products", id);
        const snapshot = await getDoc(docRef);
        if (snapshot.exists()) {
          const data = { id: snapshot.id, ...snapshot.data() } as Product;
          setProduct(data);
          if (data.variants && data.variants.length > 0) {
            setSelectedVariant(data.variants[0]);
          }
        }
      } catch (error) {
        console.error("Error fetching product:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchProduct();
  }, [id]);

  if (loading) return <div className="h-screen flex items-center justify-center pt-20"><div className="animate-spin text-orange-500 text-4xl">●</div></div>;
  if (!product) return <div className="h-screen flex items-center justify-center pt-20">Product not found</div>;

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
        addItem(product, selectedVariant);
    }
  };

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/40 hover:text-white transition-colors mb-12"
      >
        <ArrowLeft size={16} /> Back to Catalog
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        {/* 3D Viewer Section */}
        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           animate={{ opacity: 1, scale: 1 }}
           className="relative aspect-square lg:aspect-auto lg:h-[700px] glass rounded-[3rem] overflow-hidden group bg-gradient-to-br from-white/[0.02] to-transparent"
        >
          <div className="absolute top-8 left-8 z-10 flex flex-col gap-2">
             <span className="px-4 py-2 glass-dark rounded-full text-[10px] uppercase font-bold tracking-[0.2em]">{product.category}</span>
             {product.inventory < 10 && (
               <span className="px-4 py-2 bg-orange-500/20 text-orange-500 border border-orange-500/20 rounded-full text-[10px] uppercase font-bold tracking-[0.2em]">Limited Stock: {product.inventory} left</span>
             )}
          </div>

          <div className="w-full h-full cursor-grab active:cursor-grabbing">
             <ProductView3D modelUrl={product.modelUrl || "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/DamagedHelmet/glTF-Binary/DamagedHelmet.glb"} />
          </div>

          <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end pointer-events-none">
             <p className="text-[10px] font-mono text-white/20 uppercase max-w-[200px]">Hold and drag to rotate. <br />Pinch or scroll to zoom.</p>
             <button className="p-4 glass rounded-full pointer-events-auto hover:bg-white/10 transition-colors">
                <Share2 size={18} />
             </button>
          </div>
        </motion.div>

        {/* Info Section */}
        <div className="flex flex-col">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tighter leading-tight mb-4 uppercase">
              {product.name}
            </h1>
            <p className="text-3xl font-mono tracking-tighter font-bold mb-10 text-orange-500">
              {formatPrice(product.price)}
            </p>

            <div className="space-y-8 mb-12">
              <div>
                <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40 mb-4">The Narrative</h4>
                <p className="text-white/60 leading-relaxed max-w-lg font-light text-sm">
                  {product.description}
                </p>
              </div>

              {product.variants && product.variants.length > 0 && (
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40 mb-4">Material / Finish</h4>
                  <div className="flex flex-wrap gap-3">
                    {product.variants.map((v) => (
                      <button
                        key={v}
                        onClick={() => setSelectedVariant(v)}
                        className={cn(
                          "px-6 py-3 rounded-full text-[10px] font-bold uppercase tracking-widest border transition-all",
                          selectedVariant === v
                            ? "bg-white text-black border-white"
                            : "bg-white/[0.03] border-white/10 text-white/60 hover:border-white/40"
                        )}
                      >
                        {v}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex items-center gap-6">
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40 mb-4">Quantity</h4>
                  <div className="flex items-center gap-4 glass px-4 py-2 rounded-full border-white/10">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-1 hover:text-orange-500 transition-colors"
                    >
                      <Minus size={16} />
                    </button>
                    <span className="w-8 text-center font-mono text-sm font-bold">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="p-1 hover:text-orange-500 transition-colors"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mb-16">
              <button
                onClick={handleAddToCart}
                className="flex-grow py-6 bg-white text-black rounded-full font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-[0_20px_40px_rgba(255,255,255,0.1)]"
              >
                <ShoppingCart size={18} /> Add to Cart
              </button>
              <button
                onClick={() => {
                   handleAddToCart();
                   navigate('/checkout');
                }}
                className="flex-grow py-6 glass rounded-full font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-3 hover:bg-white/10 transition-all border border-white/20"
              >
                Buy Piece Now
              </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 py-8 border-t border-white/5">
               <div className="flex items-center gap-3">
                  <Truck size={20} className="text-white/40" />
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest mb-1">Global Ship</p>
                    <p className="text-[9px] text-white/20 uppercase">Express 3-Day</p>
                  </div>
               </div>
               <div className="flex items-center gap-3">
                  <ShieldCheck size={20} className="text-white/40" />
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest mb-1">Authentic</p>
                    <p className="text-[9px] text-white/20 uppercase">Verified Ledger</p>
                  </div>
               </div>
               <div className="flex items-center gap-3">
                  <RotateCcw size={20} className="text-white/40" />
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest mb-1">Returns</p>
                    <p className="text-[9px] text-white/20 uppercase">14-Day Vault</p>
                  </div>
               </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
