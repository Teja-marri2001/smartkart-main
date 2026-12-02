import { motion } from "framer-motion";
import { FiStar } from "react-icons/fi";

const testimonials = [
  { name: "Priya S.", role: "Bengaluru", text: "Checkout took less than a minute and my earbuds arrived well packed. Smooth experience from start to finish.", rating: 5 },
  { name: "Arjun P.", role: "Ahmedabad", text: "Great flash deals and the wishlist makes it easy to wait for the right price. The site looks great in dark mode too.", rating: 5 },
  { name: "Sneha R.", role: "Hyderabad", text: "Love the skincare range. Product photos match exactly what I received, and order tracking is clear.", rating: 5 },
];

export default function Testimonials() {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <h2 className="mb-10 text-center font-display text-3xl font-bold">What Customers Say</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="glass rounded-2xl p-6"
            >
              <div className="mb-4 flex gap-1 text-amber-500">
                {Array.from({ length: t.rating }).map((_, j) => <FiStar key={j} className="fill-current" size={16} />)}
              </div>
              <p className="text-slate-600 dark:text-slate-300">"{t.text}"</p>
              <div className="mt-4">
                <p className="font-semibold">{t.name}</p>
                <p className="text-sm text-slate-500">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
