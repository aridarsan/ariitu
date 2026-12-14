import type { Metadata } from "next";
import { CtaBand, PageHead, tiktokUrl } from "@/components/blocks";
import { Btn } from "@/components/ui";
import VideoGrid from "@/components/VideoGrid";
import { getContent } from "@/lib/content";
import { videoLabels } from "@/lib/labels";
import { texts } from "@/lib/text";

export const metadata: Metadata = {
  title: "Konten",
  description: "Semua video ari itu soal tools AI dan teknologi yang berguna.",
};

export default async function KontenPage() {
  const c = await getContent();
  const t = texts(c);
  const tiktok = tiktokUrl(c);
  return (
    <>
      <PageHead
        t={t} slug="konten" crumbKey="menu_konten" crumb="Konten" title="Semua konten"
        lead="Video singkat soal tools AI dan teknologi yang berguna. Pilih yang paling relevan, lalu tonton lengkapnya di TikTok."
        side={<Btn href={tiktok} tiktok>{t("tombol_follow", "Follow di TikTok")}</Btn>}
      />
      <section className="section container" aria-label="Daftar video">
        {c.video.length ? (
          <VideoGrid videos={c.video} labels={videoLabels(t)} all />
        ) : (
          <p className="empty body-l">{t("konten_kosong", "Video sedang disiapkan.")}</p>
        )}
      </section>
      <CtaBand t={t} slug="konten" title="Ada topik yang mau dibahas?" text="Kirim ide atau pertanyaanmu lewat DM. Topik yang paling banyak diminta jadi video berikutnya.">
        <Btn href={tiktok} tiktok>{t("konten_cta_tombol", "Kirim ide lewat DM")}</Btn>
      </CtaBand>
    </>
  );
}
