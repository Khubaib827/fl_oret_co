"use client";

import { FormEvent, useState } from "react";
import { Mail } from "lucide-react";
import toast from "react-hot-toast";

import Container from "@/components/layout/Container";

export default function Newsletter() {
  const [email, setEmail] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      toast.error("Please enter your email address.");
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(trimmedEmail)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    toast.success("You're subscribed to FL_ORET.CO!");
    setEmail("");
  };

  return (
    <section className="bg-[#123524] py-20 sm:py-24">
      <Container>
        <div className="relative mx-auto max-w-4xl overflow-hidden rounded-[2rem] border border-white/10 bg-[#0d281b] px-6 py-12 text-center shadow-[0_20px_50px_rgba(18,53,36,0.2)] sm:px-12 sm:py-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#c7a66b]/10 blur-3xl"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 -left-24 h-72 w-72 rounded-full bg-white/5 blur-3xl"
          />

          <div className="relative">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#c7a66b]/40 bg-[#c7a66b]/10">
              <Mail
                size={24}
                className="text-[#c7a66b]"
              />
            </div>

            <p className="mt-6 text-sm font-semibold uppercase tracking-[4px] text-[#c7a66b]">
              Stay Connected
            </p>

            <h2 className="mt-3 font-serif text-4xl font-bold text-white sm:text-5xl">
              Join the FL_ORET.CO Community
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-7 text-white/65">
              Get first access to new arrivals, exclusive offers,
              customization ideas, and special updates.
            </p>

            <form
              onSubmit={handleSubmit}
              className="mx-auto mt-8 flex max-w-2xl flex-col gap-3 sm:flex-row"
            >
              <label
                htmlFor="newsletter-email"
                className="sr-only"
              >
                Email address
              </label>

              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(event) =>
                  setEmail(event.target.value)
                }
                placeholder="Enter your email address"
                autoComplete="email"
                className="min-h-12 flex-1 rounded-xl border border-white/10 bg-white px-5 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-[#c7a66b] focus:ring-2 focus:ring-[#c7a66b]/20"
              />

              <button
                type="submit"
                className="min-h-12 rounded-xl bg-[#c7a66b] px-7 font-semibold text-white transition hover:bg-[#ad8d55] focus:outline-none focus:ring-2 focus:ring-[#c7a66b] focus:ring-offset-2 focus:ring-offset-[#0d281b]"
              >
                Subscribe
              </button>
            </form>

            <p className="mt-4 text-xs text-white/40">
              No spam. Unsubscribe anytime.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}