import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getWishlist, removeFromWishlist, moveWishlistToCart } from "../lib/api";
import ProductCard from "../components/product/ProductCard";

export default function WishlistPage() {
  const [items, setItems] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    getWishlist().then(setItems).catch(() => navigate("/login"));
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
      <h1 className="mb-8 font-display text-3xl font-bold">My Wishlist</h1>
      {!items.length ? (
        <p className="text-slate-500">Your wishlist is empty.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              onAddToCart={() => moveWishlistToCart(p.id).then(() => getWishlist().then(setItems))}
              onAddToWishlist={() => removeFromWishlist(p.id).then(() => getWishlist().then(setItems))}
            />
          ))}
        </div>
      )}
    </div>
  );
}
