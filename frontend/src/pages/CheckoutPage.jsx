import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { checkout } from "../lib/api";
import Button from "../components/ui/Button";
import Input, { Label } from "../components/ui/Input";
import Card, { CardContent, CardHeader, CardTitle } from "../components/ui/Card";

export default function CheckoutPage() {
  const [form, setForm] = useState({
    shippingFullName: localStorage.getItem("name") || "",
    shippingPhone: "",
    shippingStreet: "",
    shippingCity: "",
    shippingState: "",
    shippingZip: "",
    shippingCountry: "India",
    couponCode: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const order = await checkout(form);
      navigate(`/payment-success?orderId=${order.id}`);
    } catch (err) {
      setError(err.response?.data?.message || "Checkout failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 lg:px-8">
      <h1 className="mb-8 font-display text-3xl font-bold">Checkout</h1>
      <Card className="glass">
        <CardHeader><CardTitle>Shipping Address</CardTitle></CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
            {[
              ["shippingFullName", "Full Name", "text", true],
              ["shippingPhone", "Phone", "tel", true],
              ["shippingStreet", "Street Address", "text", true],
              ["shippingCity", "City", "text", true],
              ["shippingState", "State", "text", true],
              ["shippingZip", "ZIP Code", "text", true],
              ["couponCode", "Coupon Code (WELCOME10, FLASH20)", "text", false],
            ].map(([key, label, type, required]) => (
              <div key={key} className={key === "shippingStreet" ? "sm:col-span-2" : ""}>
                <Label>{label}</Label>
                <Input type={type} value={form[key]} required={required} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
              </div>
            ))}
            {error && <p className="sm:col-span-2 text-sm text-red-500">{error}</p>}
            <div className="sm:col-span-2">
              <Button type="submit" className="w-full" size="lg" disabled={loading}>
                {loading ? "Placing Order..." : "Place Order (Mock Payment)"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
