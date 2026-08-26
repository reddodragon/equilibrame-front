import { CartDrawer } from "@/components/layout/cart-drawer";
import { Navbar } from "@/components/layout/navbar";

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <Navbar />
      <main className="flex-1">{children}</main>
      <CartDrawer />
    </div>
  );
}
