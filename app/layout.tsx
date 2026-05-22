import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PlagiarismExplainer – Understand & Fix Flagged Text",
  description: "AI-powered explanations of plagiarism detection results. Learn why your text was flagged and how to fix citations before submission."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="6b82b969-8b19-457a-9313-35ab8e75031d"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
