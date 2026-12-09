# Dashboard foundation verification, 5 December 2026

Scope: React/Vite admin session shell with Tailwind CSS 4 and local shadcn/ui. Supabase URL/publishable key are not populated locally, so the browser displays the explicit unconfigured-login state. This is not a completed management dashboard.

## Observed checks

- PASS: independent install, TypeScript checks, and production Vite build.
- PASS: current unconfigured-login state renders without console errors.
- PASS: skip-to-content link targets the main landmark.
- PASS: latest Tailwind shell at effective width 375px has scrollWidth 375px; screenshot shows all text inside its panels.
- PASS: auth code checks admin membership via the API before showing verified identity; API tests reject requests without bearer authentication.
- Login, logout, denied admin access, session expiration, timeout, and retry UI require real configuration before browser testing. These paths are implemented but not claimed as live-tested.

## Antislop delivery gate for the shell

- R-02/R-17/R-18/R-36/R-38 PASS: concise Indonesian copy, no invented statistics, people, products, or security claims.
- R-03 PASS: measured 375px layout has no horizontal overflow.
- R-23 PASS: header uses the user-supplied horizontal logo, and favicon comes from the supplied icon. No generated brand assets or fabricated business metrics.
- R-24/R-26 PASS: the only visible link in this state is skip-to-content, which was exercised; no dead management navigation is shown.
- R-25 PASS: calculated contrast: muted brown on ivory 6.94:1, muted brown on beige 5.81:1, dark brown on beige 11.32:1, ivory on terracotta 6.37:1.
- R-27 PASS: explicit unconfigured, session-loading, access-checking, and error states in source. Unconfigured state observed.
- R-28 PASS: no FAQ.
- R-32/R-39 PASS: native link/forms, visible labels, focus ring, Indonesian lang, title, main/header/footer, and reduced-motion rule.
- R-33 PASS: source edited directly; components fetched from the official shadcn registry using its CLI.
- R-34/R-21 PASS: fixed light studio theme, with dark classes requiring an explicit .dark ancestor.
- R-35 PASS: production build and current-state link interaction recorded above; authenticated controls excluded from this shell-only pass.
- R-37 PASS: DESIGN.md records brief-derived ENERGY 2 / RHYTHM 2 / MOTION 1 and visual rationale.
- R-40 PASS: no external media, remote font, or third-party blocking script; no field performance score claimed.
- R-01/R-04/R-07/R-08/R-09/R-10/R-13/R-14/R-22 PASS: no gradients, decorative icons, patterns, arrows, promotional badges, glass, glows, filler cards, or illustrations.
- R-06/R-12/R-19 PASS: system rounded sans supports form readability; subtle field shadow marks editability; motion limited to control feedback with reduced-motion support.
- Liveliness PASS: studio wordmark, main login heading, asymmetric panel, warm surfaces, and reserved terracotta action color follow DESIGN.md.
- C-1..C-5/R-05/R-11/R-15/R-16/R-20/R-29/R-30/R-31 PASS: documented decisions, honest current state, content-driven single-task layout, varied radii, specific copy, restrained palette, and no cloned dashboard.

## Limits

Real admin sign-in and database access remain unverified. Product/order management, payment verification, customer messaging, and production deployment are not implemented by this foundation milestone.

## Rename, supplied logo and favicon

- PASS: folder, package/lockfile name, browser title, and header label now use dashboard. Existing admin role/auth endpoint naming is preserved.
- PASS: original horizontal PNG loads in the header at 128 × 49 CSS pixels on a 320px viewport; measured scrollWidth is 320px.
- PASS: browser head references favicon.ico, 16px/32px PNGs, and a 180px Apple touch icon; ICO frames were inspected locally.
- PASS: post-rename standalone Vite production build and TypeScript checks passed.
- PASS: browser console scan returned no errors in the current unconfigured-login state.
- PASS: original logo artwork and cream canvas preserved; header uses the original cream. No generated brand asset was introduced.

## Admin shell (sidebar and drawer) and forgot password

- PASS: `npm run typecheck` and `npm run build` after adding the admin layout, sheet drawer, `lucide-react`, and the `/lupa-password` route.
- PASS (layout check against a local mock API and a fake session, not real Supabase): desktop shows the sidebar, sticky page header, and cards; at 375px the top bar shows the menu button and centered logo, and the drawer opens with the menu, active item, and profile footer.
- PASS: login shows "Lupa password?" on its own line, not touching the sign-in button (fixed after the first check).
- PASS: forgot password form renders at 375px; submitting with a dummy key shows the Indonesian error message and sends no email.
- PASS (owner confirmed on 2026-12-05): the Supabase password recovery email arrived from no-reply@lunikastudio.com via Hostinger SMTP and rendered with the bbb-style Lunika template.
- NOT VERIFIED: the success state ("Cek email kamu") of the forgot password page against real Supabase, and opening the recovery link through the whole flow including setting a new password.

## Kategori (`/kategori`)

- PASS: `npm run typecheck` dan `npm run build` (dashboard); `npm run typecheck`, `npm run build`, `npm test` (api, 33 test lolos termasuk 9 test kategori).
- PASS (cek lokal terhadap API tiruan dan sesi palsu, bukan Supabase asli, 2026-12-05): daftar tampil; tambah dengan pratinjau slug dari nama ("Mainan Édukasi" → `mainan-edukasi`); slug duplikat menampilkan "Slug sudah dipakai kategori lain." di dalam dialog; ubah mengisi nilai awal; hapus menyebut jumlah produk yang jadi tanpa kategori; di 375px dialog muat dan tidak ada overflow horizontal.
- PASS: API asli lokal membalas 401 untuk `/v1/admin/categories` tanpa token atau dengan token tidak valid.
- NOT VERIFIED: state error dan kosong halaman Kategori di browser (hanya lewat baca kode; mematikan API tiruan memicu guard admin lebih dulu), dan seluruh alur dengan login admin nyata di dev (belum di-deploy).

## Halaman Admin (tabel) dan komponen shadcn

- PASS: `npm run typecheck` dan `npm run build`.
- PASS (cek lokal, API tiruan + sesi palsu): `/admin` (menu "Admin", sebelumnya "Tim admin") menampilkan tabel shadcn `Table` (email, peran, status, terakhir masuk, aksi); tombol "Tambah admin" di header membuka dialog undang dan menutup setelah berhasil; di 375px tabel muat tanpa overflow (kolom Peran dan Terakhir masuk disembunyikan di layar kecil).
- Container daftar Kategori dan kartu Beranda dibuat full width (tanpa `max-w-2xl`); belum dilihat di browser.
- Aturan baru "shadcn/ui first" di `dashboard` dan `store` (`CLAUDE.md`, `AGENTS.md`, `.claude/rules/conventions.md`). Catatan: CLI shadcn menulis `import { cn } from "cn"` dan menambah paket npm `cn`; sudah diperbaiki dan dibatalkan.

## Loading: progress bar menggantikan teks

- Teks "Memeriksa sesi dan akses admin…", "Memuat dashboard…" dan "Memeriksa sesi…" (login, lupa password) diganti `components/molecules/page-loading.tsx` memakai shadcn `Progress` (progres perkiraan, berhenti di 90% sampai siap).
- PASS: `npm run typecheck` dan `npm run build`. PASS (lokal): komponen dirender di dev server dan bar terisi naik. NOT VERIFIED: tampil lewat alur nyata (loading terlalu cepat untuk ditangkap).

## Kategori: slug readonly

- Form kategori: slug tidak bisa diketik; saat tambah, terisi otomatis dari Nama (`utils/slug.ts`, aturan sama dengan API); saat ubah, slug tetap. Form hanya mengirim `name`; server yang membuat slug. PASS: typecheck dan build. NOT VERIFIED di browser (belum dilihat setelah perubahan ini).

## Toast, tabel kategori, slug tanpa prefix

- Feedback aksi (kategori tambah/ubah/hapus, admin undang/cabut) memakai shadcn Sonner (`components/ui/sonner.tsx`, `<Toaster />` di `main.tsx`); notice dan error inline dihapus, kecuali error fetch awal yang tetap inline dengan "Coba lagi". Paket baru: `sonner` (tanpa `next-themes`).
- Daftar kategori jadi tabel shadcn (Nama, Slug, Produk, Aksi); slug tampil tanpa prefix `/`.
- PASS: typecheck, build. PASS (lokal, API tiruan + sesi palsu): toast sukses muncul dan dialog menutup; toast error muncul dan dialog tetap terbuka; tabel kategori rapi di 1100px dan 375px. NOT VERIFIED: toast untuk alur admin (undang/cabut) di browser, dan dengan API/login asli.

## Halaman Filament

- Halaman `/filament` (tabel, tambah/ubah dialog dengan shadcn Select + Switch + pemilih warna, hapus dengan konfirmasi, toast) mengikuti pola Kategori. PASS: typecheck, build. NOT VERIFIED di browser (belum diuji dengan API tiruan/sesi palsu maupun login asli).

## Produk (daftar, form, foto)

- Halaman `/produk` (tabel: foto utama, nama, kategori, harga, status; hapus dengan konfirmasi), `/produk/baru` dan `/produk/:id` (form: nama, slug otomatis readonly, kategori, judul SEO, deskripsi, harga, berat, bahan, ukuran, lama produksi, kustomisasi + tambahan per karakter, lacak stok, unggulan, tayang) dan pengelola foto (tambah, deskripsi, naik/turun, hapus) di halaman ubah. Foto diunggah langsung ke Supabase Storage dengan token dari API, lalu didaftarkan ke API.
- PASS: typecheck, build. NOT VERIFIED di browser (butuh login admin nyata atau sesi palsu; belum dicoba), termasuk unggah foto ke Storage sungguhan, batas 20 MB, dan tampilan 375px. Varian dan stok per varian belum punya UI (`Lacak stok` hanya flag).

## Kompresi foto produk

- Foto dikecilkan di browser sebelum diunggah (`src/utils/image.ts`): sisi terpanjang maks 1600 px, diubah ke WebP kualitas 0,82, orientasi EXIF diterapkan; bila gagal atau hasilnya tidak lebih kecil, file asli dipakai. Batas 20 MB berlaku untuk file asli yang dipilih.
- PASS (fungsi diuji di browser dengan gambar buatan): PNG 4000×3000 (7,8 MB) → WebP 1600×1200 (193 KB); WebP kecil tidak diubah; file rusak dikembalikan apa adanya. NOT VERIFIED: foto kamera sungguhan dengan EXIF rotasi, dan alur unggah penuh ke Storage.

## Menu

- Menu: Kategori di atas Produk; Filament pindah ke grup Pengelolaan (di atas Admin). PASS: typecheck. NOT VERIFIED di browser (butuh login admin).

## Kompresi foto dengan Compressor.js

- `compressImage` (`src/utils/image.ts`) memakai library **Compressor.js** (`compressorjs`): sisi terpanjang maks 1600 px, orientasi EXIF diterapkan (foto iPhone tidak miring), hasil WebP kualitas 0,82. Browser yang tidak bisa menulis WebP dari canvas (Safari/iPhone; dideteksi lewat `toDataURL('image/webp')`) memakai JPEG kualitas 0,85 dengan latar putih lewat `beforeDraw`. Bila pengecilan gagal atau hasilnya tidak lebih kecil (`strict`), file asli dipakai. Sebelumnya foto dari iPhone lolos tanpa kompresi (2,2 MB, 3024×4032) karena kode lama menyerah saat Safari menghasilkan PNG.
- PASS (browser pane, foto buatan): JPEG 3024×4032 1,9 MB → WebP 1200×1600 235 KB; jalur Safari (disimulasikan: canvas tidak bisa menulis WebP) → JPEG 1200×1600 385 KB; PNG transparan lewat jalur JPEG → latar putih (piksel sudut 255,255,255), 12 KB; foto kecil 600×400 tidak diperbesar; file rusak dikembalikan apa adanya; typecheck dan build. NOT VERIFIED: di iPhone/Safari sungguhan (hanya disimulasikan), dan foto yang sudah terunggah sebelumnya tetap berukuran asli sampai diunggah ulang.

## Halaman Ekspedisi

- Halaman `/ekspedisi` (menu Pengelolaan, di atas Filament): daftar kurir dengan saklar aktif/mati (shadcn `Switch`), jumlah kurir aktif, peringatan bila tidak ada yang aktif, toast saat disimpan; saklar dinonaktifkan sementara selama satu perubahan disimpan. Menyimpan lewat `PATCH /v1/admin/shipping/couriers/:code`.
- PASS: typecheck, build. NOT VERIFIED di browser (butuh login admin) dan terhadap API live (migrasi belum dijalankan).

## Detail pesanan, preview 3D, header keamanan (2026-12-06)

- Detail pesanan: kolom kanan berisi status, gambar bukti transfer (URL bertanda tangan dari API), dan tombol ubah status (Konfirmasi/Setujui pembayaran, Tandai dikirim, Selesaikan, Batalkan); rincian harga per baris; ekspedisi dan layanan terpisah; email pembeli; snapshot desain per barang. Dialog konfirmasi memfokuskan kolom isian dan memakai tombol kompak.
- Preview 3D read-only (`components/molecules/order-preview/`, disalin dari viewer store: tanpa suara dan tanpa tekan keycap) dimuat malas. PASS browser lewat halaman uji sementara (sudah dihapus): clicker ABC merah muda dan name keychain font tulisan tangan tampil dengan warna dari data pesanan. Teks dan font dari pesanan divalidasi API.
- `vercel.json`: `frame-ancestors`, `nosniff`, `Referrer-Policy`, dan HSTS ditegakkan; CSP penuh berstatus **Report-Only**. Header terbukti terkirim dari `dev-dashboard` lewat `curl -I`.
- PASS: typecheck dan build. NOT VERIFIED di browser: halaman pesanan asli (butuh login admin), aksi ubah status, gambar bukti, dan efek CSP Report-Only (periksa console setelah dipakai dengan login, lalu tegakkan).

## Pemeriksaan CSP Chrome — 2026-12-06

- Target: `https://dev-dashboard.lunikastudio.com`, menggunakan Chrome. Domain dev diarahkan ke `/login`; sesi localhost yang sudah masuk tidak berlaku lintas origin.
- PASS: halaman login tampil; log Chrome tingkat error/warn kosong pada pemeriksaan halaman tersebut.
- PASS: response publik HTTP 200; header live cocok dengan `vercel.json`: `frame-ancestors 'none'`, `base-uri 'self'`, `object-src 'none'`, `form-action 'self'` enforce; kebijakan lengkap masih `Content-Security-Policy-Report-Only`. HSTS, nosniff, DENY, dan no-referrer terkirim.
- Belum selesai: pemeriksaan halaman terautentikasi (detail pesanan, bukti bayar, 3D, produk/foto, sesi Supabase). Tab dev diserahkan kepada pemilik untuk login. Jangan menyimpulkan aman untuk enforce hanya dari login atau Vite localhost; Vite tidak memasang header `vercel.json`.
- Tidak mengubah CSP, env, deployment, data pesanan, maupun perubahan badge yang sudah ada di working tree. Tidak menjalankan ulang typecheck/build karena perubahan sesi ini hanya dokumentasi.

## Beranda operasional dan grafik — 2026-12-06

- Beranda menggantikan kartu akses admin dengan ringkasan pesanan, pendapatan barang, verifikasi pembayaran, pekerjaan aktif, grafik batang shadcn/Recharts, antrean dan lima pesanan terbaru. Periode 7/30 hari dan metrik grafik tersimpan di URL. Hari tanpa transaksi bernilai nol; rincian data harian bisa dibuka lewat keyboard.
- Sumber data: endpoint admin `GET /v1/admin/dashboard?days=7|30`. Pendapatan adalah subtotal barang berdasarkan `paid_at` untuk status in_production/shipped/completed, tanpa ongkir/kode unik; cancelled tidak dihitung. Pesanan masuk berdasarkan created_at, termasuk expired/cancelled. Semua tanggal WIB. Antrean dan pesanan terbaru mencakup semua periode. Menunggu pembayaran yang sudah lewat expires_at ditampilkan sebagai expired tanpa mutasi dari endpoint ringkasan.
- PASS: production build (termasuk pemeriksaan TypeScript). Chart dimuat dalam chunk route home. Peringatan chunk besar pada bundle utama/3D masih ada.
- PASS Chrome dengan sesi admin asli, dashboard localhost dan API lokal memakai database dev: data ringkasan/grafik tampil; toggle pendapatan, filter 30 hari, tabel harian dengan Space, tautan verifikasi membuka daftar dengan filter yang benar. Desktop dan viewport 390×844 diperiksa, tidak ada overflow halaman (scrollWidth = clientWidth); viewport direset. Console error/warn kosong pada pemeriksaan ini.
- API lokal dijalankan tanpa watch karena batas file watcher sistem. `.env.local` dashboard diarahkan ke `http://localhost:4000` untuk memakai endpoint baru; perubahan env ini gitignored. Jalankan API lokal untuk memakai beranda sebelum endpoint di-deploy.
- Loading terlihat di Chrome. State kosong/error tersedia di UI; endpoint kosong diuji dengan PGlite, tetapi kondisi kosong/error UI belum disimulasikan di Chrome. Safari/iPhone dan CSP header deployment untuk grafik baru belum diuji. CSP lengkap dashboard tetap Report-Only.
- Tidak membuat pesanan atau mengubah pembayaran saat pemeriksaan beranda. Endpoint, UI dan dependensi baru belum commit/push/deploy. Perubahan badge pesanan yang sudah ada dipertahankan.

## Login ringkas dan tampil/sembunyi password — 2026-12-06

- Layout publik memakai kolom terpusat maksimal 432px, judul lebih ringkas, logo dan footer sejajar; shell yang sama dipakai halaman lupa/atur password. Form login memakai shadcn Card, jarak field konsisten, tombol Masuk penuh dan error di dalam form.
- Tombol mata menggunakan Button type=button, aria-label dinamis, aria-pressed dan aria-controls. State di context halaman; input default password, berubah menjadi text saat ditampilkan, dan kembali tersembunyi saat halaman dibuka ulang. Autocomplete username/current-password tetap tersedia.
- PASS: TypeScript dan production build. PASS Chrome pada hasil build lokal port 5174: desktop dan viewport 390×844, toggle mouse dan Space, perubahan tipe input password/text, label aksesibel, navigasi Lupa password dan kembali. Tidak ada overflow halaman di mobile; viewport direset; console error/warn kosong.
- Uji memakai teks password contoh tanpa menekan Masuk atau mengirim reset email. Sesi admin utama localhost:5173 tetap dipertahankan. Validasi nilai password melalui evaluator tidak dipakai sebagai bukti karena field sensitif disamarkan oleh alat; tampilan teks contoh diperiksa secara visual.
- Tidak menguji ulang autentikasi sukses/gagal atau email pemulihan dalam perubahan ini. Tidak ada commit/push/deploy.

## Logo transparan — 2026-12-06

- Atas permintaan pemilik, ganti isi PNG logo icon, vertical, horizontal dan horizontal-header pada URL /brand/ yang sama di store dan dashboard; tidak mengganti env. Versi transparan dibuat lewat imagegen dari logo asli dan diperiksa visual; PNG RGBA. Header baru 2170×725, atribut ukuran intrinsik disesuaikan.
- PASS Chrome lokal: logo login memuat di URL lama dan menyatu dengan latar tanpa kotak krem. Belum deploy; URL live memakai file baru setelah deployment repo terkait.

## Pemeriksaan sebelum commit/push — 2026-12-06

- Permintaan terakhir: tulisan Dashboard dan footer Panel internal disembunyikan khusus login; PASS Chrome lokal: header tanpa label dan tidak ada footer. Halaman publik lain tetap memakai label semula.
- API: typecheck/build dan 126 tes lulus pada pemeriksaan ulang sebelum commit. Grafik, login dan logo masuk commit terpisah; env lokal tidak disertakan.

## Sinkronisasi handoff setelah push — 2026-12-06

Perubahan sesi ini sudah didorong ke development: API e89dc25, dashboard cac45a1, store 1c33718. Keterangan “belum commit/push” pada log sebelumnya adalah riwayat saat pengujian. Pemeriksaan sebelum push: typecheck/build ketiga repo dan 126 tes API lulus. Deployment dev terpicu, tetapi kesiapan deployment terakhir belum diperiksa. Dokumen keamanan gabungan ada di [SECURITY.md](../../SECURITY.md); checklist belum semuanya selesai. Pembaruan dokumen ini belum commit/push.

## CSP terautentikasi dan persiapan enforce — 2026-12-06

- PASS Chrome pada domain dev-dashboard dengan header Report-Only: sesi admin asli, beranda/grafik pesanan dan pendapatan, daftar/filter pesanan, detail dengan snapshot, gambar bukti privat dari signed URL (gambar termuat), dua canvas viewer Name dan Clicker, daftar produk dan form/pengelola foto, navigasi penuh yang memuat ulang sesi. Log tidak mencatat pelanggaran CSP; ada peringatan THREE.Clock deprecated yang tidak terkait CSP.
- Produk saat diperiksa tidak memiliki foto; tidak mengunggah/mengubah produk, pesanan atau bukti. PUT unggahan foto baru dan refresh token setelah expiry belum diuji dalam sesi ini. Koneksi auth/API dan gambar Storage sudah dipakai oleh sesi/detail pesanan.
- vercel.json menggabungkan aturan lengkap dengan frame-ancestors/base-uri/object-src/form-action menjadi satu header Content-Security-Policy enforce. Tidak menambahkan unsafe-eval atau host baru. Pemeriksaan setelah deployment enforce dicatat berikutnya; bagian ini sendiri belum menyatakan perubahan live.

## 9 December 2026 — Approved logo replacement

- Replaced horizontal and horizontal-header PNGs with the owner-approved logo: bold studio beneath lunika, both lines aligned left. Removed the old vertical PNG. Updated intrinsic dimensions and brand documentation.
- Verified store/dashboard assets are byte-identical, PNG RGBA; existing icon and favicon bytes match Git HEAD unchanged. No active source references to the removed vertical asset remain. Email templates and API email logo configuration already point to the retained dashboard /brand/lunika-horizontal-header.png URL; the live image changes after deployment.
- Node 24.22.2: npm run typecheck and npm run build passed. Vite reports its existing large-chunk warning. git diff --check passed.
- Browser lokal http://localhost:5173/login: logo baru terlihat, transparan dan tidak terdistorsi; gambar termuat dengan naturalWidth 1378 dan naturalHeight 515, dirender 160 × sekitar 59,8px. Halaman admin yang membutuhkan login belum diuji pada sesi ini.
- Local verification only; no deployment or customer emails sent.
