import { motion } from "framer-motion";
import { FiStar } from "react-icons/fi";

const testimonials = [
  { name: "Priya Sharma", role: "Software Engineer", text: "NovaCart's checkout flow is incredibly smooth. The UI feels like a premium SaaS product!", rating: 5 },
  { name: "Arjun Patel", role: "Product Designer", text: "Love the dark mode and product discovery. Perfect portfolio project showcasing full-stack skills.", rating: 5 },
  { name: "Sneha Reddy", role: "CS Graduate", text: "The admin dashboard and order management features make this stand out from typical college projects.", rating: 5 },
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
