"use client";

import { useState } from "react";

// Set NEXT_PUBLIC_WA_NUMBER di file .env.local (format internasional, tanpa + atau spasi)
// Contoh: NEXT_PUBLIC_WA_NUMBER=6281234567890
const WA_NUMBER = process.env.NEXT_PUBLIC_WA_NUMBER || "6280000000000";

const strings = {
  id: {
    title: "Kirim pesan cepat",
    lead: "Isi formulir ini, lalu pesan akan disiapkan lewat WhatsApp.",
    nameLabel: "Nama",
    namePlaceholder: "Nama Anda",
    instansiLabel: "Instansi / Sekolah (opsional)",
    instansiPlaceholder: "Nama sekolah atau lembaga",
    pesanLabel: "Pesan",
    pesanPlaceholder: "Saya ingin menanyakan...",
    submit: "Siapkan pesan WhatsApp",
    note: "Nomor WhatsApp tujuan diatur di",
    greeting: (nama, instansi) => {
      let text = `Assalamu'alaikum, saya ${nama}`;
      if (instansi) text += ` dari ${instansi}`;
      return text;
    },
    footer: "Saya menghubungi melalui website CV. Atanah Graha Baru",
  },
  ar: {
    title: "أرسل رسالة سريعة",
    lead: "املأ النموذج وسيُجهَّز رسالتك عبر واتساب.",
    nameLabel: "الاسم",
    namePlaceholder: "اسمك الكريم",
    instansiLabel: "المدرسة / الجهة (اختياري)",
    instansiPlaceholder: "اسم المدرسة أو المؤسسة",
    pesanLabel: "الرسالة",
    pesanPlaceholder: "أود الاستفسار عن...",
    submit: "تجهيز رسالة واتساب",
    note: "رقم واتساب محدد في",
    greeting: (nama, instansi) => {
      let text = `السلام عليكم، أنا ${nama}`;
      if (instansi) text += ` من ${instansi}`;
      return text;
    },
    footer: "أتواصل عبر موقع CV. Atanah Graha Baru",
  },
};

export default function ContactForm({ prefillPesan = "", lang = "id" }) {
  const t = strings[lang] || strings.id;
  const [nama, setNama] = useState("");
  const [instansi, setInstansi] = useState("");
  const [pesan, setPesan] = useState(prefillPesan);

  const handleSubmit = (e) => {
    e.preventDefault();
    let text = t.greeting(nama, instansi);
    text += `.\n\n${pesan}`;
    text += `\n\n(${t.footer})`;
    const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener");
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit} dir={lang === "ar" ? "rtl" : "ltr"}>
      <h3>{t.title}</h3>
      <p className="form-lead">{t.lead}</p>

      <label>
        <span>{t.nameLabel}</span>
        <input
          type="text"
          placeholder={t.namePlaceholder}
          required
          value={nama}
          onChange={(e) => setNama(e.target.value)}
        />
      </label>

      <label>
        <span>{t.instansiLabel}</span>
        <input
          type="text"
          placeholder={t.instansiPlaceholder}
          value={instansi}
          onChange={(e) => setInstansi(e.target.value)}
        />
      </label>

      <label>
        <span>{t.pesanLabel}</span>
        <textarea
          rows={4}
          placeholder={t.pesanPlaceholder}
          required
          value={pesan}
          onChange={(e) => setPesan(e.target.value)}
        />
      </label>

      <button type="submit" className="btn btn-full">{t.submit}</button>
    </form>
  );
}
