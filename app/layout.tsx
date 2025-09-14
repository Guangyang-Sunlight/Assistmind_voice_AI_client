import type React from "react";
import type { Metadata } from "next";
import { Manrope, Poppins } from "next/font/google";
import "../styles/globals.css";
import { Providers } from "./providers";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "AssistMind AI",
  description:
    "Sign in to your AssistMind AI account - Never miss a call, never lose a lead",
  generator: "Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`antialiased ${manrope.variable} ${poppins.variable} font-manrope`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
