export type DemoBkashCreatePaymentResponse = {
  paymentID: string;
  bkashURL: string;
};

export type DemoBkashExecutePaymentResponse = {
  paymentID: string;
  trxID: string;
  amount: number;
  currency: "BDT";
  status: "Completed";
  payerMobile: string;
};

function delay(ms: number) {
  return new Promise((r) => window.setTimeout(r, ms));
}

function makeId(prefix: string) {
  return `${prefix}${Math.random().toString(16).slice(2, 10).toUpperCase()}`;
}

/**
 * Demo-only bKash API simulation.
 *
 * Real bKash integration requires a backend server to securely call:
 * - token/grant
 * - payment/create
 * - payment/execute
 *
 * This demo mimics that flow entirely in the browser.
 */
export async function demoBkashCreatePayment(amount: number): Promise<DemoBkashCreatePaymentResponse> {
  await delay(700);
  const paymentID = makeId("P");
  return {
    paymentID,
    bkashURL: `https://checkout.sandbox.bka.sh/demo/checkout?paymentID=${paymentID}&amount=${amount}`,
  };
}

export async function demoBkashExecutePayment(params: {
  paymentID: string;
  amount: number;
  payerMobile: string;
  otp: string;
}): Promise<DemoBkashExecutePaymentResponse> {
  await delay(900);

  // very lightweight validation for demo UX
  const mobileOk = /^01\d{9}$/.test(params.payerMobile.trim());
  if (!mobileOk) {
    throw new Error("Invalid bKash number. Use 01XXXXXXXXX (Bangladesh format). ");
  }
  if (params.otp.trim().length < 4) {
    throw new Error("Invalid OTP/PIN. Try 1234 in demo mode.");
  }

  return {
    paymentID: params.paymentID,
    trxID: makeId("TRX"),
    amount: params.amount,
    currency: "BDT",
    status: "Completed",
    payerMobile: params.payerMobile.trim(),
  };
}
