// Soal 1. Buatlah Pola Segitiga dari NIM, Ambil digit terakhir NIM Anda sebagai tinggi segitiga. Contoh: NIM 230411013  (digit terakhir = 3,  tinggi segitiga = 3). Buat program TypeScript untuk mencetak segitiga angka dengan pola berikut:

// 1
// 1 2
// 1 2 3

// Jika tinggi segitiga = 5, maka baris terakhir menampilkan angka 1 sampai 5, dan seterusnya.


const nim = "051406571";

const height = Number(nim[nim.length - 1]);

let output: string[] = [];
for (let i = 1; i <= height; i += 1) {
    let row: string [] = [];
    for (let j = 1; j <= i; j += 1){
        row.push(String(j));
    }
    output.push(row.join(" "));
}

console.log(output.join("\n"));