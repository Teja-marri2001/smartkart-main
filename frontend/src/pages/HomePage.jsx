import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getFeatured, getTrending, getFlashDeals, getCategories, addToCart, addToWishlist } from "../lib/api";
import { useAuth } from "../context/AuthContext";
import Hero from "../components/home/Hero";
import ProductSection from "../components/home/ProductSection";
import CategoryGrid from "../components/home/CategoryGrid";
import Testimonials from "../components/home/Testimonials";

export default function HomePage() {
  const [featured, setFeatured] = useState([]);
  const [trending, setTrending] = useState([]);
  const [flashDeals, setFlashDeals] = useState([]);
  const [categories, setCategories] = useState([]);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    Promise.all([getFeatured(), getTrending(), getFlashDeals(), getCategories()])
      .then(([f, t, fd, c]) => {
        setFeatured(f.content || []);
        setTrending(t.content || []);
        setFlashDeals(fd.content || []);
        setCategories(c || []);
      })
      .catch(console.error);
  }, []);

  const handleAddToCart = async (id) => {
    if (!user.isLoggedIn) return navigate("/login");
    try { await addToCart(id); } catch (e) { alert(e.response?.data?.message || e.message); }
  };

  const handleAddToWishlist = async (id) => {
    if (!user.isLoggedIn) return navigate("/login");
    try { await addToWishlist(id); } catch (e) { alert(e.response?.data?.message || e.message); }
  };

  return (
    <>
      <Hero />
      <ProductSection title="Featured Products" subtitle="Hand-picked premium selections" products={featured} onAddToCart={handleAddToCart} onAddToWishlist={handleAddToWishlist} linkTo="/products" />
      <CategoryGrid categories={categories} />
      <ProductSection title="Trending Now" subtitle="Most popular this week" products={trending} onAddToCart={handleAddToCart} onAddToWishlist={handleAddToWishlist} linkTo="/products" />
      <ProductSection title="Flash Deals" subtitle="Limited time offers" products={flashDeals} onAddToCart={handleAddToCart} onAddToWishlist={handleAddToWishlist} linkTo="/products?deals=flash" />
      <Testimonials />
    </>
  );
}
