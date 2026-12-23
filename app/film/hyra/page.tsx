import { Suspense } from "react";
import { RentalCheckoutForm } from "@/components/RentalCheckoutForm";

export const metadata = {
  title: "Hyr film",
};

export default function RentalCheckoutPage() {
  return (
    <Suspense fallback={<p className="px-4 py-16 text-white/70">Laddar hyrkassan…</p>}>
      <RentalCheckoutForm />
    </Suspense>
  );
}
