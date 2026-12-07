"use client";
import { useActionState, useState } from "react";
import { KeyRound, Loader2 } from "lucide-react";
import { login } from "@/actions/auth";

export function LoginForm({ next, demo }: { next?: string; demo: { email: string; password: string } }) {
  const [state, action, pending] = useActionState(login, {});
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-gold/40 bg-gold/10 p-4 text-sm">
        <p className="flex items-center gap-2 font-semibold text-[#6d5320]"><KeyRound className="size-4" /> Demo login</p>
        <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-charcoal/80">
          <dt className="text-charcoal/50">Email</dt><dd className="font-mono text-[13px]">{demo.email}</dd>
          <dt className="text-charcoal/50">Password</dt><dd className="font-mono text-[13px]">{demo.password}</dd>
        </dl>
        <button type="button" onClick={() => { setEmail(demo.email); setPassword(demo.password); }} className="mt-3 text-sm font-semibold text-maroon underline underline-offset-4">Fill in demo login</button>
      </div>
      <form action={action} className="space-y-4 rounded-3xl bg-white p-6 shadow-card">
        <input type="hidden" name="next" value={next ?? ""} />
        <label className="block"><span className="label">Email</span><input name="email" type="email" autoComplete="username" required className="field" value={email} onChange={(e) => setEmail(e.target.value)} /></label>
        <label className="block"><span className="label">Password</span><input name="password" type="password" autoComplete="current-password" required className="field" value={password} onChange={(e) => setPassword(e.target.value)} /></label>
        {state?.error && <p role="alert" className="text-sm text-maroon">{state.error}</p>}
        <button disabled={pending} className="btn-primary w-full">{pending && <Loader2 className="size-4 animate-spin" />} Sign in</button>
      </form>
    </div>
  );
}
