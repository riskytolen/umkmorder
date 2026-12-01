import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { OrderProvider } from "@/providers/order-provider";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "JAMS Logistics — Same Day Delivery UMKM",
    template: "%s · JAMS Logistics",
  },
  description:
    "Kirim produk frozen & chilled dengan same day delivery. Harga transparan, cold chain terjaga, dan kurir terpercaya untuk UMKM.",
  applicationName: "JAMS Logistics",
};

export const viewport: Viewport = {
  themeColor: "#f4f8f7",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={jakarta.variable}>
      <body>
        <OrderProvider>
          <div className="app-frame">{children}</div>
          <Toaster position="top-center" offset={16} />
        </OrderProvider>
      </body>
    </html>
  );
}
