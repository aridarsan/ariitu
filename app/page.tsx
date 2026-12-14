import { ContactCard, ProductGrid, SectionHead, Services, Stats, tiktokUrl } from "@/components/blocks";
import ToolList from "@/components/ToolList";
import { Btn, ThemedImg } from "@/components/ui";
import VideoGrid from "@/components/VideoGrid";
import { getContent } from "@/lib/content";
import { toolLabels, videoLabels } from "@/lib/labels";
import { rich, texts } from "@/lib/text";

const BADGE_POINTS =
  "50.0,0.0 58.9,11.0 71.7,5.0 74.9,18.7 89.1,18.8 86.0,32.6 98.7,38.9 90.0,50.0 98.7,61.1 86.0,67.4 89.1,81.2 74.9,81.3 71.7,95.0 58.9,89.0 50.0,100.0 41.1,89.0 28.3,95.0 25.1,81.3 10.9,81.2 14.0,67.4 1.3,61.1 10.0,50.0 1.3,38.9 14.0,32.6 10.9,18.8 25.1,18.7 28.3,5.0 41.1,11.0";

export default async function Home() {
  const c = await getContent();
  const t = texts(c);
  const tiktok = tiktokUrl(c);
  const marquee = t("marquee", "Internet | Tech | Useful tools | Video baru tiap hari | @itu.ari")
    .split("|").map((x) => x.trim()).filter(Boolean);

  return (
    <>
      {/* ============ HERO ============ */}
      <section className="hero container">
        <div className="hero__copy">
          <p className="eyebrow">
            <span className="chip chip--ink">{c.profil.edisi || "Edisi 2026"}</span>
            <span className="mono-meta text-teal">{t("beranda_eyebrow", "Internet · Tech · Useful Tools — Kreator teknologi Indonesia")}</span>
          </p>
          <h1 className="display-xl">{rich(t("beranda_judul", "Belajar teknologi biar hidup *lebih mudah*."))}</h1>
          <svg className="sparkle hero__sparkle" aria-hidden="true"><use href="#i-sparkle" /></svg>
          <p className="body-l hero__sub">{c.profil.bio}</p>
          <div className="hero__ctas">
            <Btn href={tiktok} tiktok>{t("tombol_tonton", "Tonton di TikTok")}</Btn>
            <Btn href="/kerja-sama" variant="secondary">{t("tombol_ajak", "Ajak kerja sama")}</Btn>
            <span className="hero__note" aria-hidden="true">
              <svg className="hero__arrow" viewBox="0 0 150 90" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
                <path d="M142 14C108 2 96 58 66 50C44 44 48 22 64 26C84 31 72 70 16 74" /><path d="M30 63L16 74L31 84" />
              </svg>
              <span className="mono-meta text-teal">{t("beranda_catatan_panah", "mulai dari sini!")}</span>
            </span>
          </div>
        </div>

        <div className="hero__art" aria-hidden="true">
          <div className="logo-card">
            <span className="chip chip--mint">{c.profil.tiktok_handle || "@itu.ari"}</span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="theme-light-only" src="/assets/logo/logo-light.png" alt="" width={150} height={170} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="theme-dark-only" src="/assets/logo/logo-ink.png" alt="" width={150} height={170} />
          </div>
          <ThemedImg name="hero" width={560} height={560} className="hero__illo" />
          <svg className="sparkle hero__art-sparkle" style={{ ["--sparkle-fill" as string]: "var(--mint)" }}><use href="#i-sparkle" /></svg>
          <div className="badge">
            <svg viewBox="0 0 100 100"><polygon points={BADGE_POINTS} /></svg>
            <span>{rich(t("beranda_badge", "Video\nbaru\ntiap hari"))}</span>
          </div>
        </div>
      </section>

      <Stats c={c} t={t} />

      {/* ============ MARQUEE ============ */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {[0, 1].map((g) => (
            <div className="marquee__group" key={g}>
              {marquee.map((m, i) => (
                <span key={i} style={{ display: "contents" }}>
                  <span>{m}</span><svg className="sparkle"><use href="#i-sparkle" /></svg>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ============ KONTEN ============ */}
      {c.video.length > 0 && (
        <section className="section container" id="konten" aria-labelledby="konten-title">
          <SectionHead kicker={t("beranda_konten_kicker", "01 — Konten")} title={t("beranda_konten_judul", "Konten terbaru")} size="display-l" id="konten-title">
            <Btn href="/konten" variant="secondary" className="section-head__btn">{t("tombol_semua_konten", "Lihat semua konten")}</Btn>
          </SectionHead>
          <VideoGrid videos={c.video} labels={videoLabels(t)} limit={4} />
          <p className="scroll-hint"><span className="mono-chip text-teal">{t("beranda_geser", "Geser untuk lihat lainnya →")}</span></p>
        </section>
      )}

      {/* ============ TOOLS ============ */}
      {c.tools.length > 0 && (
        <section className="section section--surface" id="tools" aria-labelledby="tools-title">
          <div className="container">
            <SectionHead kicker={t("beranda_tools_kicker", "02 — Tools AI")} title={rich(t("beranda_tools_judul", "Tools yang aku pakai\ntiap hari"))} size="display-l" id="tools-title">
              <div className="section-head__art">
                <ThemedImg name="tools" width={300} height={225} />
                <p className="body-m">{t("beranda_tools_catatan", "Beberapa link adalah link afiliasi. Harganya tetap sama untukmu, dan ini membantu channel tetap gratis.")}</p>
              </div>
            </SectionHead>
            <ToolList tools={c.tools} labels={toolLabels(t)} limit={5} />
            <p className="section-more"><Btn href="/tools" variant="secondary">{t("tombol_semua_tools", "Lihat semua tools")}</Btn></p>
          </div>
        </section>
      )}

      {/* ============ PRODUK ============ */}
      {c.produk.length > 0 && (
        <section className="section container" id="produk" aria-labelledby="produk-title">
          <SectionHead kicker={t("beranda_produk_kicker", "03 — Produk")} title={t("beranda_produk_judul", "Bawa pulang ilmunya")} size="display-l" id="produk-title">
            <Btn href="/produk" variant="secondary" className="section-head__btn">{t("tombol_semua_produk", "Lihat semua produk")}</Btn>
          </SectionHead>
          <ProductGrid list={c.produk} t={t} limit={3} />
        </section>
      )}

      {/* ============ KERJA SAMA ============ */}
      <section className="section section--tight-top container collab" id="kerja-sama" aria-labelledby="collab-title">
        <div className="collab__copy">
          <p className="kicker">{t("beranda_kerja_sama_kicker", "04 — Kerja sama")}</p>
          <h2 className="display-l" id="collab-title">{t("beranda_kerja_sama_judul", "Punya produk teknologi? Ayo bikin orang paham.")}</h2>
          <Services list={c.layanan} />
          <p><Btn href="/kerja-sama" variant="secondary">{t("tombol_detail_kerja_sama", "Lihat detail kerja sama")}</Btn></p>
        </div>
        <div className="collab__side">
          <ThemedImg name="collab" width={400} height={300} className="collab__illo" />
          <ContactCard c={c} t={t} />
        </div>
      </section>
    </>
  );
}

