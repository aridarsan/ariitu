import { Btn } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="page-head">
      <div className="container page-head__inner">
        <div className="page-head__copy">
          <p className="kicker">404</p>
          <h1 className="display-l">Halaman ini tidak ada.</h1>
          <p className="body-l">Mungkin link-nya salah ketik, atau halamannya sudah dipindah.</p>
          <p style={{ marginTop: 28 }}><Btn href="/">Kembali ke beranda</Btn></p>
        </div>
      </div>
    </section>
  );
}
