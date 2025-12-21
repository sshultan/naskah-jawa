let jumlahAngkot = 20;
let angkotBeroperasi = 8;
let angkot = 1;

// angkot1.js
while (angkot <= angkotBeroperasi) {
    console.log(`Angkot No.${angkot} Beroperasi dengan baik!`);
    angkot++;
}

// angkot2.js
for (let i = angkotBeroperasi + 1; i <= jumlahAngkot; i++) {
    console.log(`Angkot No.${i} sedang tidak beroperasi!`);
}
