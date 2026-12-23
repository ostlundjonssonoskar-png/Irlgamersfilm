import { Suspense } from "react";
import { CheckoutForm } from "@/components/CheckoutForm";

export const metadata = {
  title: "Kassa",
};

export default function CheckoutPage() {
  return (
    <Suspense fallback={<p className="px-4 py-16 text-white/70">Laddar kassan…</p>}>
      <CheckoutForm />
    </Suspense>
  );
}
