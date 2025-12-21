// Variabel yang ada dalam Javascript
// let, const
// var = Jarang dipakai lagi

// let = bisa diubah
// const = tidak bisa diubah

const name = "Junaidi"; // tipe data = String
let age = 30; // tipe data = Number
// let menikah = true; // tipe data = Boolean

// logika Tennary
// penggkondisian dengan ternary
const menikah = true ? "Menikah" : "Belum Menikah";

// pengkonsian
// if (menikah == true) {
//     menikah = "sudah Menikah";
// } else {
//     menikah = "belum Menikah";
// }

// input
// prompt adalah untuk user bisa input data
// ParseINT adalah untuk mengubah string menjadi number
const saldoAwal = parseInt(prompt("Masukkan Saldo awal anda: "));
const saldoTambahan = parseInt(prompt("Masukkan Saldo tambahan anda: "));
const hutang = parseInt(prompt("Masukkan Hutang anda: "));
// pengecekan type data
// console.log(typeof saldo_awal);
// console.log(typeof saldo_tambahan);

// penjumlahan dari saldo_awal dan saldoTambahan
const saldoAkhir = saldoAwal + saldoTambahan - hutang;

// alert
alert(
    `nama saya adalah ${name}, dan usia saya adlaah ${age}, dan status saya ${menikah}, Mempunyai sebuah Tabungan sebesar Rp.${saldoAkhir}`
);
