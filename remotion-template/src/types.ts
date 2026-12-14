import type { Caption } from "@remotion/captions";

export type FontKey = "Poppins" | "Montserrat" | "PlusJakartaSans";
export type TitleAlign = "center" | "left";
export type WatermarkPosition =
  | "top-left"
  | "top-right"
  | "bottom-left"
  | "bottom-right";

export type TemplateProps = {
  /** Footage di dalam folder public (mis. "footage/klip.mp4") atau URL https. File asli tidak diubah. */
  footage: {
    src: string;
    /** Mulai memutar footage dari detik ke-N. */
    startSeconds: number;
    /** Volume suara asli footage, 0 sampai 1. Biasanya 0 bila ada narasi. */
    volume: number;
  };
  /** Narasi/musik di folder public atau URL https. Kosongkan ("") bila tidak ada. */
  audio: {
    src: string;
    volume: number;
  };
  title: string;
  /** Teks kecil di atas judul (mis. "KABAR PAGI"). Kosongkan bila tidak perlu. */
  kicker: string;
  titleAlign: TitleAlign;
  /** Judul tampil selama N detik lalu memudar. 0 = tampil sepanjang video. */
  titleSeconds: number;
  /** Berkas subtitle JSON berformat Caption[] di public (mis. "captions/narasi.json"). Kosongkan bila tanpa narasi. */
  captionsSrc: string;
  watermark: {
    /** Username akun, mis. "@kabarmakkah". Kosongkan untuk menyembunyikan. */
    text: string;
    position: WatermarkPosition;
    opacity: number;
  };
  /** Total durasi video dalam detik (dibatasi 20 sampai 30). */
  durationSeconds: number;
  theme: {
    font: FontKey;
    accent: string;
    /** Kegelapan lapisan di atas footage agar teks terbaca, 0 sampai 1. */
    scrim: number;
  };
  /** Diisi otomatis dari captionsSrc; jangan diisi manual. */
  captions: Caption[];
};

export const defaultProps: TemplateProps = {
  footage: { src: "footage/contoh-footage.mp4", startSeconds: 0, volume: 0 },
  audio: { src: "audio/contoh-narasi.wav", volume: 1 },
  title: "Pelunasan Haji Tahap I Capai 71,97%",
  kicker: "KABAR PAGI",
  titleAlign: "center",
  titleSeconds: 6,
  captionsSrc: "captions/contoh-narasi.json",
  watermark: { text: "@kabarmakkah", position: "bottom-left", opacity: 0.8 },
  durationSeconds: 24,
  theme: { font: "Poppins", accent: "#F5C542", scrim: 0.5 },
  captions: [],
};
