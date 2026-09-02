"use client";

import Link from "next/link";

import AdminLayout from "@/components/admin/AdminLayout";

export default function AdminDashboardPage() {
  const dashboardCards = [
    {
      title: "Total Orders",
      value: "156",
      color: "bg-blue-500",
      link: "/admin/orders",
    },
    {
      title: "Products",
      value: "48",
      color: "bg-green-500",
      link: "/admin/products",
    },
    {
      title: "Customers",
      value: "321",
      color: "bg-purple-500",
      link: "/admin/customers",
    },
    {
      title: "Revenue",
      value: "$12,480",
      color: "bg-orange-500",
      link: "/admin/analytics",
    },
  ];

  return (
    <AdminLayout>

      <div className="mb-10">

        <h1 className="text-4xl font-bold">
          Admin Dashboard
        </h1>

        <p className="mt-2 text-gray-600">
          Welcome to the FL_ORET.CO Admin Panel
        </p>

      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

        {dashboardCards.map((card) => (

          <Link
            key={card.title}
            href={card.link}
            className={`${card.color} rounded-2xl p-6 text-white shadow-lg transition hover:scale-105`}
          >

            <h2 className="text-lg font-medium">
              {card.title}
            </h2>

            <p className="mt-4 text-4xl font-bold">
              {card.value}
            </p>

          </Link>

        ))}

      </div>

      <div className="mt-10 rounded-2xl bg-white p-8 shadow">

        <h2 className="mb-4 text-2xl font-semibold">
          Dashboard Overview
        </h2>

        <p className="text-gray-600">
          This dashboard provides a quick overview of your
          store performance, products, orders, customers,
          and revenue.
        </p>

      </div>

    </AdminLayout>
  );
}