# JAMS Logistics — Aplikasi Customer

Aplikasi web mobile-first untuk customer UMKM **Same Day Delivery** JAMS Logistics.
Dibangun dari enam layar referensi desain (Beranda, Detail Barang, Alamat, Ringkasan
Tarif, Status Pesanan, Riwayat) dengan **Next.js + TypeScript + Tailwind CSS +
shadcn/ui** dan scene **3D interaktif** di Beranda.

Aplikasi ini adalah **web biasa yang dioptimalkan untuk layar mobile**, bukan PWA:
tidak ada manifest, service worker, offline cache, atau prompt instalasi.

## Menjalankan

```bash
npm install
npm run dev
```

Buka `http://localhost:3000` (atau port lain, mis. `npm run dev -- --port 3200`).

```bash
npm run build    # build produksi
npm start        # jalankan hasil build
npm run lint     # ESLint
npx tsc --noEmit # TypeScript
```

## Stack

| Bagian     | Teknologi                                      |
| ---------- | ---------------------------------------------- |
| Framework  | Next.js 16 (App Router, Turbopack)             |
| Bahasa     | TypeScript                                     |
| Styling    | Tailwind CSS v4                                |
| Komponen   | shadcn/ui (Base UI primitives)                 |
| 3D         | Three.js + @react-three/fiber + @react-three/drei |
| Ikon       | Lucide React                                   |
| Notifikasi | Sonner                                         |
| Font       | Plus Jakarta Sans (next/font)                  |

## Halaman

| Route                    | Isi                                                                 |
| ------------------------ | ------------------------------------------------------------------- |
| `/`                      | Beranda: sapaan, hero 3D, layanan, cutoff, pesanan terakhir, promo  |
| `/pesan/barang`          | Wizard langkah 1: jenis barang, deskripsi, berat, kemasan, catatan   |
| `/pesan/alamat`          | Langkah 2: alamat jemput/antar, peta & jarak, jadwal pickup          |
| `/pesan/tarif`           | Langkah 3: rincian tarif, minimum charge, promo, total               |
| `/pesan/konfirmasi`      | Langkah 4: ringkasan, metode pembayaran, syarat, buat pesanan        |
| `/pesanan/[id]`          | Status: timeline, kurir, detail, chat/telepon, penilaian, komplain   |
| `/riwayat`               | Riwayat dengan filter Semua/Berjalan/Selesai/Dibatalkan              |
| `/akun`                  | Profil UMKM, alamat, pembayaran, bantuan, syarat, keluar             |
| `/penilaian/[orderId]`   | Rating bintang, tag kepuasan, komentar                               |
| `/komplain/[orderId]`    | Kategori kendala, deskripsi, unggah foto (simulasi)                  |

## Alur demo

1. Beranda → **Pesan Sekarang** (atau pilih layanan Frozen/Chilled).
2. Isi detail barang → lanjut ke alamat.
3. Ubah alamat lewat ikon pensil bila perlu, pilih jadwal pickup.
4. Cek tarif; coba kode promo **JAMSUMKMI0** (diskon 10%, maks. Rp10.000).
5. Konfirmasi → pilih Transfer/QRIS/COD → setujui syarat → **Buat Pesanan**.
6. Halaman status menampilkan nomor order baru berstatus *Menunggu Validasi*.
7. Beri penilaian dari halaman status atau riwayat; ajukan komplain kapan saja.

Pesanan baru langsung muncul di Beranda dan Riwayat, dan **tetap tersimpan setelah
reload** (localStorage). Hapus data situs / `localStorage` untuk kembali ke data demo.

## Tarif

Aturan tarif mengikuti **Spesifikasi Aplikasi SDD UMKM (Draft Diskusi)**:

- Rp15.000/kg.
- Minimum 2 kg → Rp30.000 per pengiriman.
- Frozen dan Chilled memakai tarif yang sama; biaya cold chain sudah termasuk.
- Satu area layanan 0–20 km dari titik jemput.
- Cutoff same day 11.30 WIB; setelah cutoff, opsi **Hari ini** dinonaktifkan dan pengambilan otomatis dijadwalkan hari berikutnya.

Konstanta tarif berada di `src/lib/customer/tariff.ts`, sedangkan logika cutoff
berada di `src/lib/customer/cutoff.ts`.

## Scene 3D

Hero Beranda menampilkan **peta rute 3D isometrik** (floating city island) yang
dibangun dari primitif Three.js, tanpa file model eksternal:

- `src/components/customer/home/city-map-scene.tsx` — canvas orthographic, kota
  isometrik (jalan 3×3, gedung berjendela, rumah, taman, pohon), tiga pin animasi
  (UMKM Frozen → Cold storage → Pelanggan) dengan label yang diproyeksikan dari
  posisi 3D, rute biru dengan partikel mengalir, serta truk pendingin yang bergerak
  mengikuti rute dan bayangan gedung.
- `src/components/customer/home/map-visual.tsx` — dynamic import `ssr: false`.
- `src/components/customer/home/map-fallback.tsx` — ilustrasi SVG statis saat chunk
  dimuat atau WebGL tidak tersedia.
- `src/components/customer/route-map.tsx` — peta ringkas di langkah alamat dengan
  rute putus-putus dan pin berdenyut (animasi CSS).

Optimasi yang dipakai: DPR maksimal 1.5, bayangan directional 1024 px, kamera
orthographic yang menyesuaikan aspek panel, render hanya di client,
`prefers-reduced-motion` dihormati (truk, partikel, dan denyut pin berhenti), serta
`touch-action: pan-y` agar swipe vertikal tetap menggulir halaman. Seluruh alur
pemesanan tetap HTML biasa sehingga tidak bergantung pada 3D.

## Struktur

```text
src/
├─ app/
│  ├─ (tabs)/            # Beranda, Riwayat, Akun + bottom navigation
│  ├─ (flow)/            # Wizard, status, penilaian, komplain (tanpa bottom nav)
│  ├─ globals.css        # token warna, gradient, app frame
│  └─ layout.tsx         # font, metadata, OrderProvider, Toaster
├─ components/
│  ├─ customer/          # komponen domain + halaman
│  │  ├─ home/           # hero peta 3D, scene, fallback
│  │  ├─ wizard/         # 4 langkah pemesanan
│  │  └─ ...             # header, nav, kartu order, timeline, dll.
│  └─ ui/                # komponen shadcn/ui
├─ lib/customer/
│  ├─ data.ts            # seed order, alamat, layanan, destination, driver
│  ├─ tariff.ts          # perhitungan tarif & promo
│  ├─ order-store.ts     # penyimpanan order (localStorage + useSyncExternalStore)
│  ├─ status.ts          # label & warna status customer
│  ├─ format.ts          # rupiah, tanggal, jam WIB
│  └─ types.ts
└─ providers/order-provider.tsx
```

## Batasan prototype

- Tarif, jadwal, pembayaran, dan status masih simulasi (tanpa backend).
- Peta pada langkah alamat adalah ilustrasi SVG, bukan peta interaktif.
- Unggah foto komplain dan tautan pembayaran belum terhubung ke storage.
- Chat kurir membuka WhatsApp; telepon memakai tautan `tel:`.
- Belum ada autentikasi/OTP dan belum ada notifikasi push.

## Langkah berikutnya

1. Hubungkan order, tarif, dan status ke API panel admin/Supabase.
2. Autentikasi customer (WhatsApp OTP) dan penyimpanan alamat.
3. Peta nyata (Mapbox/Google Maps) + perhitungan jarak otomatis.
4. Payment gateway (QRIS/transfer) dan bukti pembayaran.
5. Notifikasi WhatsApp untuk perubahan status dan cutoff.
6. Pengujian perangkat low-end, Lighthouse, dan aksesibilitas lanjutan.
