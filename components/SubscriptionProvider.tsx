"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { getPlan } from "@/lib/plans";
import { readSubscription, writeSubscription } from "@/lib/subscription-storage";
import type { BillingPeriod, PlanId, Subscription } from "@/lib/types";

type SubscriptionContextValue = {
  ready: boolean;
  subscription: Subscription | null;
  plan: ReturnType<typeof getPlan> | null;
  activate: (planId: PlanId, period: BillingPeriod, email: string) => void;
  cancel: () => void;
};

const SubscriptionContext = createContext<SubscriptionContextValue | null>(null);
const CHANGE_EVENT = "irlgamers-film-prenumeration";

function emitChange() {
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function subscribe(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(CHANGE_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(CHANGE_EVENT, onStoreChange);
  };
}

function getSnapshot() {
  return JSON.stringify(readSubscription());
}

function getServerSnapshot() {
  return "null";
}

function subscribeHydration() {
  return () => {};
}

export function SubscriptionProvider({ children }: { children: ReactNode }) {
  const hydrated = useSyncExternalStore(subscribeHydration, () => true, () => false);
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const subscription = useMemo(() => {
    if (!hydrated || snapshot === "null") return null;
    try {
      return JSON.parse(snapshot) as Subscription;
    } catch {
      return null;
    }
  }, [hydrated, snapshot]);

  const activate = useCallback((planId: PlanId, period: BillingPeriod, email: string) => {
    writeSubscription({
      planId,
      period,
      email,
      startedAt: new Date().toISOString(),
    });
    emitChange();
  }, []);

  const cancel = useCallback(() => {
    writeSubscription(null);
    emitChange();
  }, []);

  const value = useMemo<SubscriptionContextValue>(
    () => ({
      ready: hydrated,
      subscription,
      plan: subscription ? getPlan(subscription.planId) : null,
      activate,
      cancel,
    }),
    [activate, cancel, hydrated, subscription],
  );

  return <SubscriptionContext.Provider value={value}>{children}</SubscriptionContext.Provider>;
}

export function useSubscription() {
  const context = useContext(SubscriptionContext);
  if (!context) {
    throw new Error("useSubscription måste användas inom SubscriptionProvider");
  }
  return context;
}
