import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getOrder } from "../lib/api";
import { formatPrice } from "../lib/utils";
import Badge from "../components/ui/Badge";
import SafeImage from "../components/ui/SafeImage";
import Card, { CardContent, CardHeader, CardTitle } from "../components/ui/Card";

export default function OrderDetailPage() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    getOrder(id).then(setOrder).catch(() => navigate("/login"));
  }, [id]);

  if (!order) return <div className="py-20 text-center">Loading...</div>;

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 lg:px-8">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="font-display text-3xl font-bold">Order #{order.id}</h1>
        <Badge>{order.status}</Badge>
      </div>
      <Card className="mb-6">
        <CardHeader><CardTitle>Items</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          {order.items?.map((item) => (
            <div key={item.id} className="flex items-center gap-4">
              <SafeImage src={item.imageUrl} alt={item.productName} className="h-16 w-16 shrink-0 rounded-lg object-cover" />
              <div className="flex-1">
                <p className="font-medium">{item.productName}</p>
                <p className="text-sm text-slate-500">Qty: {item.quantity}</p>
              </div>
              <p className="font-semibold">{formatPrice(item.price * item.quantity)}</p>
            </div>
          ))}
        </CardContent>
      </Card>
      <Card>
        <CardContent className="space-y-2 pt-6 text-sm">
          <div className="flex justify-between"><span>Subtotal</span><span>{formatPrice(order.subtotal)}</span></div>
          <div className="flex justify-between"><span>Tax</span><span>{formatPrice(order.tax)}</span></div>
          <div className="flex justify-between"><span>Delivery</span><span>{formatPrice(order.deliveryFee)}</span></div>
          {order.discountAmount > 0 && <div className="flex justify-between text-emerald-600"><span>Discount ({order.couponCode})</span><span>-{formatPrice(order.discountAmount)}</span></div>}
          <div className="flex justify-between border-t pt-2 font-bold"><span>Total</span><span>{formatPrice(order.total)}</span></div>
          <div className="mt-4 border-t pt-4">
            <p className="font-medium">Shipping to</p>
            <p className="text-slate-500">{order.shippingFullName}, {order.shippingStreet}, {order.shippingCity}, {order.shippingState} {order.shippingZip}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
