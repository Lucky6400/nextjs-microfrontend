import { FormEvent } from "react";
import type { UserSettings } from "@repo/types";
import { Button, Card, CardContent, CardHeader, CardTitle } from "@repo/ui";
import { useSettings } from "@/hooks/useSettings";

export default function SettingsPage() {
  const { settings, save } = useSettings();

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const next: UserSettings = {
      emailNotifications: formData.get("emailNotifications") === "on",
      smsNotifications: formData.get("smsNotifications") === "on",
      marketingEmails: formData.get("marketingEmails") === "on",
    };
    save(next);
  }

  return (
    <section className="mx-auto max-w-2xl space-y-6">
      <header>
        <p className="text-xs font-semibold uppercase tracking-wide text-primary">Account</p>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-sm text-muted-foreground">Manage your notification preferences.</p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <label className="flex items-center justify-between gap-4 rounded-lg border p-4">
              <div>
                <p className="font-medium">Email notifications</p>
                <p className="text-sm text-muted-foreground">Order updates and shipping alerts</p>
              </div>
              <input
                type="checkbox"
                name="emailNotifications"
                defaultChecked={settings.emailNotifications}
              />
            </label>
            <label className="flex items-center justify-between gap-4 rounded-lg border p-4">
              <div>
                <p className="font-medium">SMS notifications</p>
                <p className="text-sm text-muted-foreground">Delivery day reminders</p>
              </div>
              <input
                type="checkbox"
                name="smsNotifications"
                defaultChecked={settings.smsNotifications}
              />
            </label>
            <label className="flex items-center justify-between gap-4 rounded-lg border p-4">
              <div>
                <p className="font-medium">Marketing emails</p>
                <p className="text-sm text-muted-foreground">Deals, launches, and promotions</p>
              </div>
              <input
                type="checkbox"
                name="marketingEmails"
                defaultChecked={settings.marketingEmails}
              />
            </label>
            <Button type="submit">Save Preferences</Button>
          </form>
        </CardContent>
      </Card>
    </section>
  );
}
