import { repo } from "@/lib/db";
import { SettingsForm } from "@/components/admin/settings-form";

export const metadata = { title: "Banners & Settings" };

export default async function SettingsAdmin() {
  const settings = await repo.getSettings();
  return (
    <div>
      <h1 className="text-4xl font-bold">Banners &amp; settings</h1>
      <p className="mb-6 text-ink/60">Homepage banner, contact details, social links and testimonials.</p>
      <SettingsForm settings={settings} />
    </div>
  );
}
