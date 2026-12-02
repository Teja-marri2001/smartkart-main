import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { getProducts, getProductsByCategory, getFlashDeals, searchProducts, addToCart, addToWishlist } from "../lib/api";
import { useAuth } from "../context/AuthContext";
import ProductCard from "../components/product/ProductCard";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";

export default function ProductsPage() {
  const [params, setParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [search, setSearch] = useState(params.get("q") || "");
  const [sort, setSort] = useState("id");
  const { user } = useAuth();
  const navigate = useNavigate();

  const categoryId = params.get("category");
  const deals = params.get("deals");

  useEffect(() => {
    loadProducts(0);
  }, [categoryId, deals, sort]);

  const loadProducts = async (p = page) => {
    try {
      let data;
      if (search) data = await searchProducts(search, p);
      else if (deals === "flash") data = await getFlashDeals();
      else if (categoryId) data = await getProductsByCategory(categoryId, p);
      else data = await getProducts({ page: p, size: 12, sort, direction: "ASC" });
      setProducts(data.content || []);
      setTotalPages(data.totalPages || 1);
      setPage(p);
    } catch (e) { console.error(e); }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    loadProducts(0);
  };

  const handleAddToCart = async (id) => {
    if (!user.isLoggedIn) return navigate("/login");
    try { await addToCart(id); } catch (e) { alert(e.response?.data?.message || e.message); }
  };

  const handleAddToWishlist = async (id) => {
    if (!user.isLoggedIn) return navigate("/login");
    try { await addToWishlist(id); } catch (e) { alert(e.response?.data?.message || e.message); }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold">
            {deals === "flash" ? "Flash Deals" : categoryId ? (products[0]?.category || "Category") : "All Products"}
          </h1>
          <p className="text-slate-500">{products.length} products found</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <form onSubmit={handleSearch} className="flex gap-2">
            <Input placeholder="Search products..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-64" />
            <Button type="submit" variant="outline">Search</Button>
          </form>
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-xl border border-slate-200 px-3 text-sm dark:border-slate-700 dark:bg-slate-900">
            <option value="id">Default</option>
            <option value="price">Price</option>
            <option value="rating">Rating</option>
            <option value="name">Name</option>
          </select>
        </div>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} onAddToCart={handleAddToCart} onAddToWishlist={handleAddToWishlist} />
        ))}
      </div>
      {totalPages > 1 && (
        <div className="mt-10 flex justify-center gap-3">
          <Button variant="outline" disabled={page === 0} onClick={() => loadProducts(page - 1)}>Previous</Button>
          <span className="flex items-center text-sm text-slate-500">Page {page + 1} of {totalPages}</span>
          <Button variant="outline" disabled={page >= totalPages - 1} onClick={() => loadProducts(page + 1)}>Next</Button>
        </div>
      )}
    </div>
  );
}
