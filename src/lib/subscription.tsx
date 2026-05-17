"use client";

import { createContext, useContext, useReducer } from "react";

export type Plan = "free" | "premium-monthly" | "premium-yearly";

type State = {
  plan: Plan;
  signedIn: boolean;
  // Verbrauchswerte für das Dashboard
  todayMl: number;
  goalMl: number;
  streakDays: number;
};

type Action =
  | { type: "signIn" }
  | { type: "signOut" }
  | { type: "subscribe"; plan: Exclude<Plan, "free"> }
  | { type: "cancel" }
  | { type: "logSip"; ml: number }
  | { type: "reset" };

const initial: State = {
  plan: "free",
  signedIn: true,
  todayMl: 1600,
  goalMl: 2500,
  streakDays: 7,
};

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "signIn":
      return { ...state, signedIn: true };
    case "signOut":
      return { ...state, signedIn: false };
    case "subscribe":
      return { ...state, plan: action.plan };
    case "cancel":
      return { ...state, plan: "free" };
    case "logSip":
      return { ...state, todayMl: Math.min(state.goalMl + 500, state.todayMl + action.ml) };
    case "reset":
      return initial;
  }
}

const Ctx = createContext<{ state: State; dispatch: React.Dispatch<Action> } | null>(null);

export function SubscriptionProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initial);

  return <Ctx.Provider value={{ state, dispatch }}>{children}</Ctx.Provider>;
}

export function useSubscription() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useSubscription außerhalb SubscriptionProvider");
  return v;
}

export const PRICES = {
  monthly: 2.99,
  yearly: 29.9,
} as const;

export function formatEur(n: number) {
  return new Intl.NumberFormat("de-AT", { style: "currency", currency: "EUR" }).format(n);
}
