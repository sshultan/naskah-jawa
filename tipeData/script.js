// Belajar Angka / number, String, Boolean
let angka = 200;
let name = "Ade";
let isMarried = false;

console.log(angka);
console.log(typeof angka);
console.log(name);
console.log(typeof name);
console.log(isMarried);
console.log(typeof isMarried);

console.log("=======================================");

// Belajar Operator Aritmatika dan menggunakan Template Literals
let a = 20;
let b = 10;

let pertambahan = a + b;
let pengurangan = a - b;
let perkalian = a * b;
let pembagian = a / b;
let modulus = a % b;
let pangkat = a ** b;

console.log(`Pertambahan = ${a} + ${b} = ${pertambahan}`);
console.log(`Pengurangan = ${a} - ${b} = ${pengurangan}`);
console.log(`Perkalian = ${a} * ${b} = ${perkalian}`);
console.log(`Pembagian = ${a} / ${b} = ${pembagian}`);
console.log(`Perpangkatan = ${a} ** ${b} = ${pangkat}`);

console.log("=======================================");

// Belajar Operator Perbandingan
// < = kurang dari, <= kurang dari atau sama dengan, > lebih besar, >= lebih besar atau sama dengan
// == sama dengan, != tidak sama dengan

let x = 1000;
let y = 20;

let kurangDari = x < y;
let lebihDari = x > y;
let kurangDariSamaDengan = x <= y;
let lebihDariSamaDengan = x >= y;

console.log(`${x}, kurang dari ${y} = ${kurangDari}`);
console.log(`${x}, lebih dari ${y} = ${lebihDari}`);
console.log(`${x}, kurang dari sama dengan ${y} = ${kurangDariSamaDengan}`);
console.log(`${x}, lebih dari sama dengan ${y} = ${lebihDariSamaDengan}`);

console.log("=======================================");

// Belajar Operator Logika
// && = dan, || = atau, ! = negasi

// Operator tennary
const single = false ? "Menikah" : "Belum Menikah";
console.log(single);

// menggunakan if else
const penganguran = false;
const freelance = true;

if (penganguran == true && freelance == true) {
    console.log("Kamu penganguran");
} else {
    console.log("Kamu bekerja!!!");
}

console.log("=======================================");
