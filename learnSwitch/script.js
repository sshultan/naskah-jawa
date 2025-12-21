let item = prompt(
    "masukkan nama makanan: \n Contoh: nasi, mie, bakso, daging, softdrink, susu"
);

switch (item) {
    case "nasi":
    case "daging":
    case "susu":
        alert("Makanan Sehat!!");
        break;
    case "softdrink":
    case "bakso":
    case "mie":
        alert("Makanan Tidak Sehat!!");
        break;
    default:
        alert("Makanan Tidak Tersedia");
        break;
}
