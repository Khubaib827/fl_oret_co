"use client";

import { useState } from "react";
import Link from "next/link";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    // Backend integration will be added later.
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-[#f8f5f2] flex items-center justify-center px-6 py-16">
      <div className="w-full max-w-md rounded-3xl bg-white p-10 shadow-xl">

        <div className="text-center">

          <h1 className="text-4xl font-bold">
            Forgot Password
          </h1>

          <p className="mt-3 text-gray-500">
            Enter your registered email address.
          </p>

        </div>

        {!submitted ? (

          <form
            onSubmit={handleSubmit}
            className="mt-8 space-y-5"
          >

            <div>

              <label className="mb-2 block font-medium">
                Email Address
              </label>

              <input
                type="email"
                required
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                placeholder="example@gmail.com"
                className="w-full rounded-xl border px-4 py-3 outline-none focus:border-black"
              />

            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-black py-3 text-white font-semibold hover:bg-gray-800 transition"
            >
              Send Reset Link
            </button>

          </form>

        ) : (

          <div className="mt-8 rounded-xl bg-green-100 p-5 text-center">

            <h2 className="text-lg font-semibold text-green-700">
              Reset Link Sent
            </h2>

            <p className="mt-2 text-green-600">
              If an account exists with this email,
              you will receive password reset
              instructions.
            </p>

          </div>

        )}

        <div className="mt-8 text-center">

          <Link
            href="/login"
            className="font-semibold hover:underline"
          >
            Back to Login
          </Link>

        </div>

      </div>
    </main>
  );
}