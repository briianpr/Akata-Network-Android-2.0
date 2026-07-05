# Akata Network Mobile App

Versi ini adalah **mobile web app / PWA** untuk Akata Network. Bisa langsung diupload ke GitHub Pages dan bisa di-install ke homescreen HP seperti aplikasi.

## Isi Fitur

- Splash screen
- Onboarding
- Home
- Explore Properties
- Detail Properti
- Invest Dashboard
- ROI Calculator
- KPR Calculator
- Wishlist dengan localStorage
- Profile
- Form konsultasi ke WhatsApp
- PWA manifest + service worker
- Siap upload GitHub Pages

## Struktur Folder

```text
index.html
manifest.webmanifest
service-worker.js
.nojekyll
assets/
  css/style.css
  js/app-data.js
  js/app.js
  img/
    logo-akata-blue.png
    hero-property.png
    cat-perumahan.png
    cat-rumah.png
    cat-kos.png
    cat-villa.png
    cat-tanah.png
    cat-hotel.png
    invest-villa.png
    invest-kos.png
    invest-tanah.png
  icons/
    icon-180.png
    icon-192.png
    icon-512.png
```

## Cara Upload ke GitHub Pages

1. Extract file ZIP.
2. Buka folder hasil extract.
3. Upload **semua isi foldernya** ke repository GitHub, jangan upload folder luarnya.
4. Pastikan di halaman Code GitHub langsung terlihat:

```text
index.html
manifest.webmanifest
service-worker.js
assets/
README.md
.nojekyll
```

5. Masuk ke **Settings → Pages**.
6. Pilih:

```text
Source: Deploy from a branch
Branch: main
Folder: / root
```

7. Klik **Save**.
8. Tunggu 2–10 menit.
9. Link website biasanya:

```text
https://usernamegithub.github.io/namarepo/
```

## Cara Ganti Nomor WhatsApp

Buka:

```text
assets/js/app-data.js
```

Cari:

```js
whatsappNumber: '6281234567890'
```

Ganti dengan nomor kamu, format Indonesia tanpa `+`.

Contoh:

```js
whatsappNumber: '6281234567890'
```

## Cara Ganti Gambar

Gambar ada di folder:

```text
assets/img/
```

Ganti file gambar dengan nama yang sama supaya tidak perlu ubah kode.

Contoh:

- Ganti gambar hero: replace `hero-property.png`
- Ganti gambar rumah: replace `cat-rumah.png`
- Ganti gambar villa: replace `cat-villa.png`
- Ganti gambar kos: replace `cat-kos.png`
- Ganti gambar tanah: replace `cat-tanah.png`
- Ganti gambar hotel: replace `cat-hotel.png`

Ukuran rekomendasi:

```text
Hero: 1200 x 680 px
Category: 720 x 520 px
Investment card: 900 x 520 px
Logo/icon: 1080 x 1080 px
```

## Cara Edit Data Listing Properti

Buka:

```text
assets/js/app-data.js
```

Edit bagian:

```js
const properties = [ ... ];
```

Setiap properti punya data:

```js
{
  id: 'aurora-hills-estate',
  title: 'Aurora Hills Estate',
  category: 'villa',
  location: 'Bali, Indonesia',
  price: 8750000000,
  priceText: 'Rp 8.750.000.000',
  image: 'assets/img/invest-villa.png',
  roi: 14.2,
  annualYield: 'Rp 1.24B',
  payback: '7.3 yrs',
  area: '320 m²',
  building: '420 m²',
  beds: 4,
  baths: 4,
  legal: 'SHM',
  status: 'Verified Property',
  badge: 'High ROI',
  overview: 'Deskripsi properti...',
  facilities: ['Private pool', 'Ocean view'],
  gallery: ['assets/img/invest-villa.png']
}
```

Kategori yang tersedia:

```text
perumahan
rumah
kos
villa
tanah
hotel
```

## Cara Install di HP

### Android / Chrome

1. Buka link GitHub Pages.
2. Klik menu titik tiga.
3. Pilih **Add to Home screen** atau **Install app**.
4. Aplikasi akan muncul di homescreen.

### iPhone / Safari

1. Buka link GitHub Pages di Safari.
2. Klik tombol Share.
3. Pilih **Add to Home Screen**.
4. Klik Add.

## Catatan

Versi ini adalah MVP mobile app berbasis PWA. Untuk dibuat menjadi APK native, project ini bisa dilanjutkan ke Capacitor / Flutter WebView.
