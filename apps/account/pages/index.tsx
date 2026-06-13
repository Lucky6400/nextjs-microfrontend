import Head from "next/head";
import { useState } from "react";
import AccountDashboard from "@/components/AccountDashboard";
import AddressesPage from "@/components/AddressesPage";
import LoginPage from "@/components/LoginPage";
import PaymentMethodsPage from "@/components/PaymentMethodsPage";
import RegisterPage from "@/components/RegisterPage";
import SettingsPage from "@/components/SettingsPage";
import WishlistPage from "@/components/WishlistPage";
import { useAuth } from "@/hooks/useAuth";

const TABS = [
  { id: "dashboard", label: "Dashboard" },
  { id: "addresses", label: "Addresses" },
  { id: "payments", label: "Payments" },
  { id: "wishlist", label: "Wishlist" },
  { id: "settings", label: "Settings" },
] as const;

type TabId = (typeof TABS)[number]["id"];

export default function AccountPreviewPage() {
  const { session } = useAuth();
  const [tab, setTab] = useState<TabId>("dashboard");
  const [authMode, setAuthMode] = useState<"login" | "register">("login");

  return (
    <>
      <Head>
        <title>Account Remote</title>
      </Head>
      <main className="min-h-screen px-6 py-10">
        <div className="mx-auto max-w-5xl space-y-8">
          <header className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wide text-primary">
              Account Microfrontend
            </p>
            <h1 className="text-3xl font-bold tracking-tight">Account Remote Preview</h1>
            <p className="text-sm text-muted-foreground">
              Served from the <strong>account</strong> remote on port 3005.
            </p>
          </header>

          {!session ? (
            <div className="space-y-4">
              <div className="flex gap-2">
                <button
                  type="button"
                  className={`rounded-md px-4 py-2 text-sm font-medium ${
                    authMode === "login" ? "bg-primary text-primary-foreground" : "bg-muted"
                  }`}
                  onClick={() => setAuthMode("login")}
                >
                  Login
                </button>
                <button
                  type="button"
                  className={`rounded-md px-4 py-2 text-sm font-medium ${
                    authMode === "register" ? "bg-primary text-primary-foreground" : "bg-muted"
                  }`}
                  onClick={() => setAuthMode("register")}
                >
                  Register
                </button>
              </div>
              {authMode === "login" ? <LoginPage /> : <RegisterPage />}
            </div>
          ) : (
            <>
              <nav className="flex flex-wrap gap-2">
                {TABS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`rounded-md px-4 py-2 text-sm font-medium ${
                      tab === item.id ? "bg-primary text-primary-foreground" : "bg-muted"
                    }`}
                    onClick={() => setTab(item.id)}
                  >
                    {item.label}
                  </button>
                ))}
              </nav>

              {tab === "dashboard" ? <AccountDashboard /> : null}
              {tab === "addresses" ? <AddressesPage /> : null}
              {tab === "payments" ? <PaymentMethodsPage /> : null}
              {tab === "wishlist" ? <WishlistPage /> : null}
              {tab === "settings" ? <SettingsPage /> : null}
            </>
          )}
        </div>
      </main>
    </>
  );
}
