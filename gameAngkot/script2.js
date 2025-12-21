let jumlahAngkot = 10;
let angkotBeroperasi = 6;

for (let i = 1; i <= jumlahAngkot; i++) {
    if (i <= angkotBeroperasi) {
        console.log(`Angkot No.${i} sedang beroperasi!`);
    } else {
        console.log(`Angkot No.${i} sedang tidak beroperasi!`);
    }
}
