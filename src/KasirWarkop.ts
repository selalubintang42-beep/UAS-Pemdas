
// Import node
import * as readline from "node:readline";

// Membuat input terminal.
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Menentukan struktur data menu warkop.
export interface MenuWarkop {
    id: number;
    nama: string;
    harga: number;
    stok: number;
    tersedia: boolean;
}

// Menyimpan daftar menu awal dalam array.
const menuWarkop: MenuWarkop[] = [
    { id: 1, nama: "kopi", harga: 8000, stok: 10, tersedia: true },
    { id: 2, nama: "teh", harga: 5000, stok: 10, tersedia: true },
    { id: 3, nama: "kopi susu", harga: 12000, stok: 10, tersedia: true },
    { id: 4, nama: "mie", harga: 10000, stok: 10, tersedia: true },
];
//menentukan ID untuk menu baru
let idBerikutnya: number = 5;

// Menyimpan status member.
const member: boolean = false;

// Fungsi menerima input dari pengguna.
function tanya(teks: string): Promise<string> {
    return new Promise<string>((resolve) => {
        rl.question(teks, (jawaban) => {
            resolve(jawaban.trim());
        });
    });
}

// Fungsi menampilkan seluruh daftar menu.
function tampilkanDaftarMenu(): void {
    console.log("\n=== DAFTAR MENU WARKOP ===");

    let jumlahMenu: number = 0;

    // Menampilkan data dan menghitung jumlah menu.
    menuWarkop.forEach((menu, index) => {
        const nomorUrut: number = index + 1;

        console.log(
            `${nomorUrut}. ${menu.nama} - Rp${menu.harga} (ID: ${menu.id})`
        );

        jumlahMenu += 1;
    });

    // Menampilkan jumlah seluruh jenis menu.
    console.log("Jumlah jenis menu:", jumlahMenu);
}

// Fitur Create: Menambahkan menu baru.
async function tambahMenu(): Promise<void> {
    console.log("\n=== TAMBAH MENU BARU ===");

    const nama: string = (await tanya("Masukkan nama menu: "))
        .toLowerCase()
        .trim();

    // Validasi nama menu kosong.
    if (!validasiDataKosong(nama)) {
        console.log("Nama menu tidak boleh kosong!");
        return;
    }

    if (cariMenu(nama) !== undefined) {
        console.log("Menu sudah terdaftar!");
        return;
    }

    // Validasi harga menu.
    const inputHarga: string = await tanya("Masukkan harga menu: ");

    if (!validasiHarga(inputHarga)) {
        console.log("Harga tidak valid!");
        return;
    }

    const harga: number = Number(inputHarga);

    // Validasi stok menu.
    const inputStok: string = await tanya("Masukkan stok menu: ");

    if (!validasiStok(inputStok)) {
        console.log("Stok tidak valid!");
        return;
    }

    const stok: number = Number(inputStok);

    // Membuat data menu baru.
    const menuBaru: MenuWarkop = {
        id: idBerikutnya,
        nama: nama,
        harga: harga,
        stok: stok,
        tersedia: stok > 0
    };

    menuWarkop.push(menuBaru);
    idBerikutnya++;

    console.log("Menu berhasil ditambahkan!");
    console.log("ID Menu:", menuBaru.id);
    console.log("Nama Menu:", menuBaru.nama);
    console.log("Harga Menu: Rp" + menuBaru.harga);
    console.log("Stok Menu:", menuBaru.stok);
}


// Fungsi mencari menu berdasarkan nama.
function cariMenu(nama: string): MenuWarkop | undefined {
    return menuWarkop.find(
        (menu) => menu.nama === nama.toLowerCase().trim()
    );
}
// mencari menu bedasarkan ID
function cariId(id: number): MenuWarkop | undefined {
    return menuWarkop.find(menu => menu.id === id);
}


// Fungsi Read Detail: Menampilkan detail menu berdasarkan ID.
async function readDetailMenu(): Promise<void> {
    console.log("\n=== DETAIL MENU ===");

    const inputId: string = await tanya("Masukkan ID menu: ");

    // Validasi ID menu.
    if (!validasiAngka(inputId) || !Number.isInteger(Number(inputId))) {
        console.log("ID menu tidak valid!");
        return;
    }

    const id: number = Number(inputId);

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
async function ubahMenu(): Promise<void> {
    tampilkanDaftarMenu();

    const inputId: string = await tanya("Masukkan ID menu yang akan diubah: ");

    // Validasi ID menu.
    // Validasi ID menu.
    if (
    !validasiAngka(inputId) ||
    !Number.isInteger(Number(inputId)) ||
    Number(inputId) <= 0
    ) {
    console.log("ID menu tidak valid!");
    return;
    }

    const id: number = Number(inputId);
    const menu = cariId(id);

    if (menu === undefined) {
        console.log("Menu tidak ditemukan.");
        return;
    }

    // Input perubahan data.
    const namaBaru: string = (await tanya("Nama baru (kosongkan untuk tidak mengubah): "))
        .toLowerCase()
        .trim();

    const inputHarga: string = await tanya("Harga baru (kosongkan untuk tidak mengubah): ");
    const inputStok: string = await tanya("Stok baru (kosongkan untuk tidak mengubah): ");

    // Validasi nama baru.
   // Validasi nama baru.
if (namaBaru !== "") {
    const menuNama = cariMenu(namaBaru);

    if (menuNama !== undefined && menuNama.id !== menu.id) {
        console.log("Nama menu sudah digunakan!");
        return;
    }
}

    // Validasi harga baru.
    if (inputHarga !== "" && !validasiHarga(inputHarga)) {
        console.log("Harga tidak valid!");
        return;
    }

    // Validasi stok baru.
    if (inputStok !== "" && !validasiStok(inputStok)) {
        console.log("Stok tidak valid!");
        return;

    }

    // Menyimpan perubahan data.
    if (namaBaru !== "") {
        menu.nama = namaBaru;
    }

    if (inputHarga !== "") {
        menu.harga = Number(inputHarga);
    }

    if (inputStok !== "") {
        menu.stok = Number(inputStok);
        menu.tersedia = menu.stok > 0;
    }

    console.log("Data menu berhasil diubah.");
}


// Menghapus menu berdasarkan ID..
async function hapusMenu(): Promise<void> {
    tampilkanDaftarMenu();

    const id: number = Number(await tanya("Masukkan ID menu yang akan dihapus: "));
    const indeks = menuWarkop.findIndex(menu => menu.id === id);

<<<<<<< HEAD
    // Validasi ID menu.
    if (
        !validasiAngka(inputId) ||
        !Number.isInteger(Number(inputId)) ||
        Number(inputId) <= 0
    ) {
        console.log("ID menu tidak valid!");
        return;
    }

    // Mengubah input menjadi angka.
    const id: number = Number(inputId);

    // Mencari menu berdasarkan ID.
    const menuDihapus = cariId(id);

    // Memeriksa apakah ID ditemukan.
    if (menuDihapus === undefined) {
        console.log("Menu tidak ditemukan!");
        return;
    }

    // Mencari posisi menu di dalam array.
    const indeks: number = menuWarkop.findIndex(
        menu => menu.id === id
    );

    // Memastikan posisi menu ditemukan.
if (indeks === -1) {
    console.log("Menu tidak ditemukan!");
    return;
}


// Meminta konfirmasi sebelum menghapus menu.
const konfirmasi: string = (
    await tanya(
        "Yakin ingin menghapus menu " +
        menuDihapus.nama + "? (Y/N): "
    )
).toUpperCase();

// Memvalidasi input konfirmasi.
if (konfirmasi !== "Y" && konfirmasi !== "N") {
    console.log("Konfirmasi tidak valid! Masukkan Y atau N.");
    return;
}

// Mengubah keputusan pengguna menjadi boolean.
const keputusanHapus: boolean = konfirmasi === "Y";

// Menampilkan nilai boolean.
console.log("Keputusan penghapusan:", keputusanHapus);

// Memeriksa keputusan penghapusan.
if (keputusanHapus) {
    menuWarkop.splice(indeks, 1);
    console.log("Menu", menuDihapus.nama, "berhasil dihapus!");
} else {
    console.log("Penghapusan menu dibatalkan.");
}

}


// Menampilkan hasil pencarian menu berdasarkan nama atau ID.
async function cariDataMenu(): Promise<void> {
    const nama: string = (await tanya("Masukkan nama atau ID menu: ")).trim();

    if (nama === "") {
        console.log("Pencarian tidak boleh kosong!");
        return;
    }

    const menuNama = cariMenu(nama);
    const menuId = cariId(Number(nama));
    const menu = menuNama ?? menuId;

    if (menu === undefined) {
=======
    if (!Number.isInteger(id) || indeks === -1) {
>>>>>>> b0c84c05dff4d400ed57db7a63cd0bada125de4c
        console.log("Menu tidak ditemukan.");
        return;
    }

    menuWarkop.splice(indeks, 1);
    console.log("Menu berhasil dihapus.");
}



// Menampilkan hasil pencarian menu berdasarkan nama, kategori, atau status.
async function cariDataMenu(): Promise<void> {
    console.log("\n=== PENCARIAN MENU ===");
    console.log("1. Cari berdasarkan nama");
    console.log("2. Filter berdasarkan kategori");
    console.log("3. Filter berdasarkan status");

    const pilihan: string = await tanya("Pilih jenis pencarian: ");

    let hasilPencarian: MenuWarkop[] = [];

    // Filter berdasarkan nama menu.
    if (pilihan === "1") {
        const keyword: string = (await tanya("Masukkan nama menu: "))
            .toLowerCase()
            .trim();

        if (keyword === "") {
            console.log("Kata kunci tidak boleh kosong!");
            return;
        }

        hasilPencarian = menuWarkop.filter(menu =>
            menu.nama.toLowerCase().includes(keyword)
        );

    // Filter berdasarkan kategori menu.
    } else if (pilihan === "2") {
        console.log("Kategori: Minuman kopi, Minuman teh, Makanan, Lainnya");

        const kategori: string = (await tanya("Masukkan kategori: "))
            .toLowerCase()
            .trim();

        if (kategori === "") {
            console.log("Kategori tidak boleh kosong!");
            return;
        }

        hasilPencarian = menuWarkop.filter(menu => {
            let jenis: string;

            if (menu.nama === "kopi" || menu.nama === "kopi susu") {
                jenis = "minuman kopi";
            } else if (menu.nama === "teh") {
                jenis = "minuman teh";
            } else if (menu.nama === "mie") {
                jenis = "makanan";
            } else {
                jenis = "lainnya";
            }

            return jenis === kategori;
        });

    // Filter berdasarkan status ketersediaan.
    } else if (pilihan === "3") {
        const status: string = (await tanya("Masukkan status (tersedia/tidak tersedia): "))
            .toLowerCase()
            .trim();

        if (status !== "tersedia" && status !== "tidak tersedia") {
            console.log("Status tidak valid!");
            return;
        }

        hasilPencarian = menuWarkop.filter(menu =>
            menu.tersedia === (status === "tersedia")
        );

    } else {
        console.log("Pilihan tidak valid!");
        return;
    }

    // Memeriksa hasil pencarian.
    if (hasilPencarian.length === 0) {
        console.log("Menu tidak ditemukan!");
        return;
    }

    // Menampilkan hasil pencarian.
    console.log("\n=== HASIL PENCARIAN ===");

    hasilPencarian.forEach((menu, index) => {
        console.log(`${index + 1}. Nama: ${menu.nama}`);
        console.log(`   ID: ${menu.id}`);
        console.log(`   Harga: Rp${menu.harga}`);
        console.log(`   Stok: ${menu.stok}`);
        console.log(`   Tersedia: ${menu.tersedia ? "Ya" : "Tidak"}`);
    });

    console.log("Jumlah hasil ditemukan:", hasilPencarian.length);
}



// Fungsi memvalidasi nama pelanggan.
function validasiNama(nama: string): boolean {
    return nama.trim() !== "";
}

// Fungsi memvalidasi pilihan menu.
function validasiMenu(nama: string): boolean {
    const menu = cariMenu(nama);
    return menu !== undefined && menu.tersedia;
}

// Fungsi memvalidasi jumlah pesanan.
function validasiJumlah(jumlah: number): boolean {
    return jumlah % 1 === 0 &&
           jumlah > 0 &&
           jumlah <= 100;
}


// Fungsi memvalidasi input angka.
function validasiAngka(input: string): boolean {
    return input.trim() !== "" &&
           Number.isFinite(Number(input));
}

// Fungsi memvalidasi harga menu.
function validasiHarga(input: string): boolean {
    const harga = Number(input);

    return validasiAngka(input) &&
           Number.isInteger(harga) &&
           harga > 0;
}

// Fungsi memvalidasi stok menu.
function validasiStok(input: string): boolean {
    const stok = Number(input);

    return validasiAngka(input) &&
           Number.isInteger(stok) &&
           stok >= 0;
}

// Fungsi memvalidasi data kosong.
function validasiDataKosong(input: string): boolean {
    return input.trim() !== "";
}

// Fungsi menampilkan menu utama.
function tampilMenuUtama(): void {
    console.log("\n=== KASIR WARKOP ===");
    console.log("1. Pesan Menu");
    console.log("2. Lihat Daftar Menu");
    console.log("3. Tambah Menu");
    console.log("4. Ubah Menu");
    console.log("5. Hapus Menu");
    console.log("6. Cari Menu");
    console.log("7. Read Detail Menu");
    console.log("0. Keluar");
    console.log("==================================");
}

// Fungsi transaksi kasir.
async function transaksiKasir(): Promise<void> {
    console.log("\n=== KASIR WARKOP ===");

    // Menampilkan menu.
    tampilkanDaftarMenu();

    // Input nama, menu, dan jumlah.
    const nama: string = await tanya("Nama: ");
        if (!validasiNama(nama)) {
        console.log("Nama tidak boleh kosong!");
        return;
    }
    
// Memasukkan nama menu.
const menu: string = (
    await tanya("Pilih menu: ")
).toLowerCase().trim();

// IF MENU 1: Memeriksa input menu kosong.
if (menu === "") {
    console.log("Menu tidak boleh kosong!");
    return;
}

// Mencari data menu berdasarkan nama.
const dataMenu = cariMenu(menu);

// IF MENU 2: Memeriksa ketersediaan menu.
if (dataMenu !== undefined && dataMenu.tersedia) {

    // IF MENU 3: Menentukan kelompok menu kopi.
    if (menu === "kopi" || menu === "kopi susu") {

        // IF MENU 4: Menentukan jenis kopi.
        if (menu === "kopi") {
            console.log("Menu kopi dipilih.");
        } else {
            console.log("Menu kopi susu dipilih.");
        }

    } else if (menu === "teh") {
        console.log("Menu teh dipilih.");

    } else if (menu === "mie") {
        console.log("Menu mie dipilih.");

    } else {
        console.log("Menu " + menu + " dipilih.");
    }

} else {
    console.log("Menu tidak tersedia!");
    return;
}

// Memasukkan jumlah pesanan setelah menu valid.
const jumlah: number = Number(await tanya("Jumlah: "));

// Memvalidasi jumlah pesanan.
if (!validasiJumlah(jumlah)) {
    console.log("Jumlah tidak valid!");
    return;
}

// Memeriksa kecukupan stok menu.
if (dataMenu.stok < jumlah) {
    console.log("Stok menu tidak mencukupi!");
    console.log("Stok tersedia:", dataMenu.stok);
    return;
    }

    console.log("Jumlah valid.");
    //Mengambil harga menu
    const harga= dataMenu.harga;
    // Menghitung subtotal.
    const subtotal: number = harga * jumlah;

    // IF 3: Menentukan kategori pesanan.
    let kategori: string;

    if (subtotal >= 100000) {
        kategori = "Besar";
    } else if (subtotal >= 50000) {
        kategori = "Sedang";
    } else if (subtotal > 0) {
        kategori = "Kecil";
    } else {
        kategori = "Kosong";
    }

    // IF 4: Menentukan diskon.
    let diskon: number;

    if (subtotal >= 100000 && member) {
        diskon = 15;
    } else if (subtotal >= 100000) {
        diskon = 10;
    } else if (subtotal >= 50000 && member) {
        diskon = 10;
    } else if (subtotal >= 50000) {
        diskon = 5;
    } else {
        diskon = 0;
    }

    // SWITCH 1: Menentukan jenis menu.
    let jenis: string;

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
    let pesan: string;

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
    let potongan: number = subtotal;
    potongan *= diskon;
    potongan /= 100;

    // Menghitung total pembayaran setelah diskon.
    let total: number = subtotal;
    total -= potongan;

    // Menghitung harga satuan setelah diskon.
    const hargaSetelahDiskon: number = total / jumlah;

    // Nested IF dua tingkat.
    if (diskon > 0) {
        if (diskon >= 10) {
            console.log("Diskon besar!");
        } else {
            console.log("Diskon reguler.");
        }
    } else {
        console.log("Tidak mendapat diskon.");
    }

    // Menampilkan struk.
    console.log("\n=== STRUK WARKOP ===");
    console.log("Nama:", nama);
    console.log("Menu:", menu, "-", jenis);
    console.log("Jumlah:", jumlah);
    console.log("Kategori:", kategori);
    console.log("Subtotal: Rp" + subtotal);
    console.log("Diskon:", pesan);
    console.log("Total: Rp" + total);
    console.log("Harga satuan setelah diskon: Rp" + hargaSetelahDiskon);

    // Input pembayaran.
    const bayar: number = Number(await tanya("Uang bayar: "));

    // Memeriksa pembayaran dan kembalian.
    if (bayar >= total) {
        let kembali: number = bayar;
        kembali -= total;

        // Nested SWITCH.
        if (kembali >= 50000) {
            switch (true) {
                case kembali >= 100000:
                    console.log("Kembalian sangat besar.");
                    break;
                case kembali >= 50000:
                    console.log("Kembalian besar.");
                    break;
                default:
                    console.log("Transaksi berhasil.");
                    break;
            }
        } else {
            console.log("Transaksi berhasil.");
        }

        console.log("Kembalian: Rp" + kembali);

    } else if (bayar >= 0 && bayar < total) {
        console.log("Uang kurang: Rp" + (total - bayar));

    } else {
        console.log("Pembayaran tidak valid.");
    }
}

// Fungsi utama untuk menjalankan perulangan menu.
async function main(): Promise<void> {
    let berjalan: boolean = true;

    // Mengulang menu sampai pengguna memilih keluar.
    while (berjalan) {
        tampilMenuUtama();

        const pilihan: string = await tanya("Pilih menu utama: ");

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
    }

    

// Menjalankan program.
 
main();
