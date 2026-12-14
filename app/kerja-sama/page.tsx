import type { Metadata } from "next";
import { Checklist, ContactCard, PageArt, PageHead, SectionHead, Services, Stats, Steps } from "@/components/blocks";
import { getContent } from "@/lib/content";
import { texts } from "@/lib/text";

export const metadata: Metadata = {
  title: "Kerja sama",
  description: "Kerja sama endorse dan review produk teknologi bersama ari itu.",
};

export default async function KerjaSamaPage() {
  const c = await getContent();
  const t = texts(c);
  return (
    <>
      <PageHead
        t={t} slug="kerja_sama" crumbKey="menu_kerja_sama" crumb="Kerja sama" title="Punya produk teknologi? Ayo bikin orang paham."
        lead="Aku bikin video TikTok yang menjelaskan cara pakai produk teknologi dengan jelas dan jujur, untuk audiens yang memang tertarik belajar teknologi."
        side={<PageArt name="collab" />}
      />
      <Stats c={c} t={t} />
      {c.layanan.length > 0 && (
        <section className="section container">
          <SectionHead kicker={t("layanan_kicker", "Layanan")} title={t("layanan_judul", "Yang bisa kita kerjakan")} />
          <Services list={c.layanan} />
        </section>
      )}
      <section className="section section--surface">
        <div className="container">
          <SectionHead kicker={t("alur_kicker", "Alurnya")} title={t("alur_judul", "Dari brief sampai tayang")} />
          <Steps c={c} grup="alur_kerja_sama" />
        </div>
      </section>
      <section className="section container split">
        <div>
          <p className="kicker">{t("brief_kicker", "Isi brief")}</p>
          <h2 className="display-m" style={{ marginBottom: 28 }}>{t("brief_judul", "Biar cepat nyambung, sertakan:")}</h2>
          <Checklist c={c} grup="isi_brief" />
        </div>
        <ContactCard c={c} t={t} />
      </section>
    </>
  );
}
