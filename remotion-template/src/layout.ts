// Ukuran bingkai 9:16. Semua teks penting berada di dalam area aman
// (jauh dari tepi dan dari tombol/antarmuka TikTok, Reels, dan Shorts).
export const WIDTH = 1080;
export const HEIGHT = 1920;

export const SAFE = {
  side: 90, // jarak dari kiri/kanan
  top: 240, // area atas yang sering tertutup antarmuka aplikasi
  bottom: 440, // jarak subtitle dari bawah (area keterangan, tombol, nama akun aplikasi)
} as const;

export const CONTENT_WIDTH = WIDTH - SAFE.side * 2; // 900 px

// Perkiraan lebar rata-rata huruf tebal sebagai pecahan dari ukuran font.
const AVG_CHAR = 0.6;

const countLines = (text: string, fontSize: number, maxWidth: number) => {
  const charsPerLine = Math.max(1, Math.floor(maxWidth / (fontSize * AVG_CHAR)));
  let lines = 1;
  let used = 0;
  for (const word of text.split(/\s+/).filter(Boolean)) {
    const len = word.length;
    if (used === 0) {
      used = len;
      // kata yang lebih panjang dari satu baris terpecah
      if (len > charsPerLine) lines += Math.ceil(len / charsPerLine) - 1;
    } else if (used + 1 + len <= charsPerLine) {
      used += 1 + len;
    } else {
      lines += 1;
      used = len;
      if (len > charsPerLine) lines += Math.ceil(len / charsPerLine) - 1;
    }
  }
  return lines;
};

/**
 * Pilih ukuran font judul terbesar (maks 132 px, idealnya >= 84 px sesuai
 * panduan Remotion) yang muat dalam `maxLines` baris di area aman.
 */
export const fitTitleFontSize = (text: string, maxLines = 5) => {
  for (let size = 132; size >= 60; size -= 4) {
    if (countLines(text, size, CONTENT_WIDTH) <= maxLines) return size;
  }
  return 60;
};
