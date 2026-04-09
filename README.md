Ini adalah dokumentasi lengkap dan profesional untuk proyek **Crowdfunding Solana** kamu. Kamu bisa menyalin ini langsung ke dalam file `README.md` di GitHub. 

Dokumentasi ini dirancang untuk menunjukkan bahwa proyek ini memiliki arsitektur yang solid, aman, dan teruji—poin plus besar di mata rekruiter atau interviewer.

---

# 🚀 Solana Crowdfunding PDA Program

Sebuah aplikasi penggalangan dana terdesentralisasi yang dibangun di atas blockchain **Solana** menggunakan **Anchor Framework**. Program ini menggunakan **PDA (Program Derived Addresses)** sebagai brankas (*vault*) yang aman untuk menyimpan dana kampanye.

## 📌 Fitur Utama
* **Create Campaign:** Inisialisasi kampanye dengan target dana dan batas waktu (*deadline*).
* **Secure Vault (PDA):** Dana disimpan dalam brankas program, bukan di dompet pribadi.
* **Automatic Contribution Tracking:** Mencatat setiap kontribusi warga secara transparan.
* **Conditional Withdraw:** Kreator hanya bisa menarik dana jika target tercapai sebelum deadline.
* **Contributor Refund:** Warga bisa menarik kembali uang mereka jika kampanye gagal (target tidak tercapai saat deadline).

---

## 🛠 Arsitektur Program

Program ini dibagi menjadi 5 fase pengembangan utama:

| Fase | Deskripsi | Komponen Utama |
| :--- | :--- | :--- |
| **1. State** | Definisi struktur data Akun | `Campaign`, `ContributorRecord` |
| **2. Context** | Validasi keamanan & Constraint | `#[account(seeds, bump, mut)]` |
| **3. Logic** | Fungsi Instruksi Utama | `create_campaign`, `contribute` |
| **4. Withdraw** | Penarikan dana (Sukses) | `CpiContext::new_with_signer` |
| **5. Refund** | Pengembalian dana (Gagal) | `PDA Signing` & `Clock Logic` |



---

## 💻 Spesifikasi Teknis

### Struktur Akun (State)
* **Campaign:** Menyimpan metadata (admin, target, deadline, total terkumpul, status withdraw).
* **ContributorRecord:** Menyimpan jumlah saldo yang disumbangkan oleh setiap *PublicKey* unik.

### Keamanan (Security)
* **PDA Signing:** Menggunakan `seeds` dan `bump` untuk otorisasi transaksi tanpa *private key* eksternal.
* **Clock Checks:** Memvalidasi `unix_timestamp` dari sysvar Clock untuk aturan deadline.
* **Input Validation:** Memastikan target dana dan nominal donasi selalu valid.

---

## 🚀 Cara Menjalankan

### Persyaratan
* Rust & Cargo terbaru
* Solana CLI
* Anchor Framework

### Instalasi & Test
1.  **Clone repositori:**
    ```bash
    git clone https://github.com/username/solana-crowdfunding.git
    cd solana-crowdfunding
    ```
2.  **Build program:**
    ```bash
    anchor build
    ```
3.  **Jalankan pengujian (Typescript):**
    ```bash
    anchor test
    ```

---

## 🧪 Skenario Pengujian (Test Cases)
Dokumentasi ini mencakup pengujian otomatis di `tests/crowdfunding.ts`:
1.  **Create Campaign:** Berhasil membuat akun kampanye dan vault.
2.  **Contribute:** Berhasil mengirim SOL ke vault dan mencatat data donatur.
3.  **Withdraw:** (Sukses) Dana dikirim ke kreator saat target tercapai.
4.  **Refund:** (Gagal) Dana berhasil ditarik kembali oleh donatur setelah deadline lewat.



---

## 📜 Lisensi
Proyek ini dilisensikan di bawah MIT License.

---

### 💡 Catatan Live Coding (Internal)
> **Pesan untuk kamu:** Jika interviewer melihat GitHub ini, mereka akan melihat pola pikir sistematis. Jelaskan analogi **"Map Coklat"** jika mereka bertanya tentang bagian `signer_seeds` di `lib.rs`!

**Good luck interview-nya! Hajar!** 🚀🔥
