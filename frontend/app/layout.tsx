import type { Metadata } from "next";
import "./globals.css";
import CartProvider from "@/components/CartProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { STORE_NAME } from "@/lib/magento";

export const metadata: Metadata = {
  title: `${STORE_NAME} | Online store`,
  description: "Hand-picked products at fair prices, delivered in 2 to 4 days.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Header storeName={STORE_NAME} />
          <main>{children}</main>
          <Footer storeName={STORE_NAME} />
        </CartProvider>
      </body>
    </html>
  );
}
