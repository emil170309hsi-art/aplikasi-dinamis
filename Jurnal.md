Nama: Muhammad Emil Fikar

Kelas: SMA IT HSI IDN

Nama Proyek: Aplikasi Penghitung Hafalan


1. Definisi Stack & Arsitektur
Lingkungan Pengembangan
ReactJS dengan Vite
Styling menggunakan CSS Murni
State management menggunakan useState
AI Assistant menggunakan ChatGPT dan OpenCode
Alasan Pemisahan Komponen

Saya membagi aplikasi menjadi beberapa bagian agar kode lebih rapi, mudah dibaca, dan mudah dikembangkan. Contohnya seperti:

Header untuk judul aplikasi
CardSantri untuk menampilkan data santri
Button untuk tombol tambah dan kurangi hafalan

Dengan pemisahan komponen, saya bisa menggunakan kembali komponen tanpa menulis ulang kode.

Struktur Folder
src/
 ├── components/
 │    ├── Header.jsx
 │    ├── CardSantri.jsx
 │    └── Button.jsx
 │
 ├── App.jsx
 ├── App.css
 └── main.jsx


2. Strategi Prompting
Prompt 1 (Fokus pada Logika / State)

"Buatkan aplikasi penghitung hafalan menggunakan React JS dengan useState. Tampilkan 3 santri dan tambahkan tombol tambah serta kurangi hafalan tanpa reload halaman."

Prompt 2 (Fokus pada UI)

"Buatkan desain card sederhana menggunakan CSS biasa tanpa framework. Gunakan tampilan modern dan responsive."

Hasil Evaluasi Prompt

AI cukup membantu dalam membuat struktur dasar aplikasi. Namun beberapa bagian masih perlu diperbaiki seperti:

penempatan CSS
error penulisan JSX
logika update state

Saya beberapa kali memperjelas prompt agar hasil kode lebih sesuai dengan yang saya inginkan.

3. Log Problem Solving
Deskripsi Error / Bug

Saat tombol tambah hafalan ditekan, tampilan awalnya tidak berubah secara otomatis.

Langkah Investigasi

Saya mencoba:

membaca error di terminal
menggunakan console.log()
memeriksa penggunaan useState
Kolaborasi dengan AI

Saya meminta AI membantu memperbaiki state React dengan prompt:

"Perbaiki kode React saya agar data hafalan berubah otomatis tanpa reload halaman."

Solusi Akhir

Ternyata saya harus menggunakan setState dengan benar agar React melakukan re-render otomatis. Setelah memperbaiki fungsi update state, data hafalan bisa berubah langsung tanpa reload halaman.

4. Refleksi Pribadi

Setelah belajar menggunakan metode Vibecoding, saya memahami bahwa AI hanya membantu menulis dan mempercepat coding. Manusia tetap berperan sebagai arsitek yang menentukan:

struktur aplikasi
fitur yang dibuat
desain tampilan
logika program

Saya juga belajar bahwa kemampuan membuat prompt yang jelas sangat penting agar AI dapat memberikan hasil yang sesuai kebutuhan.