let jumlahAngkot = 10;
let angkotBeroperasi = 6;

//angkot5.js
for (let i = 1; i <= jumlahAngkot; i++) {
    if (i <= angkotBeroperasi && i != 5) {
        console.log(`Angkot No.${i} sedang beroperasi!`);
    } else if (i === 8 || i === 10 || i === 5) {
        console.log(`Angkot No.${i} sedang Lembur!`);
    } else {
        console.log(`Angkot No.${i} sedang tidak beroperasi!`);
    }
}
