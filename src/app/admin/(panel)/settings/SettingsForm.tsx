"use client";

import { useActionState } from "react";
import { saveSettings } from "../../actions";

type Field = { key: string; label: string; hint: string };

export default function SettingsForm({ fields, values }: { fields: Field[]; values: Record<string, string> }) {
  const [state, action, pending] = useActionState(saveSettings, undefined);
  return (
    <form action={action} className="mt-8 space-y-5 rounded-[8px] border border-ink/10 bg-white p-6 md:p-8">
      {fields.map((f) => (
        <label key={f.key} className="grid gap-1.5 text-[14.5px] text-ink/70">
          {f.label}
          <input
            id={`set-${f.key}`}
            name={f.key}
            defaultValue={values[f.key]}
            inputMode={f.key === "phone" || f.key === "whatsapp" ? "tel" : f.key === "email" ? "email" : "url"}
            className="w-full rounded-[4px] border border-ink/15 bg-white px-4 py-3 text-[16px] text-ink outline-none focus:border-sindoor"
          />
          {f.hint && <span className="text-[13px] text-ink/45">{f.hint}</span>}
        </label>
      ))}
      <div className="flex flex-wrap items-center gap-4 pt-2">
        <button disabled={pending} className="btn btn-dark disabled:opacity-60">
          {pending ? "Saving…" : "Save details"}
        </button>
        {state?.ok && !pending && <span className="text-[14.5px] text-emerald-700">Saved. The website is updated.</span>}
        {state?.error && (
          <span role="alert" className="text-[14.5px] text-sindoor">
            {state.error}
          </span>
        )}
      </div>
    </form>
  );
}
