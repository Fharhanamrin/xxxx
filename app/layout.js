import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-body",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
});

export const metadata = {
  title: "Masterprompt Flow — Scroll Zoom to Landing",
  description:
    "Gabungan flow scroll zoom Masterprompt dan landing content yang reveal dari bawah ke atas setelah scroll pembuka selesai.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
