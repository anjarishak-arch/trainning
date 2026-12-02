console.log("JS sudah tersambung!");

// VARIABEL //
// Variabel itu adalah suatu kotak berlabel yang tugasnya itu untuk menyimpan data //
const nama = "Anjar";   // const = nilainya tidak akan di ganti //
let umur = 18;          // let = nilainya boleh diganti nanti
umur = 20;              // ganti isi variabel (tanpa meonulis let lagi)

console.log(nama);      // bakalan muncul (Anjar)
console.log(umur);      // bakalan muncul (20) kenapa yang muncul bukan (18) karena kita sudah mengganti variabel nya
// pakai const dulu, baru habis itu ganti ke let hanya kalau nilainya memang perlu berubah.Hindari var, itu cara lama

// Tipe data dasar
const teks = "Halo";    // string = teks (pakai tanda kutip)
const angka = 42;       // number = kalau angka ngga perlu pakai tanda kutip
const benar = true;     // boolean = true atau false
const kosong = null;    // null = sengaja dikosongkan

console.log(typeof teks);   // "string" (typeof = untuk mengecek suatu tipe data)
// perhatikan bedanya: "5" itu teks, 5 itu angka.
console.log("5" + 5);   // hasilnya bakalan jadi "55" akan digabung sebagai teks
console.log(5 + 5);     // hasilnya bakalan jadi "10" akan dijumlah sebagai angka

// cara nyisipin variabel ke teks agar keliatan rapi 
const nama = "Anjar";
console.log(`Halo, nama saya ${nama}!`);
// pakai tanda (`), bukan pakai (') = sisipkan nilai variabel di dalam teks.

// operator dan if/else

// operator hitung: + - * / % (sisa bagi)
console.log(10 % 4);    // hasilnya bakalan muncul 2.5

// operator banding: === !-- > < >= <=
console.log(5 === 5);   // true
// pakai === untuk membandingkan, bukan malah pakai = doang

const nilai = 80;

if (nilai >=70) {
    console.log("Lulus");
} else if (nilai >= 60) {
    console.log("Remed dulu ya");
} else {
    console.log("Tidak lulus");
}
// if = kalau syaratnya benar, jalankan blok ini.
// else if = kalau tidak, cek syarat berikutya.
// else = kalau semua syarat di atas salah

// function
// function = itu resep yang bisa dipaggil berkali-kali
function sapa(nama) {       // nama = parameter (bahan masukan)
    return `Halo, ${nama}!`;    // return = hasil yang dikembalika
}

console.log(sapa("Anjar"));     // Halo, Anjar!
console.log(sapa("Agus"));      // Halo, Agus!

// kita kasih bentuk singkatnya pakai (arrow function).
const sapa2 = (nama) => `Halo, ${nama}!`;

// array = daftar nilai dalam satu variabel
const skill = ["HTML", "CSS", "JavaScript"];
// array = daftar berurutan, di tulis dalam kurung siku [ ], dipisah menggunakan koma

console.log(skill[0]);  // "HTML" (urutan dimulai dari 0, bukan dari 1)
console.log(skill[2]);  // "JavaScrit" (karena js adalah uruta ke-2)
console.log(skill.length); // 3 (jumlah dari isi)

skill.push("python");   // untuk tambahan di akhir
skill.pop();        // untuk buang item terakhir

// const di array itu bukan berarti isinya terkunci. const cuma melarang kamu mengganti variabel dengan array lain, jadi push dan pop tetep boleh di pakai

// loop = pengulangan perintah
const skill = ["HTML", "CSS", "JavaScript"];
for (const item of skill) {
    console.log("Saya belajar " + item);
}
// for...of: ambil item satu per satu dari array (paling gampang di baca)

for (let i = 0; i < skill.length; i++) {
    console.log(i + 1, skill[i]);
}
// for biasa: pakai hitungan, cocok kalau kamu butuh nomor urutnya
// bacanya: mulai dari i = 0, selama i < jumlah item, jalankan blok, lalu i naik 1
// inget kalau cuma butuh isinya, pakai (for...of). kalau butuh nomornya juga pakai (for).

// object: data berlabel
// array itu daftar berurutan, sementara object itu kumpulan data dengan nama berlabel
const profil = {
    nama: "Anjar",
    kampus: "Universitas Pamulang",
    semester: 1,
    skill: ["HTML", "CSS", "JavaScript"]
};
// object akan di tulis dalam kurung kurawal { }, sementara isi paangan label: nilai
console.log(profil.nama);   // "Anjar"  (titik + label)
console.log(profil.skill[0]);   // "HTML"
profil.semester = 1;

// gabungan: array berisi object
const proyek = [
    { judul: "Game Tebak Angka", selesai: true},
    { judul: "Snake Game", selesai: false}
];
for (const p of proyek) {
    console.log(p.judul, p.selesai);
}


// DOM = adalah dimana broser akan mengubah HTML-mu menjadi pohon objek yang bisa dibaca dan di ubah JS.
// pilih elemen
const judul = document.querySelector("h1");
// queryselector = ambil elemen PERTAMA yang cocok.
// isinya selector CSS yang sama seperti di style.css:
// "h1"     = tag
// ".kartu" = class
// "#tentang"   = id

const semuaKartu = document.querySelectorAll(".kartu");
// querySelectorAll = ambil SEMUA data yang cocok, hasilnya mirip seperti array
console.log(judul);

// Ubah isi dan gaya
const judul = document.querySelector("h1");
judul.textContent = "Teks baru";    // ganti isi teks elemen
judul.style.color = "gold";         // ganti gaya langsung

// cara kedua jika ingin cepat tapi berantakan
judul.classList.add("sorot");   // tambah class
judul.classList.remove("sorot");    // buang class
judul.classList.toggle("sorot");    // ada tapi jadi hilang, hilang jadi ada

// event, bereaksi saat sesutu terjadi
const tombol = document.querySelector("#tombolContoh");

tombol.addEventListener("click", function () {
    console.log("Tombol diklik!");
});
// addEventListener = "pasang telinga" di elemen.
// Argumen 1: jenis kejadian ("click", "input", "mouseover", dst.)
// Argumen 2: function yang dijalankan tiap kejadian itu muncul

