import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import ProductCard from "../product/ProductCard";

export default function ProductSection({ title, subtitle, products, onAddToCart, onAddToWishlist, linkTo }) {
  if (!products?.length) return null;

  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <h2 className="font-display text-3xl font-bold">{title}</h2>
            {subtitle && <p className="mt-2 text-slate-500">{subtitle}</p>}
          </div>
          {linkTo && (
            <Link to={linkTo} className="text-sm font-medium text-brand-600 hover:underline">
              View all →
            </Link>
          )}
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.slice(0, 4).map((p, i) => (
            <motion.div key={p.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }}>
              <ProductCard product={p} onAddToCart={onAddToCart} onAddToWishlist={onAddToWishlist} compact />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
