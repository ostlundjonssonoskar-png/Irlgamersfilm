import { Suspense } from "react";
import { RentalsView } from "@/components/RentalsView";

export const metadata = {
  title: "Mina hyrfilmer",
};

export default function RentalsPage() {
  return (
    <Suspense fallback={<p className="mx-auto max-w-3xl px-4 py-16 text-white/70">Laddar hyrfilmerna…</p>}>
      <RentalsView />
    </Suspense>
  );
}
