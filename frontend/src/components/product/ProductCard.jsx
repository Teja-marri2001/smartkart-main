import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiHeart, FiShoppingCart, FiStar } from "react-icons/fi";
import { formatPrice, getDiscountedPrice } from "../../lib/utils";
import Button from "../ui/Button";
import Badge from "../ui/Badge";

export default function ProductCard({ product, onAddToCart, onAddToWishlist, compact = false }) {
  const discounted = getDiscountedPrice(Number(product.price), Number(product.discount));

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="group overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition hover:shadow-xl dark:border-slate-800 dark:bg-slate-900"
    >
      <Link to={`/products/${product.id}`} className="relative block aspect-square overflow-hidden bg-slate-100 dark:bg-slate-800">
        <img
          src={product.imageUrl || "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"}
          alt={product.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        {product.discount > 0 && (
          <Badge className="absolute left-3 top-3" variant="destructive">{product.discount}% OFF</Badge>
        )}
        {product.flashDeal && (
          <Badge className="absolute right-3 top-3" variant="warning">Flash Deal</Badge>
        )}
      </Link>
      <div className={compact ? "p-4" : "p-5"}>
        <p className="text-xs font-medium uppercase tracking-wider text-brand-600">{product.brand || product.category}</p>
        <Link to={`/products/${product.id}`}>
          <h3 className="mt-1 font-semibold leading-snug hover:text-brand-600">{product.name}</h3>
        </Link>
        {!compact && (
          <p className="mt-1 line-clamp-2 text-sm text-slate-500 dark:text-slate-400">{product.description}</p>
        )}
        <div className="mt-3 flex items-center gap-1 text-amber-500">
          <FiStar className="fill-current" size={14} />
          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{product.rating || "0"}</span>
          <span className="text-xs text-slate-400">({product.reviewCount || 0})</span>
        </div>
        <div className="mt-3 flex items-end justify-between">
          <div>
            <span className="text-lg font-bold">{formatPrice(discounted)}</span>
            {product.discount > 0 && (
              <span className="ml-2 text-sm text-slate-400 line-through">{formatPrice(product.price)}</span>
            )}
          </div>
        </div>
        <div className="mt-4 flex gap-2">
          <Button className="flex-1" size="sm" onClick={() => onAddToCart?.(product.id)}>
            <FiShoppingCart size={14} /> Add
          </Button>
          <Button variant="outline" size="sm" onClick={() => onAddToWishlist?.(product.id)}>
            <FiHeart size={14} />
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
