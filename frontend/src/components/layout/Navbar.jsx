import { Link } from "react-router-dom";
import { FiShoppingCart, FiHeart, FiSun, FiMoon, FiUser, FiMenu, FiX } from "react-icons/fi";
import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../context/ThemeContext";
import Button from "../ui/Button";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { to: "/products", label: "Shop" },
    { to: "/products?deals=flash", label: "Deals" },
    { to: "/orders", label: "Orders", auth: true },
    { to: "/wishlist", label: "Wishlist", auth: true },
  ];

  return (
    <header className="sticky top-0 z-50 glass">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 lg:px-8">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl gradient-brand text-lg font-bold text-white shadow-lg">
            S
          </div>
          <span className="font-display text-xl font-bold tracking-tight">
            Smart<span className="text-gradient">Kart</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {links.filter((l) => !l.auth || user.isLoggedIn).map((l) => (
            <Link key={l.to} to={l.to} className="text-sm font-medium text-slate-600 transition hover:text-brand-600 dark:text-slate-300 dark:hover:text-brand-400">
              {l.label}
            </Link>
          ))}
          {user.role === "ADMIN" && (
            <Link to="/admin" className="text-sm font-medium text-brand-600">Admin</Link>
          )}
        </nav>

        <div className="flex items-center gap-2">
          <button onClick={toggleTheme} className="rounded-xl p-2.5 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800" aria-label="Toggle theme">
            {theme === "dark" ? <FiSun size={18} /> : <FiMoon size={18} />}
          </button>
          <Link to="/cart" className="relative rounded-xl p-2.5 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800">
            <FiShoppingCart size={18} />
          </Link>
          {user.isLoggedIn ? (
            <div className="hidden items-center gap-2 md:flex">
              <span className="text-sm text-slate-600 dark:text-slate-400">{user.name}</span>
              <Button variant="outline" size="sm" onClick={logout}>Logout</Button>
            </div>
          ) : (
            <div className="hidden items-center gap-2 md:flex">
              <Link to="/login"><Button variant="ghost" size="sm">Login</Button></Link>
              <Link to="/register"><Button size="sm">Sign Up</Button></Link>
            </div>
          )}
          <button className="rounded-xl p-2.5 md:hidden" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 px-4 py-4 dark:border-slate-800 md:hidden">
          {links.filter((l) => !l.auth || user.isLoggedIn).map((l) => (
            <Link key={l.to} to={l.to} className="block py-2 text-sm font-medium" onClick={() => setMobileOpen(false)}>
              {l.label}
            </Link>
          ))}
          {!user.isLoggedIn ? (
            <div className="mt-3 flex gap-2">
              <Link to="/login" className="flex-1"><Button variant="outline" className="w-full" size="sm">Login</Button></Link>
              <Link to="/register" className="flex-1"><Button className="w-full" size="sm">Sign Up</Button></Link>
            </div>
          ) : (
            <Button variant="outline" size="sm" className="mt-3 w-full" onClick={logout}>Logout</Button>
          )}
        </div>
      )}
    </header>
  );
}
