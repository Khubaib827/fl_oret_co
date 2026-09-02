import Link from "next/link";
import {
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

import Container from "./Container";

export default function Footer() {
  return (
    <footer className="border-t border-[#e5e7eb] bg-[#123524] text-white">
      <Container>
        <div className="grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div className="lg:col-span-2">
            <Link
              href="/"
              className="font-serif text-3xl font-bold tracking-[0.12em] text-[#c7a66b]"
            >
              FL_ORET.CO
            </Link>

            <p className="mt-4 max-w-md leading-7 text-white/70">
              Premium customized bags designed to make every
              moment feel personal, stylish, and memorable.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href="#"
                aria-label="Instagram"
                className="rounded-full border border-white/20 p-2.5 transition hover:border-[#c7a66b] hover:text-[#c7a66b]"
              >
                <span className="text-sm font-semibold">
                  Instagram
                </span>
              </a>

              <a
                href="mailto:hello@floret.co"
                aria-label="Email"
                className="rounded-full border border-white/20 p-2.5 transition hover:border-[#c7a66b] hover:text-[#c7a66b]"
              >
                <Mail size={19} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-bold text-white">
              Quick Links
            </h3>

            <div className="mt-5 space-y-3 text-sm text-white/70">
              <Link
                href="/"
                className="block transition hover:text-[#c7a66b]"
              >
                Home
              </Link>

              <Link
                href="/products"
                className="block transition hover:text-[#c7a66b]"
              >
                Products
              </Link>

              <Link
                href="/customize"
                className="block transition hover:text-[#c7a66b]"
              >
                Customize
              </Link>

              <Link
                href="/about"
                className="block transition hover:text-[#c7a66b]"
              >
                About Us
              </Link>

              <Link
                href="/contact"
                className="block transition hover:text-[#c7a66b]"
              >
                Contact
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-lg font-bold text-white">
              Contact
            </h3>

            <div className="mt-5 space-y-4 text-sm text-white/70">

              <div className="flex items-start gap-3">
                <Mail
                  size={18}
                  className="mt-0.5 shrink-0 text-[#c7a66b]"
                />

                <span>
                  hello@floret.co
                </span>
              </div>

              <div className="flex items-start gap-3">
                <Phone
                  size={18}
                  className="mt-0.5 shrink-0 text-[#c7a66b]"
                />

                <span>
                  +1 (000) 000-0000
                </span>
              </div>

              <div className="flex items-start gap-3">
                <MapPin
                  size={18}
                  className="mt-0.5 shrink-0 text-[#c7a66b]"
                />

                <span>
                  Premium Bags Studio
                </span>
              </div>

            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col gap-3 border-t border-white/10 py-6 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 FL_ORET.CO. All Rights Reserved.
          </p>

          <div className="flex gap-5">
            <Link
              href="/contact"
              className="transition hover:text-[#c7a66b]"
            >
              Contact
            </Link>

            <Link
              href="/about"
              className="transition hover:text-[#c7a66b]"
            >
              About
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}