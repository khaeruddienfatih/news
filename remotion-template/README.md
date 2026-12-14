# Template Video Haji dan Umroh (Remotion, 9:16)

Satu komposisi, `VideoHajiUmroh` (1080 x 1920, 30 fps, 20 sampai 30 detik). Semua yang berganti per video ada di berkas props JSON, jadi kode tidak perlu diubah.

Dibuat mengikuti skill resmi Remotion (`remotion-dev/skills`): aset di `public/` lewat `staticFile()`, `<Video>` dan `<Audio>` dari `@remotion/media`, `calculateMetadata` untuk durasi dan subtitle, animasi dengan `interpolate()`, serta area aman 90 px kiri/kanan dan judul minimal 84 px.

Paket yang dipakai: `remotion`, `@remotion/cli`, `@remotion/captions`, `@remotion/google-fonts`, `@remotion/media` (untuk Video/Audio), `react`, `typescript`.

## Pakai ulang untuk video baru
1. Salin footage ke `public/footage/` (salinan; file asli tidak disentuh). Atau tunjuk folder footage Anda langsung, tanpa menyalin: tambahkan `--public-dir=/folder/footage-saya`.
2. Salin narasi ke `public/audio/` (opsional).
3. Subtitle (opsional): berkas JSON berformat `Caption[]` di `public/captions/` (lihat `contoh-narasi.json`). Bisa dibuat dari transkripsi atau dari SRT (`parseSrt` di `@remotion/captions`).
4. Salin `props/uji-9x16.json` jadi `props/video-baru.json`, ganti isinya.
5. Render: `npm run render -- props/video-baru.json nama-video` (hasil: `output/nama-video.mp4`).
6. Pratinjau interaktif: `npm run studio`.

## Isi props
| Kunci | Fungsi |
|---|---|
| `footage.src` | Berkas di `public/` (mis. `footage/klip.mp4`) atau URL https |
| `footage.startSeconds` | Mulai dari detik ke-N (footage diulang bila lebih pendek dari durasi) |
| `footage.volume` | Suara asli footage, 0 sampai 1 (biasanya 0 bila ada narasi) |
| `audio.src`, `audio.volume` | Narasi atau musik. Kosongkan `src` bila tidak ada |
| `title` | Judul. Ukuran font menyesuaikan panjang teks (maks 132 px, tidak keluar dari area aman) |
| `kicker` | Label kecil di atas judul (mis. `KABAR PAGI`); kosongkan bila tidak perlu |
| `titleAlign` | `center` atau `left` |
| `titleSeconds` | Judul tampil N detik lalu memudar; `0` = sepanjang video |
| `captionsSrc` | Subtitle JSON; kosongkan bila tanpa narasi (subtitle otomatis tidak tampil) |
| `watermark.text` | Username akun (mis. `@kabarmakkah`); kosongkan untuk menyembunyikan |
| `watermark.position` | `top-left`, `top-right`, `bottom-left`, `bottom-right` |
| `durationSeconds` | Durasi total; otomatis dibatasi 20 sampai 30 |
| `theme.font` | `Poppins`, `Montserrat`, atau `PlusJakartaSans` |
| `theme.accent`, `theme.scrim` | Warna aksen dan kegelapan lapisan di atas footage |

Contoh lain: `props/contoh-judul-panjang-kiri.json` (judul panjang, rata kiri, watermark kanan atas).

## Catatan
- `public/footage/contoh-footage.mp4` dan `public/audio/contoh-narasi.wav` adalah contoh buatan sendiri (gradasi dan audio senyap) agar template bisa diuji. Ganti dengan footage dan narasi Anda lewat props.
- Footage dari akun lembaga lain perlu izin pakai ulang dan kredit di layar.
- Render pertama di komputer biasa mengunduh browser Remotion (butuh internet). Bila sudah punya Chrome: `REMOTION_BROWSER=/path/chrome npm run render -- ...`.
- Template memakai Google Fonts; render membutuhkan akses ke fonts.gstatic.com.
- Studio belum memakai skema Zod/`Interactive` (suntingan visual di sidebar); semua pengaturan lewat props JSON.
