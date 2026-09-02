"use client";

import { useSettings } from "@/context/SettingsContext";
import AdminLayout from "@/components/admin/AdminLayout";

export default function AdminSettingsPage() {
  const {
    storeName,
    email,
    phone,
    currency,
    theme,
    updateSettings,
  } = useSettings();

  const handleSave = () => {
    updateSettings({
      storeName,
      email,
      phone,
      currency,
      theme,
    });
  };

  return (
    <AdminLayout>
      <div className="mb-8">
        <h1 className="text-4xl font-bold">
          Store Settings
        </h1>

        <p className="mt-2 text-gray-500">
          Configure your store information and preferences.
        </p>
      </div>

      <div className="rounded-2xl bg-white p-8 shadow">
        <div className="grid gap-6">

          {/* Store Name */}
          <div>
            <label
              htmlFor="storeName"
              className="mb-2 block font-medium"
            >
              Store Name
            </label>

            <input
              id="storeName"
              type="text"
              value={storeName}
              onChange={(e) =>
                updateSettings({
                  storeName: e.target.value,
                })
              }
              className="w-full rounded-xl border px-4 py-3 focus:border-black focus:outline-none"
            />
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="mb-2 block font-medium"
            >
              Contact Email
            </label>

            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) =>
                updateSettings({
                  email: e.target.value,
                })
              }
              className="w-full rounded-xl border px-4 py-3 focus:border-black focus:outline-none"
            />
          </div>

          {/* Phone */}
          <div>
            <label
              htmlFor="phone"
              className="mb-2 block font-medium"
            >
              Phone Number
            </label>

            <input
              id="phone"
              type="text"
              value={phone}
              onChange={(e) =>
                updateSettings({
                  phone: e.target.value,
                })
              }
              className="w-full rounded-xl border px-4 py-3 focus:border-black focus:outline-none"
            />
          </div>

          {/* Currency */}
          <div>
            <label
              htmlFor="currency"
              className="mb-2 block font-medium"
            >
              Currency
            </label>

            <select
              id="currency"
              value={currency}
              onChange={(e) => {
                const value = e.target.value;

                if (
                  value === "USD" ||
                  value === "EUR" ||
                  value === "GBP" ||
                  value === "PKR"
                ) {
                  updateSettings({
                    currency: value,
                  });
                }
              }}
              className="w-full rounded-xl border px-4 py-3 focus:border-black focus:outline-none"
            >
              <option value="USD">
                USD ($)
              </option>

              <option value="EUR">
                EUR (€)
              </option>

              <option value="GBP">
                GBP (£)
              </option>

              <option value="PKR">
                PKR (₨)
              </option>
            </select>
          </div>

          {/* Theme */}
          <div>
            <label
              htmlFor="theme"
              className="mb-2 block font-medium"
            >
              Theme
            </label>

            <select
              id="theme"
              value={theme}
              onChange={(e) => {
                const value = e.target.value;

                if (
                  value === "Light" ||
                  value === "Dark" ||
                  value === "System"
                ) {
                  updateSettings({
                    theme: value,
                  });
                }
              }}
              className="w-full rounded-xl border px-4 py-3 focus:border-black focus:outline-none"
            >
              <option value="Light">
                Light
              </option>

              <option value="Dark">
                Dark
              </option>

              <option value="System">
                System
              </option>
            </select>
          </div>

          {/* Save */}
          <button
            type="button"
            onClick={handleSave}
            className="mt-4 rounded-xl bg-black px-6 py-3 font-semibold text-white transition hover:bg-gray-800"
          >
            Save Settings
          </button>

        </div>
      </div>
    </AdminLayout>
  );
}