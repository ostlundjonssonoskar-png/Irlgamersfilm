import { Suspense } from "react";
import { AccountView } from "@/components/AccountView";

export const metadata = {
  title: "Mitt konto",
};

export default function AccountPage() {
  return (
    <Suspense fallback={<p className="mx-auto max-w-3xl px-4 py-16 text-white/70">Laddar kontot…</p>}>
      <AccountView />
    </Suspense>
  );
}
