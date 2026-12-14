import type { Metadata } from "next";
import { CtaBand, PageHead } from "@/components/blocks";
import { Btn } from "@/components/ui";
import { getContent } from "@/lib/content";
import { texts } from "@/lib/text";

export const metadata: Metadata = {
  title: "Kebijakan refund",
  description: "Syarat dan cara mengajukan pengembalian dana untuk produk digital ari itu.",
};

export default async function RefundPage() {
  const c = await getContent();
  const t = texts(c);
  const updated = c.profil.refund_diperbarui;
  return (
    <>
      <PageHead
        t={t} slug="refund" crumbKey="menu_refund" crumb="Kebijakan refund" title="Kebijakan refund"
        lead="Syarat dan cara mengajukan pengembalian dana untuk produk digital."
        leadExtra={updated ? <> {t("refund_label_diperbarui", "Terakhir diperbarui")} {updated}.</> : null}
      />
      <section className="section container">
        <div className="prose">
          {c.refund.map((r, i) => (
            <section key={i}>
              <h2 className="heading-m">{r.judul}</h2>
              <p className="body-m">{r.isi}</p>
            </section>
          ))}
        </div>
      </section>
      <CtaBand t={t} slug="refund" title="Mau mengajukan refund?" text="Kirim DM berisi nama produk, email pembelian, bukti bayar, dan alasanmu.">
        <Btn href="/kontak">{t("refund_cta_tombol", "Ke halaman kontak")}</Btn>
      </CtaBand>
    </>
  );
}
