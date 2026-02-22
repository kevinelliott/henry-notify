import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Henry Notify — Drop-in Notification Bell for Your SaaS",
  description:
    "Add a changelog and notification bell to your web app in 30 seconds. One script tag. No framework required.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased bg-[#0d1117] text-[#e6edf3] min-h-screen">
        {children}
      </body>
    </html>
  );
}
