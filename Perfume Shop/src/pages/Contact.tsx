import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";
import { Container } from "../components/Container";
import { Button } from "../components/Button";
import { useToast } from "../store/toast";

export default function Contact() {
  const toast = useToast();
  const [loading, setLoading] = useState(false);

  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <Container className="py-10">
        <div className="text-xs font-semibold uppercase tracking-widest text-white/50">Contact</div>
        <h1 className="mt-2 text-3xl font-black tracking-tight text-white sm:text-4xl">
          Let’s find your next signature scent
        </h1>
        <p className="mt-4 max-w-3xl text-white/70">
          Want recommendations based on notes (oud, rose, citrus, amber)? Send a message.
        </p>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <div className="text-lg font-black text-white">Message</div>
            <form
              className="mt-5 grid gap-3"
              onSubmit={(e) => {
                e.preventDefault();
                setLoading(true);
                window.setTimeout(() => {
                  setLoading(false);
                  toast.push({
                    title: "Message sent (demo)",
                    message: "We’ll get back to you soon.",
                    variant: "success",
                  });
                }, 700);
              }}
            >
              <input
                required
                placeholder="Your name"
                className="h-11 rounded-xl border border-white/10 bg-zinc-950/40 px-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-amber-300/40"
              />
              <input
                required
                type="email"
                placeholder="Email"
                className="h-11 rounded-xl border border-white/10 bg-zinc-950/40 px-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-amber-300/40"
              />
              <textarea
                required
                placeholder="Tell us what you like: woody, sweet, fresh, smoky..."
                className="min-h-32 rounded-xl border border-white/10 bg-zinc-950/40 p-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-amber-300/40"
              />
              <Button disabled={loading}>{loading ? "Sending..." : "Send message"}</Button>
            </form>
          </div>

          <div className="grid gap-4">
            {[
              { icon: Phone, title: "Phone", value: "+880 1XXX-XXXXXX" },
              { icon: Mail, title: "Email", value: "support@luxescent.example" },
              { icon: MapPin, title: "Location", value: "Dhaka, Bangladesh" },
            ].map((c) => (
              <div key={c.title} className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <div className="flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-2xl bg-white/5">
                    <c.icon className="h-5 w-5 text-amber-200" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-widest text-white/50">
                      {c.title}
                    </div>
                    <div className="mt-1 text-sm font-black text-white">{c.value}</div>
                  </div>
                </div>
              </div>
            ))}

            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <div className="text-lg font-black text-white">Store hours</div>
              <p className="mt-2 text-sm text-white/70">
                Sat–Thu: 10:00 AM – 9:00 PM
                <br />
                Friday: 3:00 PM – 9:00 PM
              </p>
            </div>
          </div>
        </div>
      </Container>
    </motion.main>
  );
}
