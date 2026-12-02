import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import SafeImage from "../ui/SafeImage";

export default function CategoryGrid({ categories }) {
  return (
    <section className="bg-slate-50 py-16 dark:bg-slate-900/50">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <h2 className="mb-10 text-center font-display text-3xl font-bold">Shop by Category</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {categories.map((cat, i) => (
            <motion.div key={cat.id} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.05 }} viewport={{ once: true }}>
              <Link
                to={`/products?category=${cat.id}`}
                className="group relative block overflow-hidden rounded-2xl"
              >
                <SafeImage src={cat.imageUrl} alt={cat.name} className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <h3 className="text-lg font-bold text-white">{cat.name}</h3>
                  <p className="text-sm text-white/80">{cat.description}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
