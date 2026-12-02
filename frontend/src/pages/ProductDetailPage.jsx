import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { FiStar } from "react-icons/fi";
import { getProduct, getReviews, addReview, addToCart, addToWishlist } from "../lib/api";
import { useAuth } from "../context/AuthContext";
import { formatPrice, getDiscountedPrice } from "../lib/utils";
import Button from "../components/ui/Button";
import Input, { Label, Textarea } from "../components/ui/Input";
import Badge from "../components/ui/Badge";
import SafeImage from "../components/ui/SafeImage";
import Card, { CardContent } from "../components/ui/Card";

export default function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    getProduct(id).then(setProduct).catch(console.error);
    getReviews(id).then(setReviews).catch(console.error);
  }, [id]);

  if (!product) return <div className="py-20 text-center">Loading...</div>;

  const discounted = getDiscountedPrice(Number(product.price), Number(product.discount));

  const handleReview = async (e) => {
    e.preventDefault();
    if (!user.isLoggedIn) return navigate("/login");
    try {
      await addReview(id, { rating, comment });
      setComment("");
      getReviews(id).then(setReviews);
      getProduct(id).then(setProduct);
    } catch (err) { alert(err.response?.data?.message || err.message); }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-2">
        <div className="overflow-hidden rounded-3xl bg-slate-100 dark:bg-slate-800">
          <SafeImage src={product.imageUrl} alt={product.name} loading="eager" className="aspect-square w-full object-cover" />
        </div>
        <div>
          <Badge>{product.brand}</Badge>
          <h1 className="mt-3 font-display text-4xl font-bold">{product.name}</h1>
          <div className="mt-2 flex items-center gap-2 text-amber-500">
            <FiStar className="fill-current" /> {product.rating} ({product.reviewCount} reviews)
          </div>
          <p className="mt-4 text-slate-600 dark:text-slate-400">{product.description}</p>
          <div className="mt-6 flex items-end gap-3">
            <span className="text-3xl font-bold">{formatPrice(discounted)}</span>
            {product.discount > 0 && <span className="text-lg text-slate-400 line-through">{formatPrice(product.price)}</span>}
          </div>
          <p className="mt-2 text-sm text-slate-500">{product.stock} in stock · {product.category}</p>
          <div className="mt-8 flex gap-3">
            <Button size="lg" onClick={async () => { if (!user.isLoggedIn) navigate("/login"); else { await addToCart(id); } }}>Add to Cart</Button>
            <Button variant="outline" size="lg" onClick={async () => { if (!user.isLoggedIn) navigate("/login"); else { await addToWishlist(id); } }}>Wishlist</Button>
          </div>
        </div>
      </div>

      <section className="mt-16">
        <h2 className="mb-6 text-2xl font-bold">Customer Reviews</h2>
        {user.isLoggedIn && (
          <Card className="mb-8">
            <CardContent>
              <form onSubmit={handleReview} className="space-y-4">
                <div>
                  <Label>Rating</Label>
                  <select value={rating} onChange={(e) => setRating(Number(e.target.value))} className="rounded-xl border px-3 py-2 dark:bg-slate-900">
                    {[5,4,3,2,1].map((r) => <option key={r} value={r}>{r} Stars</option>)}
                  </select>
                </div>
                <div><Label>Comment</Label><Textarea value={comment} onChange={(e) => setComment(e.target.value)} required /></div>
                <Button type="submit">Submit Review</Button>
              </form>
            </CardContent>
          </Card>
        )}
        <div className="space-y-4">
          {reviews.map((r) => (
            <Card key={r.id}><CardContent className="py-4">
              <div className="flex items-center justify-between">
                <span className="font-semibold">{r.userName}</span>
                <span className="text-amber-500">{"★".repeat(r.rating)}</span>
              </div>
              <p className="mt-2 text-slate-600 dark:text-slate-400">{r.comment}</p>
            </CardContent></Card>
          ))}
          {!reviews.length && <p className="text-slate-500">No reviews yet. Be the first!</p>}
        </div>
      </section>
    </div>
  );
}
