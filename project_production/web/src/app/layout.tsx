import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RideApp",
  description: "Uber clone web application",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-neutral-950 antialiased">
        <main>{children}</main>
      </body>
    </html>
  );
}
