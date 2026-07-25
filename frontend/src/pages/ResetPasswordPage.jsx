import { useState } from "react";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import { resetPassword } from "../lib/api";
import Button from "../components/ui/Button";
import Input, { Label } from "../components/ui/Input";
import Card, { CardContent, CardHeader, CardTitle } from "../components/ui/Card";

export default function ResetPasswordPage() {
  const [params] = useSearchParams();
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const token = params.get("token") || "";

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await resetPassword({ token, newPassword: password });
      setMessage(res.message);
      setTimeout(() => navigate("/login"), 2000);
    } catch (err) {
      setMessage(err.response?.data?.message || "Reset failed");
    }
  };

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4">
      <Card className="w-full max-w-md glass">
        <CardHeader><CardTitle>Reset Password</CardTitle></CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div><Label>New Password</Label><Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} /></div>
            {message && <p className="text-sm text-brand-600">{message}</p>}
            <Button type="submit" className="w-full">Reset Password</Button>
          </form>
          <Link to="/login" className="mt-4 block text-center text-sm text-brand-600">Back to login</Link>
        </CardContent>
      </Card>
    </div>
  );
}
