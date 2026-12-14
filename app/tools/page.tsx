import type { Metadata } from "next";
import { CtaBand, PageArt, PageHead } from "@/components/blocks";
import ToolList from "@/components/ToolList";
import { Btn } from "@/components/ui";
import { getContent } from "@/lib/content";
import { toolLabels } from "@/lib/labels";
import { texts } from "@/lib/text";

export const metadata: Metadata = {
  title: "Tools AI",
  description: "Tools AI yang dipakai ari itu tiap hari untuk riset, menulis, dan bikin video.",
};

export default async function ToolsPage() {
  const c = await getContent();
  const t = texts(c);
  return (
    <>
      <PageHead
        t={t} slug="tools" crumbKey="menu_tools" crumb="Tools AI" title="Tools yang aku pakai tiap hari"
        lead="Daftar tools AI yang benar-benar aku pakai untuk riset, menulis naskah, dan bikin video. Beberapa link adalah link afiliasi: harganya tetap sama untukmu, dan ini membantu channel tetap gratis."
        side={<PageArt name="tools" />}
      />
      <section className="section container" aria-label="Daftar tools">
        {c.tools.length ? (
          <ToolList tools={c.tools} labels={toolLabels(t)} filter />
        ) : (
          <p className="empty body-l">{t("tools_kosong", "Daftar tools sedang disiapkan.")}</p>
        )}
      </section>
      <CtaBand t={t} slug="tools" title="Punya tool AI yang mau dikenalkan?" text="Aku terbuka untuk review jujur tools teknologi yang berguna buat audiensku.">
        <Btn href="/kerja-sama">{t("tools_cta_tombol", "Lihat kerja sama")}</Btn>
      </CtaBand>
    </>
  );
}
