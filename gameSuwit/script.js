console.log("hello world");

// alert("Game Suwit (Batu, Gunting, Kertas)");
// let player = prompt("Masukkan Pilihan anda: ");
const player = "kertas";
let computer = Math.floor(Math.random() * 3) + 1;

if (computer == 1) {
    computer = "batu";
} else if (computer == 2) {
    computer = "gunting";
} else {
    computer = "kertas";
}

if (player == computer) {
    console.log("seri");
} else if (player == "batu" && computer == "gunting") {
    console.log("kamu menang");
} else if (player == "gunting" && computer == "kertas") {
    console.log("kamu menang");
} else if (player == "kertas" && computer == "batu") {
    console.log("kamu menang");
} else {
    console.log("kamu kalah");
}

// console.log(computer);
// console.log(player);
