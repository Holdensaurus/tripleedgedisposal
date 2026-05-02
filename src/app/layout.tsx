import type { Metadata } from "next";
import "./globals.css";
import { ClientBody } from "./ClientBody";

export const metadata: Metadata = {
  title: "Triple Edge Disposal | Junk Removal Experts",
  description: "Fast, efficient junk removal services by Triple Edge Disposal. Founded by three buddies committed to exceptional customer experience. Get your free quote today!",
  keywords: "junk removal, hauling, disposal, trash removal, furniture removal, appliance removal, estate cleanout",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <ClientBody>{children}</ClientBody>
    </html>
  );
}
