import type { Metadata } from "next";
import { CtaBand, Faq, PageHead } from "@/components/blocks";
import { Btn } from "@/components/ui";
import { getContent } from "@/lib/content";
import { texts } from "@/lib/text";

export const metadata: Metadata = {
  title: "FAQ pembelian",
  description: "Jawaban untuk pertanyaan yang sering muncul soal pembelian produk ari itu.",
};

export default async function FaqPage() {
  const c = await getContent();
  const t = texts(c);
  return (
    <>
      <PageHead
        t={t} slug="faq" crumbKey="menu_faq" crumb="FAQ pembelian" title="FAQ pembelian"
        lead="Jawaban untuk pertanyaan yang paling sering muncul soal membeli dan mengakses produk."
      />
      <section className="section container">
        <Faq list={c.faq} />
      </section>
      <CtaBand t={t} slug="faq" title="Pertanyaanmu belum terjawab?" text="Kirim pertanyaanmu langsung, nanti aku bantu jawab.">
        <Btn href="/kontak">{t("faq_cta_tombol", "Hubungi aku")}</Btn>
      </CtaBand>
    </>
  );
}
