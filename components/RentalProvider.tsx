"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { activeRentals, findRental, isRentalActive } from "@/lib/access";
import { createRental, readRentals, writeRentals } from "@/lib/rental-storage";
import type { Rental } from "@/lib/types";

type RentalContextValue = {
  ready: boolean;
  now: number;
  rentals: Rental[];
  active: Rental[];
  getRental: (slug: string) => Rental | null;
  rent: (input: { slug: string; title: string; priceSek: number; email: string }) => Rental;
  expire: (slug: string) => void;
  clearAll: () => void;
};

const RentalContext = createContext<RentalContextValue | null>(null);
const CHANGE_EVENT = "irlgamers-film-hyror";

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
  return JSON.stringify(readRentals());
}

function getServerSnapshot() {
  return "[]";
}

function subscribeHydration() {
  return () => {};
}

let clockNow = 0;
let clockInterval: number | null = null;
const clockListeners = new Set<() => void>();

function subscribeClock(onStoreChange: () => void) {
  clockListeners.add(onStoreChange);
  if (clockInterval == null) {
    clockNow = Date.now();
    clockInterval = window.setInterval(() => {
      clockNow = Date.now();
      clockListeners.forEach((listener) => listener());
    }, 1000);
  }
  return () => {
    clockListeners.delete(onStoreChange);
    if (clockListeners.size === 0 && clockInterval != null) {
      window.clearInterval(clockInterval);
      clockInterval = null;
    }
  };
}

function getClockSnapshot() {
  return clockNow;
}

function getServerClockSnapshot() {
  return 0;
}

export function RentalProvider({ children }: { children: ReactNode }) {
  const hydrated = useSyncExternalStore(subscribeHydration, () => true, () => false);
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const now = useSyncExternalStore(subscribeClock, getClockSnapshot, getServerClockSnapshot);

  const rentals = useMemo(() => {
    if (!hydrated) return [];
    try {
      return JSON.parse(snapshot) as Rental[];
    } catch {
      return [];
    }
  }, [hydrated, snapshot]);

  const active = useMemo(() => activeRentals(rentals, now), [now, rentals]);

  useEffect(() => {
    if (!hydrated) return;
    const expired = rentals.filter((rental) => !isRentalActive(rental, Date.now()));
    if (expired.length === 0) return;
    writeRentals(rentals.filter((rental) => isRentalActive(rental, Date.now())));
    emitChange();
  }, [hydrated, now, rentals]);

  const getRental = useCallback(
    (slug: string) => {
      const rental = findRental(rentals, slug);
      return isRentalActive(rental, now) ? rental : null;
    },
    [now, rentals],
  );

  const rent = useCallback((input: { slug: string; title: string; priceSek: number; email: string }) => {
    const rental = createRental(input);
    const next = [...readRentals().filter((item) => item.slug !== input.slug), rental];
    writeRentals(next);
    emitChange();
    return rental;
  }, []);

  const expire = useCallback((slug: string) => {
    const next = readRentals().map((rental) =>
      rental.slug === slug ? { ...rental, expiresAt: new Date(Date.now() - 1000).toISOString() } : rental,
    );
    writeRentals(next.filter((rental) => isRentalActive(rental, Date.now())));
    emitChange();
  }, []);

  const clearAll = useCallback(() => {
    writeRentals([]);
    emitChange();
  }, []);

  const value = useMemo<RentalContextValue>(
    () => ({
      ready: hydrated,
      now,
      rentals,
      active,
      getRental,
      rent,
      expire,
      clearAll,
    }),
    [active, clearAll, expire, getRental, hydrated, now, rent, rentals],
  );

  return <RentalContext.Provider value={value}>{children}</RentalContext.Provider>;
}

export function useRentals() {
  const context = useContext(RentalContext);
  if (!context) {
    throw new Error("useRentals måste användas inom RentalProvider");
  }
  return context;
}
