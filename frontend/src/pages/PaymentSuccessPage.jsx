import { Link, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { FiCheckCircle } from "react-icons/fi";
import Button from "../components/ui/Button";

export default function PaymentSuccessPage() {
  const [params] = useSearchParams();
  const orderId = params.get("orderId");

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4">
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
        <FiCheckCircle className="mx-auto text-6xl text-emerald-500" />
        <h1 className="mt-6 font-display text-3xl font-bold">Payment Successful!</h1>
        <p className="mt-3 text-slate-500">Your order #{orderId} has been placed successfully.</p>
        <p className="mt-1 text-sm text-slate-400">This is a mock payment flow — no real transaction occurred.</p>
        <div className="mt-8 flex justify-center gap-4">
          <Link to={`/orders/${orderId}`}><Button variant="outline">View Order</Button></Link>
          <Link to="/products"><Button>Continue Shopping</Button></Link>
        </div>
      </motion.div>
    </div>
  );
}
