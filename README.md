# JAMS Logistics — Aplikasi Customer

Aplikasi web mobile-first untuk customer UMKM **Same Day Delivery** JAMS Logistics.
Dibangun dari enam layar referensi desain (Beranda, Detail Barang, Alamat, Ringkasan
Tarif, Status Pesanan, Riwayat) dengan **Next.js + TypeScript + Tailwind CSS +
shadcn/ui** dan **carousel banner** di Beranda.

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
| Banner     | Carousel WebP otomatis + next/image            |
| Ikon       | Lucide React                                   |
| Notifikasi | Sonner                                         |
| Font       | Plus Jakarta Sans (next/font)                  |

## Halaman

| Route                    | Isi                                                                 |
| ------------------------ | ------------------------------------------------------------------- |
| `/`                      | Beranda: banner carousel, menu cepat, cutoff, pesanan terakhir, promo |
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

1. Beranda → **Pesan Sekarang** (atau pilih Frozen/Chilled di **Menu Cepat**).
2. Isi detail barang → lanjut ke alamat.
3. Ubah alamat lewat ikon pensil bila perlu, pilih jadwal pickup.
4. Cek tarif; coba kode promo **JAMSUMKMI0** (diskon 10%, maks. Rp10.000).
5. Konfirmasi → pilih Transfer/QRIS/COD → setujui syarat → **Buat Pesanan**.
6. Halaman status menampilkan nomor order baru berstatus *Menunggu Validasi*.
7. Beri penilaian dari halaman status atau riwayat; ajukan komplain kapan saja.

Pesanan baru langsung muncul di Beranda dan Riwayat, dan **tetap tersimpan setelah
reload** (localStorage). Hapus data situs / `localStorage` untuk kembali ke data demo.

## Navigasi

Navigasi utama memakai **Shortcut Menu Grid** di Beranda: Frozen, Chilled, Jadwal,
Riwayat, Alamat, Akun, Bantuan, dan Tarif & Area. Tidak ada bottom navigation;
halaman Riwayat dan Akun memiliki tombol kembali ke Beranda. Shortcut Alamat dan
Bantuan membuka dialog Akun terkait melalui `/akun?menu=address` dan
`/akun?menu=help`.

## Tarif

Aturan tarif mengikuti **Spesifikasi Aplikasi SDD UMKM (Draft Diskusi)**:

- Rp15.000/kg.
- Minimum 1 kg → Rp15.000 per pengiriman.
- Frozen dan Chilled memakai tarif yang sama; biaya cold chain sudah termasuk.
- Satu area layanan 0–20 km dari titik jemput.
- Cutoff same day 11.30 WIB; setelah cutoff, opsi **Hari ini** dinonaktifkan dan pengambilan otomatis dijadwalkan hari berikutnya.

Konstanta tarif berada di `src/lib/customer/tariff.ts`, sedangkan logika cutoff
berada di `src/lib/customer/cutoff.ts`.

## Banner Beranda

Hero Beranda berupa carousel enam banner WebP di `public/banner`:

- Berpindah otomatis setiap 4,5 detik dan kembali ke banner pertama.
- Dot indicator dan swipe kiri/kanan.
- Auto-play berhenti saat hover, fokus, sentuhan, atau `prefers-reduced-motion`.
- Gambar dioptimalkan 1200×600 WebP (sekitar 150 KB per banner) dan dirender
  dengan `next/image` agar responsif.
- Komponen: `src/components/customer/home/banner-carousel.tsx`.

## Struktur

```text
src/
├─ app/
│  ├─ (tabs)/            # Beranda, Riwayat, Akun + shortcut menu grid
│  ├─ (flow)/            # Wizard, status, penilaian, komplain (header kembali)
│  ├─ globals.css        # token warna, gradient, app frame
│  └─ layout.tsx         # font, metadata, OrderProvider, Toaster
├─ components/
│  ├─ customer/          # komponen domain + halaman
│  │  ├─ home/           # beranda, carousel banner, shortcut menu
│  │  ├─ wizard/         # 4 langkah pemesanan
│  │  └─ ...             # header, kartu order, timeline, dll.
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
