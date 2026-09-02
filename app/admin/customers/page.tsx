"use client";

import AdminLayout from "@/components/admin/AdminLayout";

const customers = [
  {
    id: 1,
    name: "John Smith",
    email: "john@example.com",
    orders: 5,
    spent: 450.75,
    joined: "2026-01-15",
  },
  {
    id: 2,
    name: "Emma Johnson",
    email: "emma@example.com",
    orders: 3,
    spent: 299.99,
    joined: "2026-02-08",
  },
  {
    id: 3,
    name: "Michael Brown",
    email: "michael@example.com",
    orders: 8,
    spent: 975.50,
    joined: "2026-03-20",
  },
];

export default function AdminCustomersPage() {
  return (
    <AdminLayout>

      <div className="flex items-center justify-between">

        <div>

          <h1 className="text-4xl font-bold">
            Customers
          </h1>

          <p className="mt-2 text-gray-500">
            View and manage registered customers.
          </p>

        </div>

      </div>

      <div className="mt-8 overflow-hidden rounded-2xl bg-white shadow">

        <table className="w-full">

          <thead className="bg-gray-100">

            <tr>

              <th className="px-6 py-4 text-left">
                Name
              </th>

              <th className="px-6 py-4 text-left">
                Email
              </th>

              <th className="px-6 py-4 text-center">
                Orders
              </th>

              <th className="px-6 py-4 text-center">
                Total Spent
              </th>

              <th className="px-6 py-4 text-center">
                Joined
              </th>

              <th className="px-6 py-4 text-center">
                Action
              </th>

            </tr>

          </thead>

          <tbody>

            {customers.map((customer) => (

              <tr
                key={customer.id}
                className="border-t"
              >

                <td className="px-6 py-5 font-medium">
                  {customer.name}
                </td>

                <td className="px-6 py-5">
                  {customer.email}
                </td>

                <td className="px-6 py-5 text-center">
                  {customer.orders}
                </td>

                <td className="px-6 py-5 text-center">
                  ${customer.spent.toFixed(2)}
                </td>

                <td className="px-6 py-5 text-center">
                  {new Date(customer.joined).toLocaleDateString()}
                </td>

                <td className="px-6 py-5 text-center">

                  <button
                    className="rounded-lg bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700"
                  >
                    View Profile
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </AdminLayout>
  );
}