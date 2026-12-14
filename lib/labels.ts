import type { texts } from "./text";

type T = ReturnType<typeof texts>;

export const videoLabels = (t: T) => ({
  caption: t("video_caption", "tonton di tiktok"),
  views: t("video_label_tayangan", "tayangan"),
  count: t("label_jumlah_video", "video"),
  newest: t("konten_urut_terbaru", "Terbaru"),
  popular: t("konten_urut_terpopuler", "Terpopuler"),
});

export const toolLabels = (t: T) => ({
  link: t("tools_link_bawaan", "Coba gratis"),
  all: t("tools_filter_semua", "Semua"),
  count: t("label_jumlah_tools", "tools"),
});
