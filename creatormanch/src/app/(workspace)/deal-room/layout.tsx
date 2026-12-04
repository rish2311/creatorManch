export default function DealRoomLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <div className="min-h-screen bg-[#F7F3F0]">{children}</div>;
}
