import Link from "next/link";
import type { ReactNode } from "react";
import { compact, num, rupiah, safeUrl, yes, type Content, type Row } from "@/lib/content";
import { rich, texts } from "@/lib/text";
import { Btn, Icon, ThemedImg } from "./ui";

type T = ReturnType<typeof texts>;

export function tiktokUrl(c: Content) {
  return safeUrl(c.profil.tiktok_url || "https://www.tiktok.com/@itu.ari");
}

// ---------- page frame ----------
export function PageHead({ t, slug, crumbKey, crumb, title, lead, side, leadExtra }: {
  t: T; slug: string; crumbKey: string; crumb: string; title: string; lead: string; side?: ReactNode; leadExtra?: ReactNode;
}) {
  return (
    <section className="page-head">
      <div className="container page-head__inner">
        <div className="page-head__copy">
          <nav className="breadcrumb" aria-label="Jejak halaman">
            <Link href="/">{t("menu_beranda", "Beranda")}</Link>
            <span aria-hidden="true">/</span>
            <span>{t(crumbKey, crumb)}</span>
          </nav>
          <h1 className="display-l">{t(`${slug}_judul`, title)}</h1>
          <p className="body-l">{t(`${slug}_lead`, lead)}{leadExtra}</p>
        </div>
        {side}
      </div>
    </section>
  );
}

export function PageArt({ name }: { name: string }) {
  return (
    <div className="page-head__art" aria-hidden="true">
      <ThemedImg name={name} width={400} height={300} />
    </div>
  );
}

export function CtaBand({ t, slug, title, text, children }: { t: T; slug: string; title: string; text: string; children: ReactNode }) {
  return (
    <section className="cta-band">
      <div className="container cta-band__inner">
        <div>
          <h2 className="heading-l">{t(`${slug}_cta_judul`, title)}</h2>
          <p className="body-m">{t(`${slug}_cta_teks`, text)}</p>
        </div>
        {children}
      </div>
    </section>
  );
}

export function SectionHead({ kicker, title, children, size = "display-m", id }: {
  kicker: string; title: ReactNode; children?: ReactNode; size?: string; id?: string;
}) {
  return (
    <div className="section-head">
      <div>
        <p className="kicker">{kicker}</p>
        <h2 className={size} id={id}>{title}</h2>
      </div>
      {children}
    </div>
  );
}

// ---------- shared blocks ----------
export function Stats({ c, t }: { c: Content; t: T }) {
  const p = c.profil;
  const items = [
    ["i-users", num(p.pengikut).toLocaleString("id-ID"), t("stat_pengikut", "Pengikut TikTok")],
    ["i-eye", compact(p.total_tayangan), t("stat_tayangan", "Total tayangan")],
    ["i-video", num(p.jumlah_video).toLocaleString("id-ID"), t("stat_video", "Video edukasi")],
    ["i-calendar", p.frekuensi_upload || "Tiap hari", t("stat_frekuensi", "Video baru")],
  ];
  return (
    <section className="stats" aria-label="Statistik TikTok">
      <div className="stats__inner container">
        {items.map(([icon, value, label]) => (
          <div className="stat" key={icon}>
            <Icon name={icon} className="stat__icon" />
            <span className="stat__value">{value}</span>
            <span className="stat__label mono-chip">{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export function ContactCard({ c, t, wide }: { c: Content; t: T; wide?: boolean }) {
  return (
    <div className={`contact-card${wide ? " contact-card--wide" : ""}`}>
      <span className="logo-tile logo-tile--fixed"><Icon name="b-tiktok" /></span>
      <p className="mono-chip">{t("kontak_label", "Hubungi lewat")}</p>
      <p className="display-m">{c.profil.kontak_judul || "DM @itu.ari"}</p>
      <p className="body-m">{c.profil.kontak_teks}</p>
      <Btn href={tiktokUrl(c)} variant="on-accent" tiktok>{t("tombol_dm", "DM di TikTok")}</Btn>
    </div>
  );
}

export function Services({ list }: { list: Row[] }) {
  if (!list.length) return null;
  return (
    <div>
      {list.map((s, i) => (
        <div className="service" key={i}>
          <Icon name={s.ikon || "megaphone"} className="service__icon" />
          <div>
            <h3 className="heading-m">{s.judul}</h3>
            <p className="body-m">{s.deskripsi}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function Steps({ c, grup, three }: { c: Content; grup: string; three?: boolean }) {
  const list = c.daftar.filter((r) => r.grup === grup);
  if (!list.length) return null;
  return (
    <ol className={`steps${three ? " steps--3" : ""}`}>
      {list.map((r, i) => (
        <li className="step" key={i}>
          <h3 className="heading-m">{r.judul}</h3>
          {r.isi && <p className="body-m">{r.isi}</p>}
        </li>
      ))}
    </ol>
  );
}

export function Checklist({ c, grup }: { c: Content; grup: string }) {
  const list = c.daftar.filter((r) => r.grup === grup);
  if (!list.length) return null;
  return <ul className="checklist body-l">{list.map((r, i) => <li key={i}>{r.judul}</li>)}</ul>;
}

export function ProductGrid({ list, t, limit }: { list: Row[]; t: T; limit?: number }) {
  return (
    <div className="product-grid">
      {list.slice(0, limit).map((p, i) => {
        const feat = yes(p.unggulan);
        return (
          <article className={`product-card${feat ? " product-card--featured" : ""}`} key={i}>
            <Icon name={p.ikon || "sparkles"} className="product-card__icon" />
            {p.jenis && <span className={`chip ${feat ? "chip--mint" : "chip--outline"}`}>{p.jenis}</span>}
            <h3 className="heading-l">{p.judul}</h3>
            <p className="body-m product-card__desc">{p.deskripsi}</p>
            <div className="product-card__foot">
              <div>
                <span className="mono-chip product-card__label">{t("produk_label_harga", "Harga")}</span>
                <p className="heading-l">{num(p.harga) ? rupiah(p.harga) : p.harga}</p>
              </div>
              <Btn href={safeUrl(p.link)} variant={feat ? "accent" : "primary"}>
                {p.label_tombol || t("produk_tombol_bawaan", "Beli")}
              </Btn>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export function Faq({ list }: { list: Row[] }) {
  return (
    <div className="faq">
      {list.map((f, i) => (
        <details key={i}>
          <summary>{f.pertanyaan}</summary>
          <p className="body-m faq__answer">{f.jawaban}</p>
        </details>
      ))}
    </div>
  );
}

// ---------- footer ----------
export function Footer({ c, t }: { c: Content; t: T }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/logo/logo-light.png" alt="ari itu" width={124} height={140} />
            <p className="display-m">{rich(t("footer_tagline", "Belajar teknologi biar hidup lebih mudah."))}</p>
          </div>
          <nav className="footer__col" aria-label={t("footer_ikuti", "Ikuti")}>
            <p className="mono-chip footer__head">{t("footer_ikuti", "Ikuti")}</p>
            <a href={tiktokUrl(c)} target="_blank" rel="noopener" className="footer__social"><Icon name="b-tiktok" />TikTok</a>
            {c.profil.instagram_url && (
              <a href={safeUrl(c.profil.instagram_url)} target="_blank" rel="noopener" className="footer__social"><Icon name="b-instagram" />Instagram</a>
            )}
          </nav>
          <nav className="footer__col" aria-label={t("footer_jelajahi", "Jelajahi")}>
            <p className="mono-chip footer__head">{t("footer_jelajahi", "Jelajahi")}</p>
            <Link href="/konten">{t("menu_konten", "Konten")}</Link>
            <Link href="/tools">{t("menu_tools", "Tools AI")}</Link>
            <Link href="/produk">{t("menu_produk", "Produk")}</Link>
            <Link href="/kerja-sama">{t("menu_kerja_sama", "Kerja sama")}</Link>
          </nav>
          <nav className="footer__col" aria-label={t("footer_bantuan", "Bantuan")}>
            <p className="mono-chip footer__head">{t("footer_bantuan", "Bantuan")}</p>
            <Link href="/faq">{t("menu_faq", "FAQ pembelian")}</Link>
            <Link href="/refund">{t("menu_refund", "Kebijakan refund")}</Link>
            <Link href="/kontak">{t("menu_kontak", "Kontak")}</Link>
          </nav>
        </div>
        <div className="footer__bottom mono-meta">
          <span>{t("footer_hak_cipta", "© 2026 ari itu · @itu.ari")}</span>
          <span>{t("footer_catatan", "Dibuat dengan rasa penasaran")}</span>
        </div>
      </div>
    </footer>
  );
}

