import type { Metadata } from "next";
import Link from "next/link";
import { ContactCard, PageHead } from "@/components/blocks";
import { Icon } from "@/components/ui";
import { getContent } from "@/lib/content";
import { texts } from "@/lib/text";

export const metadata: Metadata = {
  title: "Kontak",
  description: "Cara menghubungi ari itu untuk kerja sama, pertanyaan produk, dan refund.",
};

export default async function KontakPage() {
  const c = await getContent();
  const t = texts(c);
  const cards = [
    { href: "/kerja-sama", icon: "i-megaphone", title: t("menu_kerja_sama", "Kerja sama"), text: t("kontak_kartu_kerja_sama", "Layanan, alur, dan isi brief untuk endorse atau review produk."), cta: t("kontak_kartu_kerja_sama_tombol", "Lihat detail") },
    { href: "/faq", icon: "i-chat", title: t("menu_faq", "FAQ pembelian"), text: t("kontak_kartu_faq", "Cara beli, pengiriman produk, dan akses kelas."), cta: t("kontak_kartu_faq_tombol", "Buka FAQ") },
    { href: "/refund", icon: "i-layout", title: t("menu_refund", "Kebijakan refund"), text: t("kontak_kartu_refund", "Syarat, batas waktu, dan cara mengajukan pengembalian dana."), cta: t("kontak_kartu_refund_tombol", "Baca kebijakan") },
  ];
  return (
    <>
      <PageHead
        t={t} slug="kontak" crumbKey="menu_kontak" crumb="Kontak" title="Ngobrol langsung lewat DM"
        lead="Semua pertanyaan, kerja sama, dan pengajuan refund aku terima lewat DM TikTok."
        leadExtra={c.profil.kontak_respon ? <> {c.profil.kontak_respon}</> : null}
      />
      <section className="section container split">
        <ContactCard c={c} t={t} wide />
        <div>
          <p className="kicker">{t("kontak_tautan_kicker", "Sebelum kirim DM")}</p>
          <h2 className="display-m" style={{ marginBottom: 28 }}>{t("kontak_tautan_judul", "Mungkin jawabannya sudah ada di sini")}</h2>
          <div className="link-cards" style={{ gridTemplateColumns: "1fr" }}>
            {cards.map((k) => (
              <Link className="link-card" href={k.href} key={k.href}>
                <Icon name={k.icon} />
                <h3 className="heading-m">{k.title}</h3>
                <p className="body-m">{k.text}</p>
                <span className="tool-row__link">{k.cta} <span aria-hidden="true">→</span></span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
