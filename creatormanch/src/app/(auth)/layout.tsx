/** Auth flows depend on cookies / session — allow blocking routes. */
export const instant = false;

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
