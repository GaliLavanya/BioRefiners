import type { Metadata } from "next";
import { Header } from "../components/site/Header";
import { Footer } from "../components/site/Footer";
import "../styles.css";

export const metadata: Metadata = {
  title: "BioRefiners — Transforming Waste into Wealth",
  description:
    "India's largest circular bioeconomy platform — turning agricultural, food, and municipal waste into sustainable products, renewable energy, and carbon assets.",
  authors: [{ name: "BioRefiners" }],
  openGraph: {
    title: "BioRefiners — Circular Bioeconomy",
    description:
      "Transforming waste into wealth across agriculture, municipalities, and industry.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600;700&display=swap"
        />
      </head>
      <body>
        <div className="flex min-h-screen flex-col">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
