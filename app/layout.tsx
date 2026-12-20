import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RaveRadio — La música vive contigo",
  description: "Trance clásico, techno, alternativos y baladas. RaveRadio online.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es"><body>{children}</body></html>;
}
