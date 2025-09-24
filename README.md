# Task Management App - Portfolio Project

Aplikasi manajemen tugas modern yang dibuat dengan HTML, CSS, dan JavaScript vanilla. Aplikasi ini dirancang sebagai project portfolio untuk mendemonstrasikan kemampuan frontend development.

## 🚀 Fitur Utama

- ✅ **Manajemen Tugas Lengkap**: Tambah, edit, hapus, dan tandai tugas sebagai selesai
- 🎯 **Sistem Prioritas**: Atur tugas berdasarkan prioritas (Tinggi, Sedang, Rendah)
- 📅 **Tanggal Jatuh Tempo**: Set deadline untuk setiap tugas dengan indikator overdue
- 🔍 **Pencarian & Filter**: Cari tugas dan filter berdasarkan status (Semua, Selesai, Belum Selesai)
- 💾 **Penyimpanan Lokal**: Data tersimpan otomatis di browser menggunakan localStorage
- 📱 **Responsive Design**: Tampilan optimal di desktop, tablet, dan mobile
- 🎨 **UI Modern**: Desain yang clean dan user-friendly dengan animasi smooth
- 🌟 **Notifikasi**: Feedback visual untuk setiap aksi pengguna

## 🛠️ Teknologi yang Digunakan

- **HTML5**: Struktur semantic dan accessibility
- **CSS3**: Styling modern dengan Flexbox, Grid, dan CSS animations
- **JavaScript ES6+**: Logika aplikasi dengan class-based architecture
- **Font Awesome**: Icon library untuk UI elements
- **Google Fonts**: Typography dengan font Inter
- **LocalStorage API**: Persistensi data di browser

## 📂 Struktur Project

```
Task Management App/
├── index.html          # File HTML utama
├── css/
│   └── style.css      # Semua styling CSS
├── js/
│   └── app.js         # JavaScript aplikasi
└── README.md          # Dokumentasi project
```

## 🎯 Cara Penggunaan

1. **Menambah Tugas Baru**:

   - Isi judul tugas (wajib)
   - Tambahkan deskripsi (opsional)
   - Pilih tingkat prioritas
   - Set tanggal jatuh tempo
   - Klik tombol "Tambah Tugas"

2. **Mengelola Tugas**:

   - ✅ Klik ikon centang untuk menandai tugas selesai
   - ✏️ Klik ikon edit untuk mengubah tugas
   - 🗑️ Klik ikon hapus untuk menghapus tugas

3. **Filter dan Pencarian**:

   - Gunakan kotak pencarian untuk mencari tugas
   - Klik tombol filter: "Semua", "Belum Selesai", atau "Selesai"

4. **Keyboard Shortcuts**:
   - `Ctrl/Cmd + N`: Focus ke input tugas baru
   - `Escape`: Tutup modal edit

## 🎨 Fitur UI/UX

- **Color Scheme**: Gradient ungu-biru yang modern
- **Typography**: Font Inter untuk readability yang optimal
- **Animations**: Smooth transitions dan hover effects
- **Icons**: Font Awesome untuk konsistensi visual
- **Responsive**: Mobile-first design approach
- **Accessibility**: Semantic HTML dan keyboard navigation

## 💡 Fitur Advanced

- **Smart Date Display**: Menampilkan "Hari ini", "Besok", dll.
- **Overdue Detection**: Highlight tugas yang melewati deadline
- **Task Statistics**: Counter tugas total, selesai, dan pending
- **Data Export**: Console command untuk export data
- **Persistent Storage**: Data tidak hilang saat refresh

## 🔧 Developer Features

Beberapa perintah yang tersedia di console browser:

```javascript
// Export semua tugas ke file JSON
taskManager.exportTasks();

// Hapus semua tugas
taskManager.clearAllTasks();
```

## 📱 Responsive Breakpoints

- **Desktop**: 1200px+
- **Tablet**: 768px - 1199px
- **Mobile**: 320px - 767px

## 🎯 Tujuan Project

Project ini dibuat untuk mendemonstrasikan:

1. **Frontend Skills**: HTML, CSS, JavaScript
2. **UI/UX Design**: Modern design principles
3. **Responsive Development**: Mobile-first approach
4. **Clean Code**: Maintainable dan scalable code structure
5. **User Experience**: Intuitive and accessible interface

## 🚀 Cara Menjalankan

1. Download atau clone project ini
2. Buka file `index.html` di browser
3. Tidak perlu server atau build process
4. Aplikasi siap digunakan!

## 📈 Possible Enhancements

Untuk pengembangan lebih lanjut:

- [ ] Dark mode toggle
- [ ] Drag & drop untuk reorder tugas
- [ ] Kategori/tags untuk tugas
- [ ] Reminder notifications
- [ ] Data sync dengan cloud storage
- [ ] Collaboration features
- [ ] Time tracking
- [ ] Export ke different formats (PDF, CSV)

## 👨‍💻 Author

Project ini dibuat sebagai portfolio demonstration untuk kemampuan frontend development.

---

**© 2025 Task Management App - Portfolio Project**
