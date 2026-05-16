# Praktikum Flask - Custom YouTube Video Player

Proyek ini adalah hasil modifikasi dari aplikasi web berbasis **Flask** sederhana yang awalnya menggunakan tag `<video>` lokal (HTML5 Video Player), diubah menjadi menggunakan **YouTube Iframe Player API**. Proyek ini juga menggunakan **Bootstrap 5** untuk menciptakan antarmuka (UI) yang lebih rapi, modern, dan responsif.

## 📌 Deskripsi Proyek
Tujuan dari praktikum ini adalah untuk mempelajari bagaimana menyematkan (embed) video dari platform eksternal (YouTube) ke dalam aplikasi Flask, dan membuat tombol kontrol (Play, Pause, Fullscreen) *kustom* yang berinteraksi langsung dengan YouTube Player API menggunakan JavaScript (jQuery).

---

## 🧠 Logika dan Alur Kerja

Berikut adalah alur logika bagaimana aplikasi web ini bekerja:

### 1. Backend (Flask - `app.py`)
- Flask bertindak sebagai *web server* yang menangani *routing*.
- Saat pengguna mengakses rute utama (`/`), Flask akan me-render dan mengirimkan file template HTML (`templates/index.html`) ke *browser* pengguna.

### 2. Frontend (`index.html`)
- Menggunakan **Bootstrap 5** (melalui CDN) untuk membagi layout menjadi dua kolom (kiri dan kanan) menggunakan sistem Grid (`row`, `col-lg-6`). Masing-masing video dibungkus dalam layout *Card* modern.
- Memuat pustaka eksternal seperti **jQuery** dan **Bootstrap Icons**.
- Menyediakan wadah kosong berupa `<div id="videoPlayer1">` dan `<div id="videoPlayer2">` yang nantinya akan diubah ("disuntik") menjadi *iframe* YouTube.
- Memuat script **YouTube Iframe API** (`https://www.youtube.com/iframe_api`). Ketika API ini selesai dimuat oleh browser, ia secara otomatis akan memanggil fungsi global bernama `onYouTubeIframeAPIReady()`.

### 3. Integrasi YouTube API (`video.js` & `video2.js`)
- Fungsi `onYouTubeIframeAPIReady()` yang ada di HTML memanggil dua fungsi inisialisasi: `initVideo1()` dari `video.js` dan `initVideo2()` dari `video2.js`.
- Di dalam fungsi-fungsi tersebut, kita membuat objek `new YT.Player(...)` dengan memberikan ID wadah HTML (`videoPlayer1`) dan ID Video YouTube.
- **YouTube API** kemudian mengubah wadah HTML tersebut menjadi elemen `<iframe>` yang siap memutar video.

### 4. Kontrol Tombol Kustom
- Tombol **Play, Pause, dan Fullscreen** tidak menggunakan tombol bawaan HTML, melainkan tombol kustom yang dibuat dengan Bootstrap.
- Menggunakan **jQuery**, kita memberikan *Event Listener* (`.on("click", ...)`) pada tombol-tombol tersebut.
- Saat tombol "Play" ditekan, JavaScript akan memanggil fungsi API YouTube, yaitu `player1.playVideo()`. Begitu pula dengan "Pause" (`player1.pauseVideo()`).
- Untuk fitur "Fullscreen", JavaScript meminta peramban (*browser*) untuk memaksa elemen *iframe* YouTube memenuhi seluruh layar menggunakan *method* standar HTML5 seperti `requestFullscreen()`.

---

## 📂 Struktur Direktori

```text
pertemuan6_51422535/
│
├── app.py                  # File utama aplikasi Flask
├── templates/
│   └── index.html          # Halaman UI utama dengan layout Bootstrap 5
├── static/
│   ├── js/
│   │   ├── video.js        # Script kontrol untuk Video 1
│   │   └── video2.js       # Script kontrol untuk Video 2
│   └── video/              # (Opsional) Tempat video lokal lama berada
└── README.md               # Dokumentasi proyek
```

---

## 🎯 Kesimpulan

Melalui proyek ini, kita berhasil memahami beberapa konsep penting dalam pengembangan web modern dengan Flask:
1. **Integrasi API Pihak Ketiga**: Memahami cara membaca dan mengimplementasikan dokumentasi API eksternal (YouTube Iframe Player API) agar dapat dikontrol dari luar iframe tersebut.
2. **Modularitas JavaScript**: Memisahkan logika JavaScript ke dalam beberapa file (`video.js` & `video2.js`) agar kode lebih terstruktur, namun tetap dapat dipanggil secara terpusat oleh HTML.
3. **Meningkatkan UI/UX**: Penggunaan *framework* CSS seperti Bootstrap 5 sangat mempermudah pembuatan antarmuka (UI) yang simetris, interaktif, responsif untuk perangkat *mobile*, serta memiliki estetika yang modern.
4. **Flask Routing & Static Files**: Penggunaan sintaks `{{ url_for('static', ...) }}` untuk menghindari masalah *pathing* (jalur file) saat memuat aset eksternal (JavaScript, CSS, atau gambar) di dalam *framework* Python backend. 

Proyek ini menjadi dasar yang kuat untuk memahami komunikasi antara UI (*Frontend*), logika interaksi (JavaScript/API), dan *Web Server* (*Backend*).
