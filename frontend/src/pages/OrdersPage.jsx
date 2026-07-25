import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getOrders } from "../lib/api";
import { formatPrice } from "../lib/utils";
import Badge from "../components/ui/Badge";
import Card, { CardContent } from "../components/ui/Card";

const statusVariant = { PENDING: "warning", CONFIRMED: "default", SHIPPED: "default", DELIVERED: "success" };

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    getOrders().then(setOrders).catch(() => navigate("/login"));
  }, []);

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 lg:px-8">
      <h1 className="mb-8 font-display text-3xl font-bold">Order History</h1>
      {!orders.length ? (
        <p className="text-slate-500">No orders yet.</p>
      ) : (
        <div className="space-y-4">
          {orders.map((o) => (
            <Link key={o.id} to={`/orders/${o.id}`}>
              <Card className="transition hover:shadow-md">
                <CardContent className="flex items-center justify-between py-4">
                  <div>
                    <p className="font-semibold">Order #{o.id}</p>
                    <p className="text-sm text-slate-500">{new Date(o.createdAt).toLocaleDateString()} · {o.items?.length} items</p>
                  </div>
                  <div className="text-right">
                    <Badge variant={statusVariant[o.status] || "default"}>{o.status}</Badge>
                    <p className="mt-1 font-bold">{formatPrice(o.total)}</p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
