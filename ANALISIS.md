# Analisis Kasus: Tim dengan 15 Developer

## 1. Identifikasi Masalah

Berdasarkan skenario tim dengan 15 developer:

- Semua developer commit langsung ke branch `main`.
- Tidak ada pipeline CI/CD otomatis.
- Test coverage sangat rendah (hanya 25%).
- Sering timbul bug di production setiap minggu.

### Masalah Utama & Dampak:

| #   | Masalah                      | Dampak                                                     |
| --- | ---------------------------- | ---------------------------------------------------------- |
| 1   | Tidak ada branching strategy | Merge conflict berulang, branch main sering broken         |
| 2   | Tidak ada code review        | Kode yang rentan bug & berkualitas rendah langsung lolos   |
| 3   | Tidak ada CI/CD              | Error & bug regresi tidak terdeteksi sebelum rilis         |
| 4   | Coverage rendah (25%)        | Perubahan kode berisiko tinggi merusak fungsionalitas lama |
| 5   | Tidak ada quality gate       | Tidak ada batasan minimal standar kualitas kode            |

### Akar Masalah:

**Kurangnya standarisasi proses integrasi kode.** Anggota tim bekerja tanpa aturan dan kontrak kerja bersama mengenai bagaimana kode diverifikasi sebelum digabungkan.

---

## 2. Standar yang Harus Diterapkan Pertama

1. **Prioritas 1 (Minggu 1-2): Branch Protection + Code Review**
   - _Alasan:_ Menghentikan risiko fatal langsung di `main` (_stop the bleeding_).
   - _Aksi:_ Kunci branch `main`, wajibkan via Pull Request (PR) dengan minimal 1 approval reviewer.
2. **Prioritas 2 (Minggu 3-4): Setup CI Sederhana**
   - _Alasan:_ Otomasi deteksi dini kegagalan build, syntax, dan testing.
   - _Aksi:_ Pasang GitHub Actions minimal untuk linting dan unit testing.
3. **Prioritas 3 (Minggu 5-8): Naikkan Test Coverage Bertahap**
   - _Alasan:_ Target coverage tidak bisa langsung lompat 80% dari baseline 25%.
   - _Aksi:_ Naikkan target secara terukur (+10% per 2 minggu) dan wajibkan test untuk setiap fitur/bugfix baru.
4. **Prioritas 4 (Minggu 9-12): Quality Gate Penuh & CD**
   - _Alasan:_ Memantapkan budaya kualitas engineering secara otomatis.
   - _Aksi:_ Aktifkan threshold coverage ketat di CI dan terapkan auto-deploy ke environment staging.

---

## 3. Roadmap Perbaikan 3 Bulan

- **Bulan 1 (Fondasi):**
  - Aktifkan branch protection pada `main`.
  - Terapkan standar Conventional Commits.
  - Terapkan alur PR + minimal 1 reviewer.
  - Setup pipeline CI dasar (lint & test).
- **Bulan 2 (Peningkatan Mutu):**
  - Tingkatkan coverage hingga 50%.
  - Terapkan unit test wajib pada setiap penambahan kode baru.
  - Buat checklist baku untuk proses code review.
  - Refactor 5 modul paling kritis beserta unit test-nya.
- **Bulan 3 (Otomasi Penuh):**
  - Tingkatkan coverage hingga $\ge 70\%$.
  - Terapkan Quality Gate (pipeline gagal jika coverage turun).
  - Setup CD otomatis ke server staging.
  - Evaluasi metrik keberhasilan rilis.

---

## 4. Metrik Keberhasilan

| Metrik                  | Baseline      | Target 3 Bulan |
| ----------------------- | ------------- | -------------- |
| Test Coverage           | 25%           | $\ge 70\%$     |
| Bug Production / Minggu | ~5            | $\le 1$        |
| Waktu Merge PR          | Tidak terukur | < 1 hari       |
| Broken Main / Bulan     | Sering        | 0              |
| Durasi Review PR        | Tidak teratur | < 4 jam        |
