import { useState } from "react";
import { Link } from "react-router-dom";
import { forgotPassword } from "../lib/api";
import Button from "../components/ui/Button";
import Input, { Label } from "../components/ui/Input";
import Card, { CardContent, CardHeader, CardTitle } from "../components/ui/Card";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await forgotPassword(email);
      setMessage(res.message + " Check backend console for reset link.");
    } catch (err) {
      setMessage(err.response?.data?.message || "Request failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4">
      <Card className="w-full max-w-md glass">
        <CardHeader><CardTitle>Forgot Password</CardTitle></CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div><Label>Email</Label><Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></div>
            {message && <p className="text-sm text-brand-600">{message}</p>}
            <Button type="submit" className="w-full" disabled={loading}>Send Reset Link</Button>
          </form>
          <Link to="/login" className="mt-4 block text-center text-sm text-brand-600">Back to login</Link>
        </CardContent>
      </Card>
    </div>
  );
}
