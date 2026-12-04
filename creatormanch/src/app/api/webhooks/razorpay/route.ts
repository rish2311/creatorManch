import { NextResponse } from "next/server";

export async function POST() {
  // Phase 2+: verify Razorpay signature and update deal escrow state.
  return NextResponse.json(
    { received: true, message: "Razorpay webhook stub — not wired yet" },
    { status: 200 },
  );
}
