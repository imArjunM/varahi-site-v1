import { getSettings } from "@/lib/data";
import { PageHeader } from "@/components/admin/ui";
import { SettingsForm } from "@/components/admin/SettingsForm";

export const dynamic = "force-dynamic";
export const metadata = { title: "Settings" };

export default async function SettingsPage() {
  return (
    <>
      <PageHeader title="Store settings" subtitle="WhatsApp number, currency and store details" />
      <SettingsForm settings={await getSettings()} />
    </>
  );
}
