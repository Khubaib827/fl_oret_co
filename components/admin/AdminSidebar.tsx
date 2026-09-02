"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const menuItems = [
  {
    title: "Dashboard",
    href: "/admin",
  },
  {
    title: "Products",
    href: "/admin/products",
  },
  {
    title: "Orders",
    href: "/admin/orders",
  },
  {
    title: "Customers",
    href: "/admin/customers",
  },
  {
    title: "Analytics",
    href: "/admin/analytics",
  },
  {
    title: "Settings",
    href: "/admin/settings",
  },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex h-screen w-64 flex-col bg-gray-900 text-white">

      <div className="border-b border-gray-700 p-6">
        <h1 className="text-2xl font-bold">
          FL_ORET.CO
        </h1>

        <p className="mt-1 text-sm text-gray-400">
          Admin Panel
        </p>
      </div>

      <nav className="flex-1 p-4">

        <ul className="space-y-2">

          {menuItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`block rounded-lg px-4 py-3 transition ${
                  pathname === item.href
                    ? "bg-white text-black font-semibold"
                    : "hover:bg-gray-800"
                }`}
              >
                {item.title}
              </Link>
            </li>
          ))}

        </ul>

      </nav>

      <div className="border-t border-gray-700 p-4">
        <Link
          href="/"
          className="block rounded-lg bg-red-600 px-4 py-3 text-center font-medium transition hover:bg-red-700"
        >
          Exit Admin
        </Link>
      </div>

    </aside>
  );
}