import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import { demoBkashCreatePayment, demoBkashExecutePayment } from "../payments/bkashDemo";
import { formatBDT } from "../utils/format";
import { Button } from "./Button";
import { Modal } from "./Modal";

export function BkashDemoModal({
  open,
  amountBDT,
  invoice,
  onCancel,
  onSuccess,
}: {
  open: boolean;
  amountBDT: number;
  invoice: string;
  onCancel: () => void;
  onSuccess: (res: {
    paymentID: string;
    trxID: string;
    payerMobile: string;
  }) => void;
}) {
  const [step, setStep] = useState<"init" | "auth" | "confirm" | "done">("init");
  const [paymentID, setPaymentID] = useState<string>("");
  const [payerMobile, setPayerMobile] = useState("01");
  const [otp, setOtp] = useState("1234");
  const [error, setError] = useState<string | null>(null);

  const title = useMemo(() => {
    if (step === "auth") return "bKash (Demo) — Creating payment";
    if (step === "confirm") return "bKash (Demo) — Confirm payment";
    if (step === "done") return "Payment completed";
    return "bKash (Demo)";
  }, [step]);

  useEffect(() => {
    if (!open) {
      setStep("init");
      setPaymentID("");
      setError(null);
      return;
    }

    let active = true;
    (async () => {
      setStep("auth");
      setError(null);
      try {
        const res = await demoBkashCreatePayment(amountBDT);
        if (!active) return;
        setPaymentID(res.paymentID);
        setStep("confirm");
      } catch (e: any) {
        if (!active) return;
        setError(e?.message ?? "Failed to start payment");
        setStep("confirm");
      }
    })();

    return () => {
      active = false;
    };
  }, [open, amountBDT]);

  return (
    <Modal
      open={open}
      title={title}
      onClose={() => {
        if (step === "auth") return;
        onCancel();
      }}
      className="border-pink-500/15"
    >
      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-white/50">
              Invoice
            </div>
            <div className="mt-1 text-sm font-black text-white">{invoice}</div>
            <div className="mt-3 text-xs text-white/55">Amount</div>
            <div className="mt-1 text-xl font-black text-amber-200">{formatBDT(amountBDT)}</div>
          </div>
          <div className="rounded-2xl bg-gradient-to-br from-pink-500/20 via-fuchsia-500/10 to-amber-400/10 p-3">
            <div className="text-sm font-black text-white">bKash</div>
            <div className="text-[11px] text-white/65">Demo checkout</div>
          </div>
        </div>
      </div>

      {step === "auth" ? (
        <div className="mt-4">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl border border-white/10 bg-white/5 p-4"
          >
            <div className="text-sm font-semibold text-white">Starting payment…</div>
            <div className="mt-2 text-sm text-white/70">
              Demo flow is simulating bKash token + create payment.
            </div>
            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full w-1/2 rounded-full bg-gradient-to-r from-pink-400 to-amber-300"
                initial={{ x: "-60%" }}
                animate={{ x: ["-60%", "140%"] }}
                transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
              />
            </div>
          </motion.div>
        </div>
      ) : null}

      {step === "confirm" ? (
        <div className="mt-4 grid gap-3">
          {error ? (
            <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-50">
              {error}
            </div>
          ) : null}

          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="text-xs font-semibold uppercase tracking-widest text-white/50">
              Payment ID
            </div>
            <div className="mt-1 text-sm font-black text-white">{paymentID || "—"}</div>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <label className="grid gap-2">
                <span className="text-xs font-semibold text-white/60">bKash number</span>
                <input
                  value={payerMobile}
                  onChange={(e) => setPayerMobile(e.target.value)}
                  placeholder="01XXXXXXXXX"
                  className="h-11 rounded-xl border border-white/10 bg-zinc-950/40 px-3 text-sm text-white placeholder:text-white/35 focus:outline-none focus:ring-2 focus:ring-amber-300/40"
                />
              </label>
              <label className="grid gap-2">
                <span className="text-xs font-semibold text-white/60">OTP / PIN (demo)</span>
                <input
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="1234"
                  className="h-11 rounded-xl border border-white/10 bg-zinc-950/40 px-3 text-sm text-white placeholder:text-white/35 focus:outline-none focus:ring-2 focus:ring-amber-300/40"
                />
              </label>
            </div>
          </div>

          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-end">
            <Button variant="secondary" onClick={onCancel}>
              Cancel
            </Button>
            <Button
              onClick={async () => {
                setError(null);
                try {
                  const res = await demoBkashExecutePayment({
                    paymentID,
                    amount: amountBDT,
                    payerMobile,
                    otp,
                  });
                  setStep("done");
                  onSuccess({
                    paymentID: res.paymentID,
                    trxID: res.trxID,
                    payerMobile: res.payerMobile,
                  });
                } catch (e: any) {
                  setError(e?.message ?? "Payment failed");
                }
              }}
              disabled={!paymentID}
            >
              <ShieldCheck className="h-4 w-4" /> Confirm payment
            </Button>
          </div>

          <div className="text-xs text-white/45">
            Demo tip: Use a valid BD number format like 01XXXXXXXXX, and OTP "1234".
          </div>
        </div>
      ) : null}
    </Modal>
  );
}
