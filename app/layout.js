import "./globals.css";
import AppShell from "./Components/AppShell";

export const metadata = {
  metadataBase: new URL(process.env.NEXTAUTH_URL || "http://localhost:3000"),
  title: { default: "Euphoria | Luxury Fashion & Jewelry", template: "%s | Euphoria" },
  description:
    "Shop handcrafted sarees, gowns, menswear, jewelry and accessories at Euphoria, with personalized recommendations picked for you.",
  openGraph: { type: "website", siteName: "Euphoria" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
