-- ==============================================================
-- SCRIPT SETUP DATABASE SUPABASE - KYFORMATION PORTFOLIO
-- ==============================================================
-- Jalankan skrip SQL ini di SQL Editor Supabase Anda.
-- Skrip ini akan membuat tabel 'projects',
-- mengaktifkan Row Level Security (RLS), dan menambahkan kebijakan
-- akses publik (baca-saja) sehingga data dapat diakses tanpa login.
-- ==============================================================

-- 1. HAPUS TABEL JIKA SUDAH ADA (Opsional - Berhati-hatilah)
DROP TABLE IF EXISTS projects;


-- 2. BUAT TABEL projects (Daftar Proyek Portofolio)
CREATE TABLE projects (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  image_url TEXT NOT NULL,
  tech_stack TEXT[] NOT NULL,
  project_url TEXT,
  category TEXT NOT NULL DEFAULT 'Web', -- Web, Mobile, Sistem, dll.
  order_index INT DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);



-- 4. AKTIFKAN ROW LEVEL SECURITY (RLS)
-- Supabase secara bawaan membatasi akses baca/tulis. Kita perlu mengaktifkan RLS 
-- dan membuat kebijakan agar siapapun (anon) dapat membaca data (SELECT).
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;


-- 5. BUAT KEBIJAKAN AKSES READ-ONLY UNTUK PUBLIK (ANON)
CREATE POLICY "Allow public read access for projects" 
  ON projects FOR SELECT 
  TO anon 
  USING (true);



-- 6. MASUKKAN DATA SAMPEL AWAL (SEEDS)
INSERT INTO projects (title, description, image_url, tech_stack, project_url, category, order_index)
VALUES 
(
  'E-Commerce Gadgetin',
  'Platform e-commerce premium bertema gelap untuk transaksi gadget, lengkap dengan shopping cart, optimasi gambar, dan integrasi gerbang pembayaran otomatis.',
  'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=600&q=80',
  ARRAY['HTML5', 'CSS3', 'JavaScript', 'TailwindCSS'],
  'https://github.com',
  'Web',
  1
),
(
  'KyoLearning - LMS Academy',
  'Learning Management System interaktif untuk pelatihan IT. Mendukung video streaming pelajaran, pelacakan progress modul, kuis interaktif, dan generator sertifikat otomatis.',
  'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80',
  ARRAY['JavaScript', 'Node.js', 'Express', 'Supabase'],
  'https://github.com',
  'Web',
  2
),
(
  'Securitas - VPN Mobile UI',
  'Konsep desain antarmuka aplikasi mobile VPN premium. Menampilkan grafik pemakaian data realtime, optimasi transisi navigasi, dan perpindahan server dengan satu ketukan.',
  'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80',
  ARRAY['Figma', 'HTML5', 'CSS3', 'JS Animations'],
  'https://github.com',
  'Mobile',
  3
),
(
  'Inventory & Barcode Scanner System',
  'Sistem manajemen inventaris pergudangan logistik. Menggunakan scan barcode kamera web, pencatatan otomatis transaksi barang masuk/keluar, dan laporan excel dinamis.',
  'https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?auto=format&fit=crop&w=600&q=80',
  ARRAY['Node.js', 'PostgreSQL', 'Express', 'Bootstrap'],
  'https://github.com',
  'Sistem',
  4
);


