import { Mail, Phone, User, Clock } from "lucide-react";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#F8F5F1] py-20">

      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}

        <div className="mb-16 text-center">

          <p className="text-sm font-semibold uppercase tracking-[6px] text-[#B8860B]">
            Contact Us
          </p>

          <h1 className="mt-4 text-5xl font-bold text-[#4B2E2B]">
            Get In Touch
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-lg text-gray-600">
            We'd love to hear from you. Whether you have a question about our
            customized bags, an order, or a collaboration, feel free to contact us.
          </p>

        </div>

        <div className="grid gap-10 lg:grid-cols-2">

          {/* Contact Form */}

          <div className="rounded-3xl bg-white p-10 shadow-xl">

            <h2 className="mb-8 text-3xl font-bold text-[#4B2E2B]">
              Send a Message
            </h2>

            <form className="space-y-5">

              <input
                type="text"
                placeholder="Your Name"
                className="w-full rounded-xl border border-gray-300 p-4 outline-none transition focus:border-[#8B5E3C]"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="w-full rounded-xl border border-gray-300 p-4 outline-none transition focus:border-[#8B5E3C]"
              />

              <input
                type="text"
                placeholder="Subject"
                className="w-full rounded-xl border border-gray-300 p-4 outline-none transition focus:border-[#8B5E3C]"
              />

              <textarea
                rows={6}
                placeholder="Write your message..."
                className="w-full rounded-xl border border-gray-300 p-4 outline-none transition focus:border-[#8B5E3C]"
              />

              <button
                type="submit"
                className="w-full rounded-xl bg-[#8B5E3C] py-4 font-semibold text-white transition hover:bg-[#6E472B]"
              >
                Send Message
              </button>

            </form>

          </div>

          {/* Contact Details */}

          <div className="rounded-3xl bg-[#4B2E2B] p-10 text-white shadow-xl">

            <h2 className="mb-8 text-3xl font-bold text-[#D4AF37]">
              Contact Information
            </h2>

            <div className="space-y-8">

              <div className="flex items-start gap-5">

                <div className="rounded-full bg-[#D4AF37] p-3">
                  <Mail className="text-[#4B2E2B]" size={22} />
                </div>

                <div>
                  <h3 className="text-xl font-semibold">
                    Email
                  </h3>

                  <p className="mt-1 text-gray-200">
                    floret.co.business@gmail.com
                  </p>
                </div>

              </div>

              <div className="flex items-start gap-5">

                <div className="rounded-full bg-[#D4AF37] p-3">
                  <User className="text-[#4B2E2B]" size={22} />
                </div>

                <div>
                  <h3 className="text-xl font-semibold">
                    Owner
                  </h3>

                  <p className="mt-1 text-gray-200">
                    Ms. Sofia
                  </p>
                </div>

              </div>

              <div className="flex items-start gap-5">

                <div className="rounded-full bg-[#D4AF37] p-3">
                  <Phone className="text-[#4B2E2B]" size={22} />
                </div>

                <div>
                  <h3 className="text-xl font-semibold">
                    Phone Number
                  </h3>

                  <p className="mt-1 text-gray-200">
                    +92 333 8155066
                  </p>
                </div>

              </div>

              <div className="flex items-start gap-5">

                <div className="rounded-full bg-[#D4AF37] p-3">
                  <Clock className="text-[#4B2E2B]" size={22} />
                </div>

                <div>
                  <h3 className="text-xl font-semibold">
                    Working Hours
                  </h3>

                  <p className="mt-1 text-gray-200">
                    Monday – Saturday
                  </p>

                  <p className="text-gray-200">
                    10:00 AM – 8:00 PM
                  </p>
                </div>

              </div>

              <div className="mt-10 rounded-2xl border border-[#D4AF37] bg-[#5B3A32] p-6">

                <h3 className="text-2xl font-bold text-[#D4AF37]">
                  FL_ORET.CO
                </h3>

                <p className="mt-3 leading-7 text-gray-200">
                  Premium Customized Bags crafted with elegance, quality, and
                  timeless fashion for every occasion.
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

    </main>
  );
}