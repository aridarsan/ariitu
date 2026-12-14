import type { Metadata } from "next";
import { CtaBand, PageHead, ProductGrid, SectionHead, Steps } from "@/components/blocks";
import { Btn } from "@/components/ui";
import { getContent } from "@/lib/content";
import { texts } from "@/lib/text";

export const metadata: Metadata = {
  title: "Produk",
  description: "Produk digital ari itu: prompt pack, kelas online, dan template.",
};

export default async function ProdukPage() {
  const c = await getContent();
  const t = texts(c);
  return (
    <>
      <PageHead
        t={t} slug="produk" crumbKey="menu_produk" crumb="Produk" title="Bawa pulang ilmunya"
        lead="Prompt pack, kelas online, dan template yang aku pakai sendiri, dikemas supaya kamu bisa langsung praktik."
      />
      <section className="section container" aria-label="Daftar produk">
        {c.produk.length ? (
          <ProductGrid list={c.produk} t={t} />
        ) : (
          <p className="empty body-l">{t("produk_kosong", "Produk sedang disiapkan. Pantau TikTok untuk kabar rilisnya.")}</p>
        )}
      </section>
      <section className="section section--surface">
        <div className="container">
          <SectionHead kicker={t("cara_beli_kicker", "Cara beli")} title={t("cara_beli_judul", "Tiga langkah, beres")} />
          <Steps c={c} grup="cara_beli" three />
        </div>
      </section>
      <CtaBand t={t} slug="produk" title="Ada pertanyaan sebelum membeli?" text="Cek jawaban yang paling sering ditanyakan dan syarat pengembalian dana.">
        <div className="hero__ctas">
          <Btn href="/faq">{t("menu_faq", "FAQ pembelian")}</Btn>
          <Btn href="/refund">{t("menu_refund", "Kebijakan refund")}</Btn>
        </div>
      </CtaBand>
    </>
  );
}
