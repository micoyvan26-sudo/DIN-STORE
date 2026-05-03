import { useState, useEffect } from "react";
import { useAuth, ADMIN_EMAIL } from "../hooks/useAuth";
import { useSiteConfig } from "../hooks/useSiteConfig";
import { db } from "../lib/firebase";
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc, query, orderBy, serverTimestamp } from "firebase/firestore";
import { Product, Order, BlogPost } from "../types";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Edit2, Trash2, Package, ShoppingBag, FileText, Settings, X, Loader2, Save, ExternalLink } from "lucide-react";
import { formatPrice } from "../lib/utils";

export default function Admin() {
  const { user, isAdmin, loading: authLoading } = useAuth();
  const [activeTab, setActiveTab] = useState<'products' | 'orders' | 'blog' | 'settings'>('products');

  useEffect(() => {
    if (!authLoading && !isAdmin) {
      // Not admin
    }
  }, [authLoading, isAdmin]);

  if (authLoading) return <div className="h-screen flex items-center justify-center pt-20">Verifying access...</div>;
  if (!isAdmin) return (
    <div className="h-screen flex flex-col items-center justify-center pt-20 px-6 text-center">
      <h1 className="text-4xl font-display font-bold uppercase mb-4">Access Denied</h1>
      <p className="text-white/40 max-w-md">This zone is restricted to the store architect. Current user: {user?.email || "Guest"}</p>
      <p className="mt-4 text-xs font-mono opacity-20 uppercase tracking-widest">Only {ADMIN_EMAIL} can enter.</p>
    </div>
  );

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto min-h-screen">
      <div className="flex flex-col md:flex-row gap-12">
        {/* Sidebar Nav */}
        <aside className="w-full md:w-64 flex-shrink-0">
          <div className="glass p-8 rounded-[2.5rem] sticky top-32">
             <h2 className="text-[10px] font-bold uppercase tracking-[0.4em] text-orange-500 mb-8 ml-2">Console</h2>
             <nav className="flex flex-col gap-2">
                <AdminNavBtn active={activeTab === 'products'} onClick={() => setActiveTab('products')} icon={<Package size={18} />} label="Products" />
                <AdminNavBtn active={activeTab === 'orders'} onClick={() => setActiveTab('orders')} icon={<ShoppingBag size={18} />} label="Orders" />
                <AdminNavBtn active={activeTab === 'blog'} onClick={() => setActiveTab('blog')} icon={<FileText size={18} />} label="Blog" />
                <AdminNavBtn active={activeTab === 'settings'} onClick={() => setActiveTab('settings')} icon={<Settings size={18} />} label="Settings" />
             </nav>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-grow">
          <AnimatePresence mode="wait">
            {activeTab === 'products' && <ProductsManager key="products" />}
            {activeTab === 'orders' && <OrdersManager key="orders" />}
            {activeTab === 'blog' && <BlogManager key="blog" />}
            {activeTab === 'settings' && <SettingsManager key="settings" />}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

function AdminNavBtn({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-4 px-6 py-4 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${
        active ? "bg-white text-black" : "text-white/40 hover:bg-white/5 hover:text-white"
      }`}
    >
      {icon} {label}
    </button>
  );
}

// --- Products Manager ---
function ProductsManager() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const fetchProducts = async () => {
    setLoading(true);
    const q = query(collection(db, "products"), orderBy("createdAt", "desc"));
    const snapshot = await getDocs(q);
    setProducts(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product)));
    setLoading(false);
  };

  useEffect(() => { fetchProducts(); }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Remove this piece from the vault?")) return;
    await deleteDoc(doc(db, "products", id));
    fetchProducts();
  };

  const addMockData = async () => {
     const mocks = [
        { name: "Proton Chronos", price: 2450, category: "Horology", description: "A time-warper in matte obsidian titanium. Floating tourbillon.", modelUrl: "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/DamagedHelmet/glTF-Binary/DamagedHelmet.glb", imageUrl: "https://picsum.photos/seed/proton/800/800", inventory: 5, variants: ["Titanium", "Carbon", "Gold"], featured: true, createdAt: serverTimestamp() },
        { name: "Neon Visor V1", price: 899, category: "Tech", description: "Holographic neural interface for deep space navigation.", modelUrl: "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/DamagedHelmet/glTF-Binary/DamagedHelmet.glb", imageUrl: "https://picsum.photos/seed/visor/800/800", inventory: 12, variants: ["Clear", "Midnight", "Solar"], featured: true, createdAt: serverTimestamp() },
        { name: "Orbital Sphere", price: 120, category: "Decor", description: "Anti-gravity desk accessory. Orbits your workspace.", modelUrl: "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/DamagedHelmet/glTF-Binary/DamagedHelmet.glb", imageUrl: "https://picsum.photos/seed/sphere/800/800", inventory: 50, featured: false, createdAt: serverTimestamp() }
     ];
     for (const m of mocks) {
        await addDoc(collection(db, "products"), m);
     }
     fetchProducts();
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-display font-bold uppercase">Inventory</h2>
        <div className="flex gap-4">
           <button onClick={addMockData} className="px-6 py-3 border border-orange-500/20 text-orange-500 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-orange-500/10">Add Mocks</button>
           <button onClick={() => { setEditingProduct(null); setShowModal(true); }} className="flex items-center gap-2 px-6 py-3 bg-white text-black rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-orange-500 hover:text-white transition-all">
             <Plus size={16} /> New Product
           </button>
        </div>
      </div>

      {loading ? <Loader2 className="animate-spin mx-auto text-orange-500" /> : (
        <div className="grid grid-cols-1 gap-4">
          {products.map(p => (
            <div key={p.id} className="glass p-6 rounded-[2rem] flex items-center gap-6 group hover:border-white/20 transition-all">
              <img src={p.imageUrl} alt="" className="w-20 h-20 rounded-2xl object-cover bg-white/5 opacity-50" referrerPolicy="no-referrer" />
              <div className="flex-grow">
                <h4 className="text-xl font-display font-bold">{p.name}</h4>
                <p className="text-xs font-mono text-white/40 uppercase tracking-widest">{p.category} — {formatPrice(p.price)} — {p.inventory} Stock</p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => { setEditingProduct(p); setShowModal(true); }} className="p-3 hover:bg-white/10 rounded-full text-white/40 hover:text-white transition-colors"><Edit2 size={18} /></button>
                <button onClick={() => handleDelete(p.id)} className="p-3 hover:bg-red-500/10 rounded-full text-white/40 hover:text-red-500 transition-colors"><Trash2 size={18} /></button>
              </div>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <ProductModal
          product={editingProduct}
          onClose={() => setShowModal(false)}
          onSave={() => { setShowModal(false); fetchProducts(); }}
        />
      )}
    </motion.div>
  );
}

function ProductModal({ product, onClose, onSave }: { product: Product | null, onClose: () => void, onSave: () => void }) {
  const [formData, setFormData] = useState<Partial<Product>>(product || {
    name: "", description: "", price: 0, category: "", modelUrl: "", imageUrl: "", inventory: 10, variants: [], featured: false
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (product) {
        await updateDoc(doc(db, "products", product.id), { ...formData, updatedAt: serverTimestamp() });
      } else {
        await addDoc(collection(db, "products"), { ...formData, createdAt: serverTimestamp() });
      }
      onSave();
    } catch (error) {
      console.error("Save failed:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-6 sm:p-12">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={onClose} />
      <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="relative w-full max-w-2xl glass p-10 rounded-[3rem] max-h-full overflow-y-auto no-scrollbar">
        <h3 className="text-3xl font-display font-bold uppercase mb-8">{product ? "Edit Piece" : "New Piece"}</h3>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
             <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-widest text-white/30 ml-2">Name</label>
                <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full glass-dark rounded-2xl px-6 py-3 text-sm focus:border-white/20 outline-none" />
             </div>
             <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-widest text-white/30 ml-2">Category</label>
                <input required type="text" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className="w-full glass-dark rounded-2xl px-6 py-3 text-sm focus:border-white/20 outline-none" />
             </div>
          </div>
          <div className="space-y-1">
             <label className="text-[10px] font-bold uppercase tracking-widest text-white/30 ml-2">Description</label>
             <textarea rows={3} value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full glass-dark rounded-2xl px-6 py-3 text-sm focus:border-white/20 outline-none" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
             <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-widest text-white/30 ml-2">Price ($)</label>
                <input required type="number" value={formData.price} onChange={e => setFormData({...formData, price: Number(e.target.value)})} className="w-full glass-dark rounded-2xl px-6 py-3 text-sm focus:border-white/20 outline-none" />
             </div>
             <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-widest text-white/30 ml-2">Inventory</label>
                <input required type="number" value={formData.inventory} onChange={e => setFormData({...formData, inventory: Number(e.target.value)})} className="w-full glass-dark rounded-2xl px-6 py-3 text-sm focus:border-white/20 outline-none" />
             </div>
          </div>
          <div className="space-y-1">
             <label className="text-[10px] font-bold uppercase tracking-widest text-white/30 ml-2">Image URL</label>
             <input required type="text" value={formData.imageUrl} onChange={e => setFormData({...formData, imageUrl: e.target.value})} className="w-full glass-dark rounded-2xl px-6 py-3 text-sm focus:border-white/20 outline-none" />
          </div>
          <div className="space-y-1">
             <label className="text-[10px] font-bold uppercase tracking-widest text-white/30 ml-2">3D Model GLB URL</label>
             <input required type="text" value={formData.modelUrl} onChange={e => setFormData({...formData, modelUrl: e.target.value})} className="w-full glass-dark rounded-2xl px-6 py-3 text-sm focus:border-white/20 outline-none" />
          </div>

          <div className="flex gap-4 pt-4">
             <button type="button" onClick={onClose} className="flex-grow py-4 border border-white/10 rounded-full text-[10px] font-bold uppercase tracking-widest">Cancel</button>
             <button disabled={loading} type="submit" className="flex-grow py-4 bg-white text-black rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-orange-500 hover:text-white transition-all flex items-center justify-center gap-2">
                {loading ? <Loader2 size={16} className="animate-spin" /> : <><Save size={16} /> Save Piece</>}
             </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}

// --- Orders Manager ---
function OrdersManager() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchOrders() {
      const q = query(collection(db, "orders"), orderBy("createdAt", "desc"));
      const snapshot = await getDocs(q);
      setOrders(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Order)));
      setLoading(false);
    }
    fetchOrders();
  }, []);

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
      <h2 className="text-3xl font-display font-bold uppercase mb-8">Order History</h2>
      {loading ? <Loader2 className="animate-spin mx-auto text-orange-500" /> : (
        <div className="space-y-4">
          {orders.map(o => (
            <div key={o.id} className="glass p-8 rounded-[2.5rem] flex flex-col sm:flex-row justify-between gap-6">
              <div>
                <span className="text-[10px] font-mono text-white/20 mb-2 block tracking-widest uppercase">ID: {o.id}</span>
                <p className="font-bold text-lg mb-1">{o.userEmail}</p>
                <div className="flex flex-wrap gap-2">
                   {o.items.map((it, idx) => (
                     <span key={idx} className="text-[9px] uppercase font-bold tracking-widest bg-white/5 px-3 py-1 rounded-full">{it.quantity}x {it.name}</span>
                   ))}
                </div>
              </div>
              <div className="text-right flex flex-col justify-center">
                <p className="font-mono text-xl font-bold mb-2">{formatPrice(o.total)}</p>
                <span className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] inline-block ${
                  o.status === 'paid' ? 'bg-green-500/10 text-green-500' : 'bg-orange-500/10 text-orange-500'
                }`}>
                  {o.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );
}

// --- Blog Manager ---
function BlogManager() {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="h-96 flex flex-col items-center justify-center glass rounded-[3rem]">
       <FileText className="text-white/10 mb-4" size={48} />
       <h2 className="text-xl font-display font-bold uppercase mb-2">Blog Engine</h2>
       <p className="text-white/40 text-sm">Content management system coming in the next patch.</p>
    </motion.div>
  );
}

// --- Settings Manager ---
function SettingsManager() {
  const { config, updateConfig } = useSiteConfig();
  const [localConfig, setLocalConfig] = useState(config);
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      for (const key in localConfig) {
        if (localConfig[key] !== config[key]) {
          await updateConfig(key, localConfig[key]);
        }
      }
      alert("Customizations synchronized successfully.");
    } catch (e) {
      console.error(e);
    } finally {
      setSaving(false);
    }
  };

  const colors = [
    { name: 'Orange', value: '#f97316' },
    { name: 'Blue', value: '#3b82f6' },
    { name: 'Purple', value: '#a855f7' },
    { name: 'Emerald', value: '#10b981' },
    { name: 'Rose', value: '#f43f5e' }
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="p-10 glass rounded-[3rem]">
       <h2 className="text-3xl font-display font-bold uppercase mb-8">Core Configuration</h2>
       <div className="space-y-8">
          <div className="space-y-2">
             <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-2">Store Brand Name</label>
             <input
               type="text"
               value={localConfig.siteName}
               onChange={e => setLocalConfig({...localConfig, siteName: e.target.value})}
               className="w-full glass-dark rounded-2xl px-6 py-4 text-sm focus:border-white/20 outline-none"
             />
          </div>

          <div className="space-y-2">
             <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-2">Hero Headline (Use \n for new line)</label>
             <textarea
               value={localConfig.heroHeadline}
               onChange={e => setLocalConfig({...localConfig, heroHeadline: e.target.value})}
               className="w-full glass-dark rounded-2xl px-6 py-4 text-sm focus:border-white/20 outline-none"
               rows={2}
             />
          </div>

          <div className="space-y-2">
             <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-2">Hero Description</label>
             <textarea
               value={localConfig.heroSubtext}
               onChange={e => setLocalConfig({...localConfig, heroSubtext: e.target.value})}
               className="w-full glass-dark rounded-2xl px-6 py-4 text-sm focus:border-white/20 outline-none"
               rows={3}
             />
          </div>

          <div className="space-y-4">
             <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-2">Accent Hue</label>
             <div className="flex flex-wrap gap-4">
                {colors.map(c => (
                  <button
                    key={c.value}
                    onClick={() => setLocalConfig({...localConfig, accentColor: c.value})}
                    className={`w-12 h-12 rounded-full transition-all flex items-center justify-center ${
                      localConfig.accentColor === c.value ? "ring-2 ring-white scale-110" : "opacity-60 scale-100"
                    }`}
                    style={{ backgroundColor: c.value }}
                  >
                    {localConfig.accentColor === c.value && <Save size={16} className="text-white" />}
                  </button>
                ))}
             </div>
          </div>

          <div className="pt-4">
            <button
              onClick={handleSave}
              disabled={saving}
              className="w-full md:w-auto px-10 py-5 bg-white text-black rounded-full text-xs font-bold uppercase tracking-widest hover:bg-orange-500 hover:text-white transition-all flex items-center justify-center gap-3 shadow-xl"
            >
              {saving ? <Loader2 className="animate-spin" /> : <><Save size={18} /> Update Global State</>}
            </button>
          </div>
       </div>
    </motion.div>
  );
}
