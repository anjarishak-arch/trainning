// latihan 1 = bikin variabel (nama, umur, kampus) dan bikin kalimat perkenalan pakai backstick (`)
// const dipakai untuk bikin variabel dasar
const nama = "Anjar";
const umur = 18;
const kampus = "Unpam";
// untuk bikin satu kalimat kita cuma perlu pakai console lof, backstick, dan juga $
console.log(`Halo, nama saya ${nama}, umur saya ${umur}, saya saat ini berkuliah di kampus ${kampus}`);

// latihan 2 = kalkulator umur (bikin function untuk hitung umur, tahun lahir) ketentuan = pakai tahun 2026
// function dipakai untuk menghitunng umur dari tahun lahir
function hitungUmur(tahunLahir) {   // tahunLahir = parameter (bahan masukan)
    return 2026 - tahunLahir;       // return = hasil yang dikembalika ke pemanggilan
}

// kita tes dengan beberapa tahun lahir berbeda
console.log(hitungUmur(2008));      // 18
console.log(hitungUmur(1999));      // 27
console.log(hitungUmur(1950));      // 76

// latihan 3 = cek nilai
function cekNilai(nilai) {
    if (nilai >= 75){
        return "Lulus";
    } else if (nilai >= 55) {
        return "Remed dulu ya";
    } else {
        return "Tidak Lulus"
    }
}

console.log(cekNilai(80));
console.log(cekNilai(63));
console.log(cekNilai(50));

// latihan 4 = menentukan ganjil genap
function genapGanjil (angka) {
    if (angka % 2 === 0){
        return "genap";
    } else (angka % 2 === 1){
        return "ganjil";
    }
}
console.log(15 % 2);
console.log(0 % 2);

// latihan array loop

// latihan 1 = bikin array skill
const skill = ["HTML", "CSS", "Pyhton", "C++", "JavaScript"];
console.log(skill[0]);
console.log(skill[5]);
console.log(skill.length);

// latihan 2 = bikin loop
const skill = ["HTML", "CSS", "Pyhton", "C++", "JavaScript"];
for (const item of skill) {
    console.log("Saya belajar " + item);
}
for (let i = 0; i < skill.lenght; i++) {
    console.log(i + 1, skill[i]);
}

// latihan 3 = penjumlahan 
const angkaku = [10, 20, 30];
for (const angka of angkaku) {
    console.log(angka);
    // tiap putaran, "angka" akan berisi satu item dari array:
    // putaran 1 = 10, putaran 2 = 20, putaran 3 = 3=
}
let total = 10;
let angka = 20;
total = total + angka;
console.log(total); // 30
// penjumlahan menggunkaan gabungan antara function, loop, dan for...of
function jumlahkan(daftarAngka) {
    let total = 0;
    for (const angka of daftarAngka) {
      total = total + angka
    }
    console.log(total);
}
console.log(jumlahkan([10, 20, 30]));

// latihan 4 = object profil
// menggunkan array dan juga object
const saya = {
    nama: "anjar",
    umur: 18,
    skill: ["HTML", "CSS"],
    kampus: "unpam"
};
// { } membungkus object. isinya pasangan label: seperti nilai, dan dipisah koma.
// tiap pasangan: label, titik dua, nilai. koma setelah pasangan, kecuali yang terakhir.
console.log(saya.nama);
console.log(saya.skill0, 1);
console.log(saya.kampus);
console.log(saya.umur);
console.log(`saya ${saya.nama}, umurnya ${saya.umur}, skillnya ${saya.skill}, kampusnya ${saya.kampus}.`);

// latihan 5 = membuat gabungan antara array loop dan object ditambah dengan if
const film = [
    { judul: "Spiderman", sudahDitonton: true },
    { judul: "Narnia", sudahDitonton: true },
    { judul: "Spongebob", sudahDitonton: false }
];
// kita ambil data
console.log(film[0].judul);
console.log(film[1].sudahDitonton);

for (const f of film) {
    console.log(f.judul);
}

for (const f of film) {
    if (f.sudahDitonton) {
        console.log(f.judul);
    }
}