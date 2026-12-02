import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiMinus, FiPlus, FiTrash2, FiBookmark } from "react-icons/fi";
import { getCart, getSavedForLater, incrementCart, decrementCart, removeFromCart, saveForLater, moveToCart } from "../lib/api";
import { formatPrice } from "../lib/utils";
import Button from "../components/ui/Button";
import Card, { CardContent, CardHeader, CardTitle } from "../components/ui/Card";
import SafeImage from "../components/ui/SafeImage";

export default function CartPage() {
  const [items, setItems] = useState([]);
  const [saved, setSaved] = useState([]);
  const navigate = useNavigate();

  const load = () => {
    getCart().then(setItems).catch(() => navigate("/login"));
    getSavedForLater().then(setSaved).catch(() => {});
  };

  useEffect(() => { load(); }, []);

  const subtotal = items.reduce((s, i) => s + Number(i.lineTotal), 0);
  const tax = subtotal * 0.1;
  const delivery = items.length ? 49 : 0;
  const total = subtotal + tax + delivery;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
      <h1 className="mb-8 font-display text-3xl font-bold">Shopping Cart</h1>
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          {!items.length ? (
            <Card><CardContent className="py-12 text-center">
              <p className="text-slate-500">Your cart is empty</p>
              <Link to="/products"><Button className="mt-4">Continue Shopping</Button></Link>
            </CardContent></Card>
          ) : items.map((item) => (
            <Card key={item.id}>
              <CardContent className="flex gap-4 py-4">
                <Link to={`/products/${item.productId}`} className="shrink-0">
                  <SafeImage src={item.imageUrl} alt={item.productName} className="h-24 w-24 rounded-xl object-cover" />
                </Link>
                <div className="flex-1">
                  <h3 className="font-semibold">{item.productName}</h3>
                  <p className="text-brand-600">{formatPrice(item.discountedPrice)}</p>
                  <div className="mt-3 flex items-center gap-3">
                    <button onClick={() => decrementCart(item.id).then(load)} className="rounded-lg border p-1.5"><FiMinus size={14} /></button>
                    <span>{item.quantity}</span>
                    <button onClick={() => incrementCart(item.id).then(load)} className="rounded-lg border p-1.5"><FiPlus size={14} /></button>
                    <button onClick={() => saveForLater(item.id).then(load)} className="ml-auto flex items-center gap-1 text-sm text-slate-500 hover:text-brand-600"><FiBookmark /> Save</button>
                    <button onClick={() => removeFromCart(item.id).then(load)} className="text-red-500"><FiTrash2 /></button>
                  </div>
                </div>
                <p className="font-semibold">{formatPrice(item.lineTotal)}</p>
              </CardContent>
            </Card>
          ))}

          {saved.length > 0 && (
            <>
              <h2 className="mt-8 text-xl font-bold">Saved for Later</h2>
              {saved.map((item) => (
                <Card key={item.id}><CardContent className="flex items-center gap-4 py-4">
                  <SafeImage src={item.imageUrl} alt={item.productName} className="h-16 w-16 shrink-0 rounded-lg object-cover" />
                  <span className="flex-1">{item.productName}</span>
                  <Button variant="outline" size="sm" onClick={() => moveToCart(item.id).then(load)}>Move to Cart</Button>
                </CardContent></Card>
              ))}
            </>
          )}
        </div>

        <Card className="h-fit">
          <CardHeader><CardTitle>Order Summary</CardTitle></CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="flex justify-between"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
            <div className="flex justify-between"><span>Tax (10%)</span><span>{formatPrice(tax)}</span></div>
            <div className="flex justify-between"><span>Delivery</span><span>{formatPrice(delivery)}</span></div>
            <div className="border-t pt-3 flex justify-between font-bold text-base"><span>Total</span><span>{formatPrice(total)}</span></div>
            <Button className="mt-4 w-full" disabled={!items.length} onClick={() => navigate("/checkout")}>Proceed to Checkout</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
