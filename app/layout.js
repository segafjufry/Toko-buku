import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: {
    default: "CV. Atanah Graha Baru – Penerbit Resmi Al Arabiyah Baina Yadai Auladina",
    template: "%s | CV. Atanah Graha Baru",
  },
  description:
    "CV. Atanah Graha Baru adalah penerbit resmi di Indonesia untuk buku pelajaran bahasa Arab Al Arabiyah Baina Yadai Auladina.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body>
        <a className="skip" href="#utama">Langsung ke isi</a>
        <Header />
        <main id="utama">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
