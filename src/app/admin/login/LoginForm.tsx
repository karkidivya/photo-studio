"use client";

import Image from "next/image";
import { useActionState } from "react";
import { login } from "../actions";

export default function LoginForm() {
  const [state, action, pending] = useActionState(login, undefined);
  return (
    <form action={action} className="w-full max-w-[380px] rounded-[8px] border border-ink/10 bg-white p-8 shadow-[0_30px_60px_-40px_rgba(42,18,22,.5)]">
      <Image src="/brand/logo-light.png" alt="Sagar Art Studio" width={844} height={488} priority className="mx-auto h-24 w-auto" />
      <h1 className="mt-6 text-center font-display text-[30px]">Studio admin</h1>
      <label className="mt-6 grid gap-1.5 text-[14.5px] text-ink/70">
        Password
        <input
          id="admin-password"
          name="password"
          type="password"
          required
          autoFocus
          autoComplete="current-password"
          className="w-full rounded-[4px] border border-ink/15 bg-white px-4 py-3.5 text-[16px] text-ink outline-none focus:border-sindoor"
        />
      </label>
      {state?.error && (
        <p role="alert" className="mt-3 text-[14.5px] text-sindoor">
          {state.error}
        </p>
      )}
      <button type="submit" disabled={pending} className="btn btn-dark mt-6 w-full disabled:opacity-60">
        {pending ? "Checking…" : "Log in"}
      </button>
    </form>
  );
}
