// sync = kode jalan beruntun, satu selesai baru lanjut ke berikutnya //
// kegunaanya kalau langkah berikutnya bergantung sama hasil langkah sebelumnya, atau tugasnya cepet banget. //

// contoh = menghitung total jumlah belanja
// langkah 2 membutuhukan hasil langkah 1, jadi kita harus membuat secara berurutan
const harga = 1000;                 // langkah 1: tentuinn harga
const jumlah = 3;                   // langkah 2: tentuin jumlah
const total = harga * jumlah;       // langkah 3: hitung (butuh harga & jumlah)
console.log(total);                 // langkah 4: tampilin hasil

// async = suatu tugas lama yang (dititipin)dulu, biar js lanjut ngerjain hal lain, nanti bisa dipanggil balik lagi kalo udah selesai.
// kegunaanya = buat semua hal yg butuh waktu tunggu dan ngga boleh bikin halaman macet: 
// - ambil data dari server/api (cuaca, daftar film, postingan)
// - kirim form ke server (login, daftar)
// - timer dan jeda waktu (setTimrout,notifikasi yang ilang sendiri)
// - upload atau dowload file

// contoh: tampilan loading sambil nunggu data
console.log("Loading...");                  // user bisa langsung melihat

setTimeout(function() {
    console.log("Data muncul");             // akan muncul 2 detik kemudian
}, 2000);

console.log("Halaman tetap bisa dipakai");  // ngga ketahuan nunggu
// di web asli ini yang bisa bikin kita ngescroll atau ngeklik sementara data masih lagi diambil di belakang layar

// setTimeout = buat jalanin kode setelah ada jeda waktu tertentu. contohnya: pesan"done"yang bakalan sendiri setelah beberapa detik, popup yang muncul setelah beberapa detik,atau simulasi nunggu data waktu latihan.
console.log("1, Mulai");            // bakalan jalan langsung
// setTimeout itu butuh 2 hal penting: 1. fungsi yang mau dijalankan, 2. waktu tunggu dalam milidetik
setTimeout(function () {
    // fungsi ini bakalan di titipin dulu, jadi dia kaga bakalan langsung jalan
    // baru bakalan jalan setelah 2 detik
    console.log("2. ini jalan setelah 2 detik");
}, 2000);       // waktu tunggu nya itu 2000 ms = 2 detik

// callback = buat ngasih tau js kalau tugas ini udah selesai tolong jalanin fungsi ini.
// tanpa callback kamu ngga bakal punya cara buat ngolah hasil dari yugas async, karena hasilnya bakalan belum ada pas baris berikutnya jalan.
// callback itu parameter yang isinya fungsi
// fungsi yang bakalan di panggil kalau datanya udah siap
function ambildata(callback) {
    console.log("sedang mengambil data...");        // auto langsung tampil

    setTimeout(function () {
        // kita anggap ini adalah data dari server, datanya cuma butuh 2 detik baut dateng
        const data = { nama: "Wowo", umur: 40};
        // kalau data udah siap. panggil gunain callback dan kirim datanya
        callback(data);
    }, 2000);
}
// manggil fungsi ambildata sambil ngasih fungsi sebagai callback
// "hasil" itu isinya data yang dikirim dari callback(data) di atas
ambildata(function (hasil) {
    console.log("data diterima:", hasil);       // akan jalan setelah 2 detik
});

// latihan 1 (setTimeout "halo" 3 detik)
// latihan 2 (masakmie tapi pakai callback)

// latihan 1
setTimeout(function () {
    console.log("halo");
}, 3000);

// latihan 2
function ambildata(callback) {
    console.log("data sedang di ambil");
    setTimeout(function () {
        const data = "masak mie soto";
        callback(data);
    }, 3000);
}
ambildata(function (hasil) {
    console.log("hasilnya:", hasil);
})

// callback hell = callback akan aman jika cuma satu tugas. namum masalah akan muncul kalau ada beberapa tugas async yang harus berurutan, dan tiap tugas butuh hasil dari tugas sebelumnya.
// pakai analogi bikin mie dari 0
// tiap fungs ini async: butuh waktu, hasilnya dikirim lewat callback
function rebusAir(callback) {
    setTimeout(function () {
        console.log("1. air mendidih");
        callback();     // kabarin kalo udah selesai
    }, 1000);
}
function masukMie(callback) {
    setTimeout(function () {
        console.log("2. mie dimasukin");
        callback();
    }, 1000);
}
function tambahBumbu(callback) {
    setTimeout(function () {
        console.log("3. bumbu dimasukan");
        callback();
    }, 1000);
}
// biar urut, kita harus nyarang(nested) callback di dalam callback
rebusAir(function () {
    masukMie(function () {
        tambahBumbu(function () {
            console.log("4. mie siap untuk dimakan!");
        })
    })
})
// ini yang dinamakan callbackhell (atau biasa disebut "pyramid of doom"). misal ada 10 tugas, kodenya bakalan jadi piramida yang susah di baca, susah di-debug, dan susah ditambahin error handling.makanya diciptakanlah promis buat ngeberesin masalah  ini
// promise = adalah objek yang mewakili hasil dari tugas async yang belum selesai sekarang, tapi dijanjiin bakal ada nanti.
// analogi = kamu pesan di kafe terus di kasih struk antrean. nah strul itu bukan kopinya, tapi bakalan jadi janji bahwa si kopi bakal jadi. nah janji itu punya 3 kemungkinan status:
// 1. pending = lagi diproses, belum ada hasil
// 2. fulfilled = berhasil, hasilnya ada
// 3. rejected = gagal, ada tapi error
// nah sekarang cara bikin si promise
// new promise nerima 1 fungsi yang punya 2 parameter:
// resolve = dipanggil kalo BERHASIL
// reject = dipanggil kalo GAGAL
const janji = new Promise(function (resolve, reject) {
    console.log("sedang di proses...");
    setTimeout(function () {
        const berhasil = true;      // bisa diganti menjadi false
        if (berhasil) {
            resolve("mie siap dimakan!"); // janji ditepati.
        } else {
            reject("kompor rusak, jadi gagal masak");   // janji gagal di tepati
        }
    }, 2000);
});
// cara ngambil hasilnya:
janji
    .then(function (hasil) {
        // jalan kalau si resolve di panggil
        console.log("sukses:", hasil);
    })
    .catch(function (error) {
        // jalan kalau si reject di panggil
        console.log("yah gagal:", error);
    });
// pakai promise buat nyelesaiin callback hell
// tadi kan kita udah buat kode mie versi piramida, nah sekarang kita buat versi promise

// sekarang tiap fungsi ngembaliin promise, bukan malah nerima callback
function rebusAir() {
    return new Promise(function (resolve) {
        setTimeout(function () {
            console.log("1. Air mendidih");
            resolve();      // bakalan ngabarin kalo udah selesai
        }, 1000);
    });
}

function masukMie() {
    return new Promise(function (resolve) {
        setTimeout(function () {
            console.log("2. mie dimasukin");
            resolve();
        }, 1000);
    });
}

function tambahBumbu() {
    return new Promise(function (resolve) {
        setTimeout(function () {
            console.log("3. bumbu ditambah");
            resolve();
        }, 1000);
    });
}

// kita rantai pakai then, biar lurus ke bawah, biar kaga menjorok ke dalem lagi
rebusAir()
.then(masukMie)             // setelah rebus air selesai, makan akan langsung jalanin masuk mie
.then(tambahBumbu)          // setelah masuk mie selesai, maka pasti akan langsung jalanin tambah bumbu
.then(function () {
    console.log("4. mie sudah siap untuk di santap!");
})
.catch(function (error){
    console.log("ada yang error nih:", error);      // kita pakai 1 catch buat nangkep semua error 
})

// latihan 1: bikin prommise (cekumur) kalau umur >= 17 panggil resolve(" boleh bikin ktp"), kalau kurang panggil reject("belum cukup umur"). abis itu panggil pakai .then dan .catch, coba dengan umur 20 dan 15
// latihan 2: ubah kode masak mie yang tadi kita bikin dari yang pakai callback jadi versi promise.
// latihan 3: kalau di bagian rebus air kita ganti jadi resolve() jadi reject("kompor mati"), baris mana aja sih yang bakalan jalan? (petunjuk: lihat .then dan .catch)

// jawaban latihan 1:
function cekUmur(umur) {
    return new Promise(function (resolve, reject) {    
        if (umur >= 17) {
            resolve("boleh bikin ktp")
        } else {
            reject("belum cukup umur")
        }
    })
}
cekUmur(20)
    .then(function (hasil) {
        console.log("sukses:", hasil);
    })
    .catch(function (error) {
        console.log("gagal:", error);
    });

// jawaban latihan 2:
function masakMie() {
    return new Promise(function (resolve) {
        console.log("lagi masak...");
        setTimeout(function () {
            resolve("mie siap dimasak")
        }, 2000);
    });
}
masakMie().then(function (hasil) {
    console.log("sukses:", hasil);
});

// async/await itu cara lain buat nulis promise, hasilnya bakalan sama persis tapi bakalan kebaca kaya kode biasa
// async letak di depan fungsi: ini yang bakalan ngembaliin promise dan boleh pakai await di dalamnya
// await letak di depan promise: "tunggu dulu sampai promise selesai, baru bisa lanjut ke baris berikutnya."
//kegunaanya: ngga usah lagi pakai .then() .then() .then() lagi, karena kodenya otomatis lurus dari atas ke bawah

// misi ke-1
// async bikin fungsi ini boleh pakai await
// ==== bagian 1: fungsi masak mie yang pake promise ====
function masakMie() {
    return new Promise(function (resolve) {
        console.log("lagi masak...");
        setTimeout(function () {
            resolve("mie siap dimakan!");
        }, 2000);
    });
}
// ==== bagian 2: kita bikin fungsi baru pakai async/await ====
async function mulai() {
    console.log("mulai");
    // await bakalan nunggu disini sampe masak mie nya selesai (2 detik)
    // setelah selesai, hasil resolve ("mie siap dimakan!") masuk ke variabel "hasil"
    const hasil = await masakMie();
    console.log(hasil);     // baru bakalan jalan setelah nunggu 2 detik
    console.log("selesai");     // jalan paling akhir
}
// ==== bagian 3: panggil fungsinya ====
mulai ();
// inti dari misi 1: await itu ngambil isi promise dan nahan alur sampai hasilnya ada.

// misi ke-2: mengubah rantai (.then) menjadi (async/await)
// oke sekarang kita coba
function rebusAir () {
    return new promise(function (resolve) {
        setTimeout(function () {
            console.log("1. air mendidih");
            resolve();
        }, 1000);
    });
}
function masukMie () {
    return new promise(function (resolve) {
        setTimeout(function () {
            console.log("2. mie dimasukin");
            resolve();
        }, 1000);
    });
}
function tambahBumbu() {
    return new promise(function (resolve) {
        setTimeout(function () {
            console.log("3. bumbu ditambah");
            resolve();
        }, 1000);
    });
}
// latihan mandiri await
async function bikinMie() {
    await rebusAir()
    await masukMie()
    await tambahBumbu()
    console.log("4. mie siap dimakan!")
}
bikinMie ();

// misi ke-3
// cek umur, ngga perlu ngubah banyak kode
function cekUmur(umur) {
    return new Promise(function (resolve, reject) {
        if (umur >= 17) {
            resolve("boleh bikin ktp");
        } else {
            reject("belum cukup umur");
        }
    });
}
async function cobaUmur() {
    try {
        // kalau ngecek umurnya sukses, hasil otomatis sukses
        // kalau gagal, js bakalan langsung loncat ke catch
        const hasil = await cekUmur(15);
        console.log("setelah cek umur");
        console.log("sukses:", hasil);
    } catch (error) {
        // "error" isinya pesan dari reject
        console.log("gagal:", error);
    }
}
cobaUmur();

// ==== async vs sync, callback, Promise, async/await, try/catch. DONE ==== //





// consume API pakai fetch, yaitu ngambil data beneran dari internet.

// API = pintu yang disediain server buat ngasih data. kamu "ngetuk" alamat (URL) tertentu, server bakal balikin data, biasanya format JSON (ya mirip object JS).
// fetch = fungsi yang buat ngetuk URL tadi. dia bakalan ngembaliin Promise.
// Alurnya itu ada 2 langkah, dan keduanya pakai await: [1. fetch(url): nunggu server jawab(dapat"response")], [2. response.json(): nunggu isi jawaban di ubah jadi object JS]

// misi ke-1: mengambil data pertama
// kita pakai API gratis buat latihan: "jsonplaceholder.typicode.com"

// kita pakai async dulu karena kan mau pakai await di dalamnya
async function ambilPostingan() {
    try {
    // langkah ke-1: ketuk URL, tunggu server jawab
    // "response" isinya jawaban mentah dari server
    const response = await fetch("https://jsonplaceholder.typicode.com/posts/1");
    // url yang bakala beneran di ketuk sama fetch, cocokin ama kita maksud
    console.log("Status:", response.status);
    // ok akan bernilai true kalau status 200-299
    // kalau false, jangan lanjut baca json, lempar error sendiri
    if (!response.ok) {
        throw new Error("Server jawab status " + response.status);
    }
    // langkah ke-2: ubah isi jawaban dari JSON jadi object di js
    // butuh await karena prosesnya pakai async
    const data = await response.json();
    // sekarang "data" udah object biasa, bisa kita akses pakai titik
    console.log(data);
    console.log("Judulnya:", data.title);
} catch (error) {
    console.log("Gagal ambil data:", error);
}
}
ambilPostingan(); 
// Ambil 5 elemen dari HTML berdasarkan id-nya
const inputEl = document.getElementById("inputId");
const tombolEl = document.getElementById("tombolCari");
const statusEl = document.getElementById("status");
const judulEl = document.getElementById("judul");
const isiEl = document.getElementById("isi");

async function cariPostingan(id) {
    // bersihin hasil pencarian sebelumnya
    judulEl.textContent = "";
    isiEl.textContent = "";
    statusEl.textContent = "Loading...";

    try {
        // TODO 1: URL digabung sama id pakai tanda +
        // kalau id = 5, hasilnya ".../posts/5"
        const response = await fetch("https://jsonplaceholder.typicode.com/posts/" + id);

        if (!response.ok) {
            throw new Error("Postingan tidak tersedia (status " + response.status + ")");
        }

        const data = await response.json();
        judulEl.textContent = data.title;
        isiEl.textContent = data.body;
        statusEl.textContent = "";
    } catch (error) { // <- kurung kurawal, bukan kurung siku
        statusEl.textContent = error.message; // <- "message", bukan "massage"
    }
}

// event listener: "kalau tombol diklik, jalanin fungsi ini"
tombolEl.addEventListener("click", function () {
    const id = inputEl.value; // <- .value buat ngambil isi input
    const inputEl = document.getElementById("inputId");
    const tombolEl = document.getElementById("tombolCari");

    // TODO 2: panggil cariPostingan dan kirim id-nya
    cariPostingan(id);
});

// baris cariPostingan(); di bawah SUDAH DIHAPUS,
// karena fetch cuma boleh jalan setelah tombol diklik
