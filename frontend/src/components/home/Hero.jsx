import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowRight, FiTruck, FiShield, FiRefreshCw } from "react-icons/fi";
import Button from "../ui/Button";
import SafeImage from "../ui/SafeImage";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-linear-to-br from-brand-50 via-white to-cyan-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 lg:grid-cols-2 lg:px-8 lg:py-28">
        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
          <span className="inline-flex rounded-full bg-brand-100 px-4 py-1.5 text-sm font-medium text-brand-700 dark:bg-brand-900/40 dark:text-brand-300">
            New Season Collection 2026
          </span>
          <h1 className="mt-6 font-display text-4xl font-bold leading-tight tracking-tight md:text-6xl">
            Shop the future with{" "}
            <span className="text-gradient">SmartKart</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg text-slate-600 dark:text-slate-400">
            Discover premium products with seamless checkout, smart recommendations, and a shopping experience inspired by the best in tech.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/products"><Button size="lg">Explore Collection <FiArrowRight /></Button></Link>
            <Link to="/products?deals=flash"><Button variant="outline" size="lg">Flash Deals</Button></Link>
          </div>
          <div className="mt-12 grid grid-cols-3 gap-4">
            {[
              { icon: FiTruck, label: "Fast Delivery", sub: "Flat ₹49 shipping" },
              { icon: FiShield, label: "Secure Pay", sub: "Safe checkout" },
              { icon: FiRefreshCw, label: "Easy Returns", sub: "30-day policy" },
            ].map(({ icon: Icon, label, sub }) => (
              <div key={label} className="text-center md:text-left">
                <Icon className="mx-auto mb-2 text-brand-600 md:mx-0" size={20} />
                <p className="text-sm font-semibold">{label}</p>
                <p className="text-xs text-slate-500">{sub}</p>
              </div>
            ))}
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative"
        >
          <div className="glass rounded-3xl p-6">
            <SafeImage
              src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1000&q=80&auto=format&fit=crop"
              alt="Shopping bags with new-season products"
              loading="eager"
              className="aspect-[4/3] w-full rounded-2xl object-cover shadow-2xl"
            />
            <div className="absolute -bottom-4 -left-4 rounded-2xl glass p-4">
              <p className="text-2xl font-bold text-gradient">12K+</p>
              <p className="text-sm text-slate-500">Happy Customers</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
