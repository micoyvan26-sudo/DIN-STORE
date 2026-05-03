import { useState } from "react";
import { useCart } from "../hooks/useCart";
import { useAuth } from "../hooks/useAuth";
import { useNavigate, Link } from "react-router-dom";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../lib/firebase";
import { motion, AnimatePresence } from "motion/react";
import { Trash2, Plus, Minus, ShieldCheck, CreditCard, ArrowRight, Loader2, CheckCircle2 } from "lucide-react";
import { formatPrice } from "../lib/utils";

export default function Checkout() {
  const { items, removeItem, updateQuantity, total, clearCart } = useCart();
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      alert("Please login first");
      login();
      return;
    }
    if (items.length === 0) return;

    setLoading(true);
    try {
      await addDoc(collection(db, "orders"), {
        userId: user.uid,
        userEmail: user.email,
        items,
        total,
        status: 'paid',
        createdAt: serverTimestamp(),
      });
      setSuccess(true);
      clearCart();
    } catch (error) {
      console.error("Checkout failed:", error);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="h-screen flex items-center justify-center pt-20 px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full glass p-12 rounded-[3rem] text-center"
        >
          <div className="w-20 h-20 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-[0_0_40px_rgba(249,115,22,0.3)]">
            <CheckCircle2 size={40} />
          </div>
          <h1 className="text-4xl font-display font-bold tracking-tighter mb-4 uppercase">Order Verified</h1>
          <p className="text-white/40 mb-8 text-sm">Your premium item is now being processed for secure transit. You will receive a confirmation email shortly.</p>
          <Link
            to="/"
            className="block w-full py-5 bg-white text-black rounded-full font-bold uppercase tracking-widest text-xs hover:bg-orange-500 hover:text-white transition-all shadow-xl"
          >
            Return to Vault
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tighter mb-16 uppercase">
        YOUR <span className="text-gradient">MANIFEST</span>
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 items-start">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-8">
          <AnimatePresence>
            {items.length > 0 ? (
              items.map((item) => (
                <motion.div
                  key={`${item.id}-${item.selectedVariant}`}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="flex flex-col sm:flex-row gap-8 items-start sm:items-center glass p-8 rounded-[2.5rem] border-white/5 group hover:border-white/10 transition-colors"
                >
                  <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-3xl bg-white/[0.03] overflow-hidden border border-white/5 flex-shrink-0">
                    <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" referrerPolicy="no-referrer" />
                  </div>

                  <div className="flex-grow">
                    <div className="flex justify-between items-start mb-2">
                       <div>
                          <h3 className="text-xl font-display font-bold tracking-tight mb-1">{item.name}</h3>
                          <p className="text-[10px] uppercase font-bold tracking-[0.2em] text-white/30">{item.selectedVariant || item.category}</p>
                       </div>
                       <p className="font-mono font-bold text-lg">{formatPrice(item.price)}</p>
                    </div>

                    <div className="flex items-center justify-between mt-6">
                      <div className="flex items-center gap-4 glass px-3 py-1.5 rounded-full border-white/5">
                        <button onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1), item.selectedVariant)} className="p-1 hover:text-orange-500 transition-colors">
                          <Minus size={14} />
                        </button>
                        <span className="w-6 text-center font-mono text-xs font-bold">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.quantity + 1, item.selectedVariant)} className="p-1 hover:text-orange-500 transition-colors">
                          <Plus size={14} />
                        </button>
                      </div>

                      <button onClick={() => removeItem(item.id, item.selectedVariant)} className="p-2 text-white/20 hover:text-red-500 transition-colors">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
                <div className="h-64 flex flex-col items-center justify-center text-center glass rounded-[2.5rem] border-dashed border-white/10">
                   <p className="text-white/40 mb-6 uppercase tracking-widest text-xs font-bold">Your manifest is empty</p>
                   <Link to="/shop" className="text-xs font-bold uppercase tracking-widest text-orange-500 hover:text-white transition-colors border-b border-orange-500/30 pb-1">
                      Browse catalog
                   </Link>
                </div>
            )}
          </AnimatePresence>
        </div>

        {/* Summary & Form */}
        <div className="lg:col-span-1">
           <div className="glass p-10 rounded-[3rem] border-white/10 sticky top-32">
              <h2 className="text-2xl font-display font-bold mb-8 uppercase tracking-tighter">Summary</h2>

              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-white/40">
                   <span>Subtotal</span>
                   <span>{formatPrice(total)}</span>
                </div>
                <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-white/40">
                   <span>Shipping</span>
                   <span>$0.00</span>
                </div>
                <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-white/40 border-t border-white/5 pt-4">
                   <span className="text-white">Total</span>
                   <span className="text-white font-mono text-xl">{formatPrice(total)}</span>
                </div>
              </div>

              <form onSubmit={handleCheckout} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/30 ml-2">Secure Payment Card</label>
                  <div className="relative">
                    <CreditCard className="absolute left-6 top-1/2 -translate-y-1/2 text-white/20" size={18} />
                    <input
                      required
                      type="text"
                      placeholder="CARD NUMBER"
                      className="w-full glass-dark rounded-full px-14 py-5 text-xs font-mono tracking-widest outline-none focus:border-white/20 transition-all"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-4 pt-4">
                  <div className="flex items-center gap-3 px-4 py-3 bg-white/[0.02] border border-white/5 rounded-2xl">
                     <ShieldCheck size={20} className="text-orange-500" />
                     <p className="text-[9px] uppercase font-bold tracking-widest text-white/40 leading-tight">
                        End-to-end encrypted <br /> checkout processing
                     </p>
                  </div>

                  <button
                    disabled={items.length === 0 || loading}
                    className="w-full py-6 bg-white text-black rounded-full font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:hover:scale-100"
                  >
                    {loading ? <Loader2 size={18} className="animate-spin" /> : <>Finalize Order <ArrowRight size={18} /></>}
                  </button>
                </div>
              </form>

              {!user && (
                <p className="mt-6 text-center text-[10px] font-bold uppercase tracking-widest text-white/20">
                   Already a member? <button onClick={login} className="text-orange-500 hover:text-white underline underline-offset-4">Sign in</button>
                </p>
              )}
           </div>
        </div>
      </div>
    </div>
  );
}
