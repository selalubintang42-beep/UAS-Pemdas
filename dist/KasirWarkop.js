"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.menuWarkop = void 0;
// Import node
const readline = __importStar(require("node:readline"));
// Membuat input terminal.
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
// Menyimpan daftar menu awal dalam array.
exports.menuWarkop = [
    { id: 1, nama: "kopi", harga: 8000, stok: 10, tersedia: true },
    { id: 2, nama: "teh", harga: 5000, stok: 10, tersedia: true },
    { id: 3, nama: "kopi susu", harga: 12000, stok: 10, tersedia: true },
    { id: 4, nama: "mie", harga: 10000, stok: 10, tersedia: true },
];
//menentukan ID untuk menu baru
let idBerikutnya = 5;
// Menyimpan status member.
const member = false;
// Fungsi menerima input dari pengguna.
function tanya(teks) {
    return new Promise((resolve) => {
        rl.question(teks, (jawaban) => {
            resolve(jawaban.trim());
        });
    });
}
// Fungsi menampilkan seluruh daftar menu.
function tampilkanDaftarMenu() {
    console.log("\n=== DAFTAR MENU WARKOP ===");
    // Menangani kondisi ketika data menu kosong.
    if (exports.menuWarkop.length === 0) {
        console.log("Belum ada data menu.");
        return;
    }
    let jumlahMenu = 0;
    let jumlahTersedia = 0;
    // Perulangan forEach untuk menampilkan daftar menu.
    exports.menuWarkop.forEach((menu, index) => {
        const nomorUrut = index + 1;
        console.log(`${nomorUrut}. ${menu.nama} - Rp${menu.harga} (ID: ${menu.id})`);
        jumlahMenu += 1;
    });
    // Perulangan for untuk menghitung menu yang tersedia.
    for (let i = 0; i < exports.menuWarkop.length; i++) {
        if (exports.menuWarkop[i]?.tersedia) {
            jumlahTersedia += 1;
        }
    }
    // Menampilkan jumlah seluruh menu.
    console.log("Jumlah jenis menu:", jumlahMenu);
    console.log("Jumlah menu tersedia:", jumlahTersedia);
}
// Fitur Create: Menambahkan menu baru.
async function tambahMenu() {
    console.log("\n=== TAMBAH MENU BARU ===");
    const nama = (await tanya("Masukkan nama menu: "))
        .toLowerCase()
        .trim();
    if (nama === "") {
        console.log("Nama menu tidak boleh kosong!");
        return;
    }
    if (cariMenu(nama) !== undefined) {
        console.log("Menu sudah terdaftar!");
        return;
    }
    const harga = Number(await tanya("Masukkan harga menu: "));
    if (!Number.isInteger(harga) || harga <= 0) {
        console.log("Harga tidak valid!");
        return;
    }
    const menuBaru = {
        id: idBerikutnya,
        nama: nama,
        harga: harga,
        stok: 10,
        tersedia: true
    };
    exports.menuWarkop.push(menuBaru);
    idBerikutnya++;
    console.log("Menu berhasil ditambahkan!");
    console.log("ID Menu:", menuBaru.id);
    console.log("Nama Menu:", menuBaru.nama);
    console.log("Harga Menu: Rp" + menuBaru.harga);
}
// Fungsi mencari menu berdasarkan nama.
function cariMenu(nama) {
    return exports.menuWarkop.find((menu) => menu.nama === nama.toLowerCase().trim());
}
// mencari menu bedasarkan ID
function cariId(id) {
    return exports.menuWarkop.find(menu => menu.id === id);
}
// Fungsi Read Detail: Menampilkan detail menu berdasarkan ID.
async function readDetailMenu() {
    console.log("\n=== DETAIL MENU ===");
    const inputId = await tanya("Masukkan ID menu: ");
    // Validasi ID menu.
    if (!validasiAngka(inputId) || !Number.isInteger(Number(inputId))) {
        console.log("ID menu tidak valid!");
        return;
    }
    const id = Number(inputId);
    // Mencari menu berdasarkan ID menggunakan .find().
    const menu = cariId(id);
    // Menangani ID yang tidak ditemukan.
    if (menu === undefined) {
        console.log("Menu dengan ID tersebut tidak ditemukan!");
        return;
    }
    // Menampilkan detail menu.
    console.log("\n=== DETAIL MENU ===");
    console.log("ID:", menu.id);
    console.log("Nama:", menu.nama);
    console.log("Harga: Rp" + menu.harga);
    console.log("Stok:", menu.stok);
    console.log("Tersedia:", menu.tersedia ? "Ya" : "Tidak");
}
// Mengubah nama, harga, dan stok menu berdasarkan ID.
async function ubahMenu() {
    tampilkanDaftarMenu();
    const id = Number(await tanya("Masukkan ID menu yang akan diubah: "));
    const menu = cariId(id);
    if (!Number.isInteger(id) || menu === undefined) {
        console.log("Menu tidak ditemukan.");
        return;
    }
    const namaBaru = (await tanya("Nama baru (kosongkan untuk tidak mengubah): ")).toLowerCase().trim();
    const hargaBaru = Number(await tanya("Harga baru (0 untuk tidak mengubah): "));
    if (namaBaru !== "") {
        menu.nama = namaBaru;
    }
    if (hargaBaru !== 0) {
        if (!Number.isInteger(hargaBaru) || hargaBaru <= 0) {
            console.log("Harga tidak valid.");
            return;
        }
        menu.harga = hargaBaru;
    }
    console.log("Data menu berhasil diubah.");
}
// Menghapus menu berdasarkan ID.
async function hapusMenu() {
    tampilkanDaftarMenu();
    const id = Number(await tanya("Masukkan ID menu yang akan dihapus: "));
    const indeks = exports.menuWarkop.findIndex(menu => menu.id === id);
    if (!Number.isInteger(id) || indeks === -1) {
        console.log("Menu tidak ditemukan.");
        return;
    }
    exports.menuWarkop.splice(indeks, 1);
    console.log("Menu berhasil dihapus.");
}
// Fitur Search berdasarkan kata kunci atau ID dan filter harga.
async function cariDataMenu() {
    console.log("\n=== PENCARIAN MENU ===");
    // Memasukkan kata kunci pencarian.
    const kataKunci = (await tanya("Masukkan nama atau ID menu: ")).toLowerCase().trim();
    // Memvalidasi kata kunci.
    if (kataKunci === "") {
        console.log("Pencarian tidak boleh kosong!");
        return;
    }
    // Memasukkan batas harga sebagai filter tambahan.
    const hargaMaksimal = Number(await tanya("Masukkan harga maksimal (0 untuk semua harga): "));
    // Memvalidasi input filter harga.
    if (!Number.isInteger(hargaMaksimal) || hargaMaksimal < 0) {
        console.log("Harga tidak valid!");
        return;
    }
    // Memfilter data berdasarkan nama atau ID dan harga.
    const hasilPencarian = exports.menuWarkop.filter((menu) => (menu.nama.toLowerCase().includes(kataKunci) ||
        String(menu.id) === kataKunci) &&
        (hargaMaksimal === 0 ||
            menu.harga <= hargaMaksimal));
    // Memeriksa apakah hasil pencarian kosong.
    if (hasilPencarian.length === 0) {
        console.log("Menu tidak ditemukan!");
        return;
    }
    // Menampilkan seluruh hasil pencarian.
    console.log("\n=== HASIL PENCARIAN ===");
    hasilPencarian.forEach((menu) => {
        console.log(`${menu.nama} - Rp${menu.harga} (ID: ${menu.id}, Tersedia: ${menu.tersedia ? "Ya" : "Tidak"})`);
    });
    // Menampilkan jumlah hasil pencarian.
    console.log("Jumlah hasil:", hasilPencarian.length);
}
// Fungsi memvalidasi nama pelanggan.
function validasiAngka(nama) {
    return nama.trim() !== "";
}
// Fungsi memvalidasi pilihan menu.
function validasiMenu(nama) {
    const menu = cariMenu(nama);
    return menu !== undefined && menu.tersedia;
}
// Fungsi memvalidasi jumlah pesanan.
function validasiJumlah(jumlah) {
    return jumlah % 1 === 0 &&
        jumlah > 0 &&
        jumlah <= 100;
}
// Fungsi menampilkan menu utama.
function tampilMenuUtama() {
    console.log("\n=== KASIR WARKOP ===");
    console.log("1. Pesan Menu");
    console.log("2. Lihat Daftar Menu (Read)");
    console.log("3. Tambah Menu (Create)");
    console.log("4. Ubah Menu (Update)");
    console.log("5. Hapus Menu (Delete)");
    console.log("6. Cari Menu (Search)");
    console.log("7. Read Detail Menu");
    console.log("0. Keluar");
    console.log("==================================");
}
// Fungsi transaksi kasir.
console.log("4. Ubah Menu (Update)");
console.log("5. Hapus Menu (Delete)");
console.log("6. Cari Menu (Search)");
console.log("7. Read Detail Menu");
console.log("0. Keluar");
console.log("==================================");
// Fungsi transaksi kasir.
async function transaksiKasir() {
    console.log("\n=== KASIR WARKOP ===");
    // Menampilkan menu.
    tampilkanDaftarMenu();
    // Input nama, menu, dan jumlah.
    const nama = await tanya("Nama: ");
    if (!validasiAngka(nama)) {
        console.log("Nama tidak boleh kosong!");
        return;
    }
    const menu = (await tanya("Pilih menu: ")).toLowerCase().trim();
    const jumlah = Number(await tanya("Jumlah: "));
    if (!validasiJumlah(jumlah)) {
        console.log("Jumlah tidak valid!");
        return;
    }
    // ========================================
    // BAGIAN TUGAS: IF PADA ALUR PEMILIHAN MENU
    // ========================================
    // IF MENU 1: Memeriksa input menu kosong.
    if (menu === "") {
        console.log("Menu tidak boleh kosong!");
        return;
    }
    // IF MENU 2: Memeriksa ketersediaan menu.
    // Kondisi majemuk dan nested tingkat 1.
    if (menu === "kopi" ||
        menu === "teh" ||
        menu === "kopi susu" ||
        menu === "mie") {
        // IF MENU 3: Memeriksa kelompok menu kopi.
        // Nested tingkat 2.
        if (menu === "kopi" || menu === "kopi susu") {
            // IF MENU 4: Menentukan pilihan kopi.
            // Nested tingkat 3.
            if (menu === "kopi") {
                console.log("Menu kopi dipilih.");
            }
            else {
                console.log("Menu kopi susu dipilih.");
            }
        }
        else if (menu === "teh") {
            console.log("Menu teh dipilih.");
        }
        else {
            console.log("Menu mie dipilih.");
        }
    }
    else {
        console.log("Menu tidak tersedia!");
        return;
    }
    // ========================================
    // AKHIR BAGIAN TUGAS IF PEMILIHAN MENU
    // ========================================
    // IF 2: Validasi jumlah.
    if (jumlah <= 0 || jumlah > 100) {
        console.log("Jumlah tidak valid!");
        return;
    }
    else if (jumlah > 0 && jumlah <= 100) {
        console.log("Jumlah valid.");
    }
    else {
        console.log("Input salah.");
        return;
    }
    // Mengambil data menu berdasarkan nama.
    const dataMenu = cariMenu(menu);
    // Memeriksa apakah menu ditemukan.
    if (dataMenu === undefined) {
        console.log("Harga tidak ditemukan.");
        return;
    }
    // Mengambil harga menu.
    const harga = dataMenu.harga;
    // Fungsi menghitung subtotal harga pesanan.
    function hitungSubtotal(harga, jumlah) {
        return harga * jumlah;
    }
    // IF 3: Menentukan kategori pesanan.
    let kategori;
    if (hitungSubtotal(harga, jumlah) >= 100000) {
        kategori = "Besar";
    }
    else if (hitungSubtotal(harga, jumlah) >= 50000) {
        kategori = "Sedang";
    }
    else if (hitungSubtotal(harga, jumlah) > 0) {
        kategori = "Kecil";
    }
    else {
        kategori = "Kosong";
    }
    // IF 4: Menentukan diskon.
    let diskon;
    if (hitungSubtotal(harga, jumlah) >= 100000 && member) {
        diskon = 15;
    }
    else if (hitungSubtotal(harga, jumlah) >= 100000) {
        diskon = 10;
    }
    else if (hitungSubtotal(harga, jumlah) >= 50000 && member) {
        diskon = 10;
    }
    else if (hitungSubtotal(harga, jumlah) >= 50000) {
        diskon = 5;
    }
    else {
        diskon = 0;
    }
    // SWITCH 1: Menentukan jenis menu.
    let jenis;
    switch (menu) {
        case "kopi":
        case "kopi susu":
            jenis = "Minuman kopi";
            break;
        case "teh":
            jenis = "Minuman teh";
            break;
        case "mie":
            jenis = "Makanan";
            break;
        default:
            jenis = "Lainnya";
            break;
    }
    // SWITCH 2: Menentukan pesan diskon.
    let pesan;
    switch (diskon) {
        case 10:
            pesan = "Diskon 10%";
            break;
        case 5:
            pesan = "Diskon 5%";
            break;
        case 15:
            pesan = "Diskon 15%";
            break;
        default:
            pesan = "Tanpa diskon";
            break;
    }
    // Menghitung diskon menggunakan compound assignment.
    let potongan = hitungSubtotal(harga, jumlah);
    potongan *= diskon;
    potongan /= 100;
    // Menghitung total pembayaran setelah diskon.
    let total = hitungSubtotal(harga, jumlah);
    total -= potongan;
    // Menghitung harga satuan setelah diskon.
    const hargaSetelahDiskon = total / jumlah;
    // Nested IF dua tingkat.
    if (diskon > 0) {
        if (diskon >= 10) {
            console.log("Diskon besar!");
        }
        else {
            console.log("Diskon reguler.");
        }
    }
    else {
        console.log("Tidak mendapat diskon.");
    }
    // Menampilkan struk.
    console.log("\n=== STRUK WARKOP ===");
    console.log("Nama:", nama);
    console.log("Menu:", menu, "-", jenis);
    console.log("Jumlah:", jumlah);
    console.log("Kategori:", kategori);
    console.log("Subtotal: Rp" + hitungSubtotal(harga, jumlah));
    console.log("Diskon:", pesan);
    console.log("Total: Rp" + total);
    console.log("Harga satuan setelah diskon: Rp" + hargaSetelahDiskon);
    // Input pembayaran.
    const bayar = Number(await tanya("Uang bayar: "));
    // Memeriksa pembayaran dan kembalian.
    if (bayar >= hitungSubtotal(harga, jumlah) - potongan) {
        let kembali = bayar;
        kembali -= hitungSubtotal(harga, jumlah) - potongan;
        // Nested SWITCH untuk menentukan kategori kembalian.
        if (kembali >= 0) {
            switch (true) {
                case kembali >= 100000:
                    console.log("Kembalian sangat besar.");
                    break;
                case kembali >= 50000:
                    console.log("Kembalian besar.");
                    break;
                case kembali > 0:
                    console.log("Kembalian reguler.");
                    break;
                default:
                    console.log("Transaksi berhasil.");
                    break;
            }
        }
        else {
            console.log("Transaksi berhasil.");
        }
        console.log("Kembalian: Rp" + kembali);
    }
    else if (bayar >= 0 && bayar < total) {
        console.log("Uang kurang: Rp" + (total - bayar));
    }
    else {
        console.log("Pembayaran tidak valid.");
    }
}
// Fungsi utama untuk menjalankan perulangan menu.
async function main() {
    let berjalan = true;
    // Mengulang menu sampai pengguna memilih keluar.
    while (berjalan) {
        tampilMenuUtama();
        const pilihan = await tanya("Pilih menu utama: ");
        // Menentukan pilihan menggunakan SWITCH.
        switch (pilihan) {
            case "1":
                await transaksiKasir();
                break;
            case "2":
                tampilkanDaftarMenu();
                break;
            case "3":
                await tambahMenu();
                break;
            case "4":
                await ubahMenu();
                break;
            case "5":
                await hapusMenu();
                break;
            case "6":
                await cariDataMenu();
                break;
            case "6":
                await cariDataMenu();
                break;
            case "7":
                await readDetailMenu();
                break;
            case "0":
                console.log("Terima kasih!");
                berjalan = false;
                rl.close();
                break;
            default:
                console.log("Pilihan tidak valid!");
                break;
        }
    }
    // Menutup terminal setelah pengguna memilih keluar.
    rl.close();
}
// Menjalankan program.
main();
//# sourceMappingURL=KasirWarkop.js.map