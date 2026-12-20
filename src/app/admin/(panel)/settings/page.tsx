import { db, schema } from "@/lib/db";
import { DEFAULT_SETTINGS, SETTING_FIELDS, type SiteSettings } from "@/lib/site";
import SettingsForm from "./SettingsForm";

export default async function Settings() {
  const rows = await db().select().from(schema.settings);
  const values: SiteSettings = { ...DEFAULT_SETTINGS };
  for (const r of rows) if (r.key in values) values[r.key as keyof SiteSettings] = r.value;

  return (
    <div className="max-w-[720px]">
      <h1 className="font-display text-[40px] leading-tight">Studio details</h1>
      <p className="mt-1 text-[15px] text-ink/60">
        Shown on the website&apos;s contact section, footer and floating buttons. Changes appear on the site straight away.
      </p>
      <SettingsForm fields={SETTING_FIELDS.map((f) => ({ ...f }))} values={values} />
    </div>
  );
}
