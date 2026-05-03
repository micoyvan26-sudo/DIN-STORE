import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Product } from "../types";
import { ArrowRight, Eye, ShoppingCart } from "lucide-react";
import { formatPrice } from "../lib/utils";
import { useCart } from "../hooks/useCart";

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative glass rounded-[2.5rem] p-4 flex flex-col gap-6"
    >
      {/* Product Image / Preview Container */}
      <div className="aspect-[4/5] rounded-[2rem] bg-white/[0.03] overflow-hidden relative border border-white/5">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-60 group-hover:opacity-100"
          referrerPolicy="no-referrer"
        />

        {/* Quick Actions Overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4 backdrop-blur-sm">
          <Link
            to={`/product/${product.id}`}
            className="p-4 bg-white text-black rounded-full hover:scale-110 active:scale-95 transition-all shadow-xl"
            title="View Details"
          >
            <Eye size={20} />
          </Link>
          <button
            onClick={() => addItem(product)}
            className="p-4 bg-orange-500 text-white rounded-full hover:scale-110 active:scale-95 transition-all shadow-xl"
            title="Add to Cart"
          >
            <ShoppingCart size={20} />
          </button>
        </div>
      </div>

      <div className="px-5 pb-4">
        <div className="flex justify-between items-start mb-2">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/30 mb-1 block">
              {product.category}
            </span>
            <h3 className="text-xl font-display font-medium tracking-tight group-hover:text-orange-500 transition-colors">
              {product.name}
            </h3>
          </div>
          <span className="font-mono text-lg font-bold">
            {formatPrice(product.price)}
          </span>
        </div>

        <p className="text-white/40 text-xs line-clamp-2 leading-relaxed mb-6 font-light">
          {product.description}
        </p>

        <Link
          to={`/product/${product.id}`}
          className="w-full flex items-center justify-center gap-2 py-4 border border-white/10 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-all"
        >
          Explore Piece <ArrowRight size={14} />
        </Link>
      </div>
    </motion.div>
  );
}
