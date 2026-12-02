import { Link } from "react-router-dom";
import { FiGithub, FiTwitter, FiInstagram, FiMail } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg gradient-brand font-bold text-white">S</div>
              <span className="font-display text-lg font-bold">SmartKart</span>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Premium e-commerce experience built with Spring Boot & React. Shop smarter, live better.
            </p>
          </div>
          <div>
            <h4 className="mb-4 font-semibold">Shop</h4>
            <ul className="space-y-2 text-sm text-slate-500 dark:text-slate-400">
              <li><Link to="/products" className="hover:text-brand-600">All Products</Link></li>
              <li><Link to="/products?deals=flash" className="hover:text-brand-600">Flash Deals</Link></li>
              <li><Link to="/wishlist" className="hover:text-brand-600">Wishlist</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 font-semibold">Account</h4>
            <ul className="space-y-2 text-sm text-slate-500 dark:text-slate-400">
              <li><Link to="/login" className="hover:text-brand-600">Login</Link></li>
              <li><Link to="/register" className="hover:text-brand-600">Register</Link></li>
              <li><Link to="/orders" className="hover:text-brand-600">Order History</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 font-semibold">Newsletter</h4>
            <p className="mb-3 text-sm text-slate-500">Get exclusive deals and updates.</p>
            <div className="flex gap-2">
              <input type="email" placeholder="your@email.com" className="flex-1 rounded-xl border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900" />
              <button className="rounded-xl gradient-brand px-4 py-2 text-sm font-medium text-white">Join</button>
            </div>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-8 dark:border-slate-800 md:flex-row">
          <p className="text-sm text-slate-500">© 2026 SmartKart. All rights reserved.</p>
          <div className="flex gap-4 text-slate-400">
            <FiGithub className="hover:text-brand-600 cursor-pointer" />
            <FiTwitter className="hover:text-brand-600 cursor-pointer" />
            <FiInstagram className="hover:text-brand-600 cursor-pointer" />
            <FiMail className="hover:text-brand-600 cursor-pointer" />
          </div>
        </div>
      </div>
    </footer>
  );
}
