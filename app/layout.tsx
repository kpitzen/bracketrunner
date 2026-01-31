import type { Metadata } from "next";
import { Auth0Provider } from "@auth0/nextjs-auth0/client";
import Header from "@/components/Header";
import "./globals.css";

export const metadata: Metadata = {
  title: "BracketRunner - Competitive Bracket Management",
  description: "Organize, manage, and run professional fighting game tournaments with ease. From local meetups to major championships.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Auth0Provider>
          <Header />
          {children}
        </Auth0Provider>
      </body>
    </html>
  );
}
