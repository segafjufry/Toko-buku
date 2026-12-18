import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata = {
  metadataBase: new URL("https://atanah-graha.com"),
  title: {
    default: "CV. Atanah Graha Baru – Penerbit Resmi Al Arabiyah Baina Yadai Auladina",
    template: "%s | CV. Atanah Graha Baru",
  },
  description:
    "CV. Atanah Graha Baru adalah penerbit resmi di Indonesia untuk buku pelajaran bahasa Arab Al Arabiyah Baina Yadai Auladina. Tersedia 12 jilid untuk semua tingkat.",
  keywords: ["Al Arabiyah Baina Yadai Auladina", "buku bahasa Arab", "penerbit buku Arab", "belajar bahasa Arab", "Atanah Graha Baru"],
  authors: [{ name: "CV. Atanah Graha Baru" }],
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://atanah-graha.com",
    siteName: "CV. Atanah Graha Baru",
    title: "CV. Atanah Graha Baru – Penerbit Resmi Al Arabiyah Baina Yadai Auladina",
    description:
      "Penerbit resmi di Indonesia untuk buku pelajaran bahasa Arab Al Arabiyah Baina Yadai Auladina. 12 jilid untuk semua tingkat.",
    images: [{ url: "/images/cover-buku-1-1.jpg", width: 600, height: 850, alt: "Al Arabiyah Baina Yadai Auladina" }],
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body>
        <a className="skip" href="#utama">Langsung ke isi</a>
        <Header />
        <main id="utama">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
