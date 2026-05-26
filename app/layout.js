import "./globals.css";
import site from "@/data/site.json";

export const metadata = {
  title: `${site.meta.schoolName} — ${site.meta.tagline}`,
  description: site.meta.description,
  icons: { icon: "/favicon.svg" }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
