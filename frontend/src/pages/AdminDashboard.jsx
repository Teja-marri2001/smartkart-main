import { useEffect, useState } from "react";
import { getDashboardStats, getAdminUsers, getProducts, updateOrderStatus, toggleUserEnabled, deleteProduct } from "../lib/api";
import { formatPrice } from "../lib/utils";
import Card, { CardContent, CardHeader, CardTitle } from "../components/ui/Card";
import Button from "../components/ui/Button";
import Badge from "../components/ui/Badge";

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);

  const load = () => {
    getDashboardStats().then(setStats);
    getAdminUsers().then(setUsers);
    getProducts({ size: 20 }).then((d) => setProducts(d.content || []));
  };

  useEffect(() => { load(); }, []);

  if (!stats) return <div className="py-20 text-center">Loading dashboard...</div>;

  const statCards = [
    { label: "Total Users", value: stats.totalUsers },
    { label: "Total Orders", value: stats.totalOrders },
    { label: "Total Products", value: stats.totalProducts },
    { label: "Total Revenue", value: formatPrice(stats.totalRevenue) },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
      <h1 className="mb-8 font-display text-3xl font-bold">Admin Dashboard</h1>

      <div className="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((s) => (
          <Card key={s.label} className="glass">
            <CardContent className="pt-6">
              <p className="text-sm text-slate-500">{s.label}</p>
              <p className="mt-1 text-2xl font-bold">{s.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>Manage Users</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {users.map((u) => (
              <div key={u.id} className="flex items-center justify-between rounded-xl border p-3 dark:border-slate-800">
                <div>
                  <p className="font-medium">{u.name}</p>
                  <p className="text-sm text-slate-500">{u.email}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={u.role === "ADMIN" ? "default" : "success"}>{u.role}</Badge>
                  {u.role !== "ADMIN" && (
                    <Button variant="outline" size="sm" onClick={() => toggleUserEnabled(u.id).then(load)}>
                      {u.enabled ? "Disable" : "Enable"}
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Products ({products.length})</CardTitle></CardHeader>
          <CardContent className="max-h-96 space-y-3 overflow-y-auto">
            {products.map((p) => (
              <div key={p.id} className="flex items-center justify-between rounded-xl border p-3 dark:border-slate-800">
                <div>
                  <p className="font-medium">{p.name}</p>
                  <p className="text-sm text-slate-500">{formatPrice(p.price)} · Stock: {p.stock}</p>
                </div>
                <Button variant="destructive" size="sm" onClick={() => deleteProduct(p.id).then(load)}>Delete</Button>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card className="mt-8">
        <CardHeader><CardTitle>Quick Actions</CardTitle></CardHeader>
        <CardContent>
          <p className="text-sm text-slate-500">
            Use Swagger UI at <a href="http://localhost:8081/swagger-ui.html" className="text-brand-600" target="_blank" rel="noreferrer">/swagger-ui.html</a> for full admin CRUD operations.
            Pending orders: {stats.pendingOrders} · Delivered: {stats.deliveredOrders}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
