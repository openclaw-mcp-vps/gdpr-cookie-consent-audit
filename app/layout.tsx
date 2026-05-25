import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GDPR Cookie Consent Audit — Audit GDPR compliance gaps automatically",
  description: "Scans websites for GDPR violations, generates compliance reports and legal-ready documentation for SaaS founders, e-commerce stores, and agencies serving EU customers."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="e4ad5640-a95b-41c5-a0df-a51a68987a06"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
