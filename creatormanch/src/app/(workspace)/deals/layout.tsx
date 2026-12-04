import { assertScaffoldsEnabled } from "@/lib/scaffold-gate";

export default function DealRoomLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  assertScaffoldsEnabled();
  return <div className="min-h-screen bg-[#F7F3F0]">{children}</div>;
}
