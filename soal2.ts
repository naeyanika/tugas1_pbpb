// Soal 2. Buatlah Deret Aritmatika dengan NIM. Ambil 2 digit terakhir NIM, jadikan angka awal deret. Ambil digit ke-3 dari belakang, jadikan beda (step). Buat program TypeScript untuk mencetak 10 angka pertama dari deret aritmatika tersebut.

// Contoh: NIM 230411013, 2 digit terakhir = 13,  berarti start dari 13.  digit ke-3 dari belakang + 1 (0 + 1), sehingg beda nya = 1 step.
// Output:13, 14, 15, 16, 17, 18, 19, 20, 21, 22


const nim = "051406571";

const lastTwoDigits = Number(nim.slice(-2));
const thirdLastDigit = Number(nim[nim.length - 3]);

const step = thirdLastDigit + 1;

let terms: number[] = [];
let current = lastTwoDigits;
for (let i = 0; i < 10; i += 1) {
    terms.push(current);
    current += step;
}
console.log(terms.join(", "));