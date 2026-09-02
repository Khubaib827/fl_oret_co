"use client";

import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

import useCart from "@/hooks/useCart";
import useOrder from "@/hooks/useOrder";
import useAuth from "@/hooks/useAuth";

import { useCheckoutContext } from "@/context/CheckoutContext";

export default function ReviewOrderPage() {
  const router = useRouter();

  const {
    cart,
    totalItems,
    clearCart,
  } = useCart();

  const { addOrder } = useOrder();

  const { user } = useAuth();

  const {
    checkout,
    clearCheckout,
  } = useCheckoutContext();

  const placeOrder = () => {
    /*
     * User must be logged in before
     * placing an order.
     */
    if (!user) {
      toast.error(
        "Please log in before placing an order."
      );

      router.push("/login");
      return;
    }

    /*
     * Cart validation
     */
    if (cart.length === 0) {
      toast.error(
        "Your cart is empty."
      );

      router.push("/cart");
      return;
    }

    /*
     * Shipping validation
     */
    if (!checkout.shippingAddress) {
      toast.error(
        "Please complete your shipping information."
      );

      router.push("/checkout");
      return;
    }

    /*
     * Payment validation
     */
    if (!checkout.paymentMethod) {
      toast.error(
        "Please select a payment method."
      );

      router.push("/checkout");
      return;
    }

    /*
     * Create the order using the
     * authenticated user's ID.
     */
    const order = {
      id: `FL-${Date.now()}`,

      userId: user.id,

      items: cart,

      shippingAddress:
        checkout.shippingAddress,

      paymentMethod:
        checkout.paymentMethod,

      subtotal:
        checkout.subtotal,

      shippingCost:
        checkout.shippingCost,

      tax:
        checkout.tax,

      total:
        checkout.total,

      status: "Pending" as const,

      createdAt:
        new Date().toISOString(),
    };

    /*
     * Save order
     */
    addOrder(order);

    /*
     * Clear shopping cart
     */
    clearCart();

    /*
     * Clear checkout information
     */
    clearCheckout();

    /*
     * Store the actual order ID so
     * the success page can display it.
     */
    sessionStorage.setItem(
      "floret_last_order_id",
      order.id
    );

    /*
     * Go to success page
     */
    router.push(
      `/checkout/success?orderId=${encodeURIComponent(
        order.id
      )}`
    );
  };

  return (
    <main className="min-h-screen bg-[#f8f5f2] px-6 py-12">
      <div className="mx-auto max-w-7xl">

        {/* Header */}

        <div className="mb-10">

          <p className="text-sm font-medium uppercase tracking-[0.2em] text-gray-500">
            FL_ORET.CO
          </p>

          <h1 className="mt-2 text-4xl font-bold text-gray-900">
            Review Your Order
          </h1>

          <p className="mt-2 text-gray-500">
            Check your information before placing
            your order.
          </p>

        </div>

        <div className="grid gap-8 lg:grid-cols-3">

          {/* LEFT SIDE */}

          <div className="space-y-6 lg:col-span-2">

            {/* SHIPPING */}

            <div className="rounded-2xl border bg-white p-6 shadow-sm">

              <h2 className="mb-5 text-2xl font-semibold">
                Shipping Address
              </h2>

              {checkout.shippingAddress ? (

                <div className="space-y-2 text-gray-700">

                  <p>
                    <strong>Name:</strong>{" "}
                    {checkout.shippingAddress.fullName}
                  </p>

                  <p>
                    <strong>Phone:</strong>{" "}
                    {checkout.shippingAddress.phone}
                  </p>

                  <p>
                    <strong>Email:</strong>{" "}
                    {checkout.shippingAddress.email}
                  </p>

                  <p>
                    <strong>Address:</strong>{" "}
                    {checkout.shippingAddress.address}
                  </p>

                  <p>
                    <strong>City:</strong>{" "}
                    {checkout.shippingAddress.city}
                  </p>

                  <p>
                    <strong>Province:</strong>{" "}
                    {checkout.shippingAddress.province}
                  </p>

                  <p>
                    <strong>Postal Code:</strong>{" "}
                    {checkout.shippingAddress.postalCode}
                  </p>

                  <p>
                    <strong>Country:</strong>{" "}
                    {checkout.shippingAddress.country}
                  </p>

                </div>

              ) : (

                <p className="text-red-600">
                  Shipping information is missing.
                </p>

              )}

            </div>

            {/* PAYMENT */}

            <div className="rounded-2xl border bg-white p-6 shadow-sm">

              <h2 className="mb-4 text-2xl font-semibold">
                Payment Method
              </h2>

              <div className="rounded-xl bg-gray-50 p-4">

                <p className="font-medium">
                  {checkout.paymentMethod ||
                    "Not selected"}
                </p>

              </div>

            </div>

            {/* PRODUCTS */}

            <div className="rounded-2xl border bg-white p-6 shadow-sm">

              <div className="mb-5 flex items-center justify-between">

                <h2 className="text-2xl font-semibold">
                  Products
                </h2>

                <span className="text-sm text-gray-500">
                  {totalItems}{" "}
                  {totalItems === 1
                    ? "item"
                    : "items"}
                </span>

              </div>

              <div className="space-y-5">

                {cart.map((item, index) => (

                  <div
                    key={`${item.id}-${item.selectedColor}-${index}`}
                    className="flex flex-col justify-between gap-4 border-b pb-5 last:border-b-0 last:pb-0 sm:flex-row sm:items-center"
                  >

                    <div className="min-w-0">

                      <h3 className="font-semibold text-gray-900">
                        {item.name}
                      </h3>

                      <p className="mt-1 text-sm text-gray-500">
                        Quantity: {item.quantity}
                      </p>

                      {item.selectedColor && (
                        <p className="mt-1 text-sm text-gray-500">
                          Color: {item.selectedColor}
                        </p>
                      )}

                      <p className="mt-1 text-sm text-gray-500">
                        ${item.price.toFixed(2)} each
                      </p>

                    </div>

                    <p className="shrink-0 font-semibold text-gray-900">
                      $
                      {(
                        item.price *
                        item.quantity
                      ).toFixed(2)}
                    </p>

                  </div>

                ))}

              </div>

            </div>

          </div>

          {/* RIGHT SIDE */}

          <div className="h-fit rounded-2xl border bg-white p-6 shadow-sm">

            <h2 className="mb-6 text-2xl font-semibold">
              Order Summary
            </h2>

            <div className="space-y-4">

              <div className="flex justify-between text-gray-600">

                <span>
                  Items
                </span>

                <span>
                  {totalItems}
                </span>

              </div>

              <div className="flex justify-between text-gray-600">

                <span>
                  Subtotal
                </span>

                <span>
                  $
                  {checkout.subtotal.toFixed(
                    2
                  )}
                </span>

              </div>

              <div className="flex justify-between text-gray-600">

                <span>
                  Shipping
                </span>

                <span>
                  $
                  {checkout.shippingCost.toFixed(
                    2
                  )}
                </span>

              </div>

              <div className="flex justify-between text-gray-600">

                <span>
                  Tax
                </span>

                <span>
                  $
                  {checkout.tax.toFixed(
                    2
                  )}
                </span>

              </div>

              <hr />

              <div className="flex justify-between text-xl font-bold text-gray-900">

                <span>
                  Total
                </span>

                <span>
                  $
                  {checkout.total.toFixed(
                    2
                  )}
                </span>

              </div>

            </div>

            {/* PLACE ORDER */}

            <button
              type="button"
              onClick={placeOrder}
              className="mt-8 w-full rounded-xl bg-black py-4 font-semibold text-white transition hover:bg-gray-800"
            >
              Place Order
            </button>

            {/* BACK */}

            <button
              type="button"
              onClick={() =>
                router.push("/checkout")
              }
              className="mt-3 w-full rounded-xl border py-4 font-semibold text-gray-900 transition hover:bg-gray-100"
            >
              Back to Checkout
            </button>

            <p className="mt-5 text-center text-xs leading-5 text-gray-500">
              By placing your order, you confirm
              that your shipping and payment
              information is correct.
            </p>

          </div>

        </div>

      </div>
    </main>
  );
}