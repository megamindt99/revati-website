"use client";

import { Suspense, useActionState } from "react";
import { useSearchParams } from "next/navigation";
import { Lock } from "lucide-react";
import { loginAction } from "@/lib/actions";
import { Mandala, LotusIcon } from "@/components/icons";

function LoginForm() {
  const next = useSearchParams().get("next") ?? "/admin";
  const [state, action, pending] = useActionState(loginAction, undefined);
  return (
    <form action={action} className="card relative w-full max-w-sm p-8">
      <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-maroon-600 to-maroon-800 text-gold-300">
        <LotusIcon className="h-8 w-9" />
      </span>
      <h1 className="mt-4 text-center text-3xl font-bold">Revati Admin</h1>
      <p className="mt-1 text-center text-sm text-ink/55">Sign in to manage products and enquiries</p>
      <input type="hidden" name="next" value={next} />
      <label className="mt-7 block">
        <span className="label">Password</span>
        <input name="password" type="password" required autoFocus autoComplete="current-password" className="input" />
      </label>
      {state?.error && <p className="mt-3 text-sm font-medium text-maroon-600" role="alert">{state.error}</p>}
      <button disabled={pending} className="btn-primary mt-6 w-full py-3">
        <Lock className="h-4 w-4" /> {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}

export default function LoginPage() {
  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden px-4">
      <Mandala className="pointer-events-none absolute h-[44rem] w-[44rem] animate-spin-slower text-gold-400/20" />
      <Suspense>
        <LoginForm />
      </Suspense>
    </main>
  );
}
