"use client";

import Link from "next/link";
import {
  CheckCircle,
  Phone,
  Mail,
  MessageCircle,
} from "lucide-react";

export default function OrderSuccessPage() {
  return (
    <main className="min-h-screen bg-[#f8f5f2] px-6 py-16">
      <div className="mx-auto flex min-h-[80vh] max-w-3xl items-center justify-center">
        <div className="w-full rounded-3xl bg-white p-8 text-center shadow-xl sm:p-12">

          {/* SUCCESS ICON */}
          <div className="flex justify-center">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-green-50">
              <CheckCircle
                size={64}
                className="text-green-600"
              />
            </div>
          </div>

          {/* TITLE */}
          <h1 className="mt-7 text-4xl font-bold tracking-tight text-[#123d2b] sm:text-5xl">
            Order Received Successfully
          </h1>

          {/* MAIN MESSAGE */}
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-gray-600">
            Your payment is being analyzed.
          </p>

          <p className="mx-auto mt-3 max-w-2xl text-base leading-7 text-gray-600">
            Please contact us using the details below to complete your
            payment or if you need any help with your order.
          </p>

          {/* PAYMENT MESSAGE */}
          <div className="mt-8 rounded-2xl border border-[#dce9e2] bg-[#f4f9f6] p-6 text-left">
            <h2 className="text-xl font-bold text-[#123d2b]">
              Payment & Order Information
            </h2>

            <p className="mt-3 leading-7 text-gray-600">
              Once your payment is confirmed,
              <span className="font-semibold text-[#123d2b]">
                {" "}
                the product work starts.
              </span>
            </p>

            <p className="mt-2 leading-7 text-gray-600">
              If you have any questions or need help completing your
              payment, please contact us through Phone, WhatsApp, or Email.
            </p>
          </div>

          {/* CONTACT DETAILS */}
          <div className="mt-8 text-left">
            <h2 className="text-xl font-bold text-[#123d2b]">
              Contact Us
            </h2>

            <div className="mt-4 space-y-3">

              {/* PHONE */}
              <a
                href="tel:03338155066"
                className="flex items-center gap-4 rounded-xl border border-gray-200 p-4 transition hover:bg-gray-50"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f4f9f6]">
                  <Phone
                    size={21}
                    className="text-[#123d2b]"
                  />
                </div>

                <div>
                  <p className="text-sm text-gray-500">
                    Phone
                  </p>

                  <p className="font-semibold text-gray-900">
                    03338155066
                  </p>
                </div>
              </a>

              {/* WHATSAPP */}
              <a
                href="https://wa.me/923338155066"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-xl border border-gray-200 p-4 transition hover:bg-gray-50"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f4f9f6]">
                  <MessageCircle
                    size={21}
                    className="text-[#123d2b]"
                  />
                </div>

                <div>
                  <p className="text-sm text-gray-500">
                    WhatsApp
                  </p>

                  <p className="font-semibold text-gray-900">
                    03338155066
                  </p>
                </div>
              </a>

              {/* EMAIL */}
              <a
                href="mailto:floret.co.business@gmail.com"
                className="flex items-center gap-4 rounded-xl border border-gray-200 p-4 transition hover:bg-gray-50"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f4f9f6]">
                  <Mail
                    size={21}
                    className="text-[#123d2b]"
                  />
                </div>

                <div>
                  <p className="text-sm text-gray-500">
                    Email
                  </p>

                  <p className="font-semibold text-gray-900">
                    floret.co.business@gmail.com
                  </p>
                </div>
              </a>

            </div>
          </div>

          {/* FINAL MESSAGE */}
          <div className="mt-8 rounded-2xl bg-[#123d2b] p-6 text-white">
            <p className="text-lg font-semibold">
              Thank you for choosing FL_ORET.CO ❤️
            </p>

            <p className="mt-2 text-sm leading-6 text-white/80">
              After your payment is confirmed, we will start working on
              your product.
            </p>
          </div>

          {/* BUTTONS */}
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">

            <Link
              href="/products"
              className="rounded-xl bg-[#123d2b] px-8 py-3 font-semibold text-white transition hover:opacity-90"
            >
              Continue Shopping
            </Link>

            <Link
              href="/orders"
              className="rounded-xl border border-[#123d2b] px-8 py-3 font-semibold text-[#123d2b] transition hover:bg-gray-50"
            >
              View Orders
            </Link>

          </div>

        </div>
      </div>
    </main>
  );
}