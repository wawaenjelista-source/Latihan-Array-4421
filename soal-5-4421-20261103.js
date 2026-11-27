const namaSiswa = ["Andi", "Budi", "Citra", "Dewi", "Eko"];
const nilaiSiswa = [80, 75, 90, 85, 70];

//1. jumlah siswa
console.log("Jumlah siswa:", namaSiswa.length);

//2. siswa pertama
console.log("Siswa pertama:", namaSiswa[0], "-", nilaiSiswa[0]);

//3. siswa terakhir
const terakhir = namaSiswa.length - 1;
console.log("Siswa terakhir:", namaSiswa[terakhir], "-", nilaiSiswa[terakhir]);

//4. Budi 75 -> 88
nilaiSiswa[1] = 88;

//5. Eko 70 -> 82
nilaiSiswa[4] = 82;

//6. siswa ketiga
console.log("Siswa ketiga:", namaSiswa[2], "-", nilaiSiswa[2]);

//7. seluruh isi setelah pembaruan
console.log(namaSiswa);
console.log(nilaiSiswa);

//Tantangan opsional: cek apakah insdeks tersedia
const indeksDicari = 7;
if (indeksDicari >= 0 && indeksDicari < namaSiswa.length) {
    console.log("Data:", namaSiswa[indeksDicari], "-", nilaiSiswa[indeksDucari]);
} else {
    console.log("indeks", indeksDicari, "tidak tersedia");
}