// let bintang = "";

// // Segitiga menurun
// for (let i = 10; i > 0; i--) {
//     for (let s = 0; s < i; s++) {
//         bintang += "*";
//     }
//     bintang += "\n";
// }

// // Segitiga menaik
// for (let i = 2; i <= 10; i++) {
//     for (let s = 0; s < i; s++) {
//         bintang += "*";
//     }
//     bintang += "\n";
// }

// console.log(bintang);

// latihan 1
let o = "";

for (let i = 0; i < 5; i++) {
    for (let k = 0; k <= 4; k++) {
        o += "*";
    }
    o += "\n";
}

console.log(o);

console.log("========================");

// Latihan 2
let angka = "";

for (let i = 1; i <= 5; i++) {
    for (let p = 0; p < i; p++) {
        angka += i;
    }
    angka += "\n";
}

console.log(angka);

console.log("========================");
// Latihan 3
let angka2 = "";
let jumlah = 5;

for (let p = 1; p <= jumlah; p++) {
    for (let l = 0; l < p; l++) {
        angka2 += "*";
    }
    angka2 += "\n";
}
for (let i = jumlah - 1; i > 0; i--) {
    for (let k = 0; k < i; k++) {
        angka2 += "*";
    }
    angka2 += "\n";
}

console.log(angka2);
